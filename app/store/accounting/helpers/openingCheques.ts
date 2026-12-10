import { newId } from '~/lib/id';
import { jalaliKey } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';
import type { Customer } from '../../customers/types';
import type { Cheque, MoneyAccount, OpeningCheque } from '../types';
import { hasHistory, hasMoved } from './cheques';
import { parseAmount } from './ledger';
import { OPENING_ID } from './opening';

// Whether a cheque was written by the opening balances.
export const isOpeningCheque = (cheque: Cheque): boolean =>
  cheque.origin.type === 'opening';

const lineName = (index: number): string =>
  `چک ردیف ${convertToPersianDigits(index + 1)}`;

// The cheque lines as they are saved: an issued cheque takes its bank
// account's bank and has no drawer, a received one has no account, and a
// line keeps a cheque id only if that cheque is the opening's.
export function prepareOpeningCheques(
  lines: OpeningCheque[],
  context: { cheques: Cheque[]; accounts: MoneyAccount[] }
): OpeningCheque[] {
  return lines.map(({ chequeId, ...line }) => {
    const own = context.cheques.some(
      (cheque) => cheque.id === chequeId && isOpeningCheque(cheque)
    );
    const prepared: OpeningCheque = own ? { ...line, chequeId } : line;
    if (line.direction === 'received') return { ...prepared, accountId: '' };
    const account = context.accounts.find((a) => a.id === line.accountId);
    return { ...prepared, bank: account?.bank ?? '', drawer: '' };
  });
}

// Whether `line` writes `cheque` differently from how it was saved.
const changed = (line: OpeningCheque, cheque: Cheque): boolean =>
  line.direction !== cheque.direction ||
  parseAmount(line.amount) !== parseAmount(cheque.amount) ||
  line.sayadId !== cheque.sayadId ||
  line.serial !== cheque.serial ||
  line.bank !== cheque.bank ||
  line.drawer !== cheque.drawer ||
  line.dueDate !== cheque.dueDate ||
  line.accountId !== cheque.accountId ||
  line.personId !== cheque.personId;

// What stops the prepared cheque `lines` from being saved. A cheque from
// the opening with any history stays in it; one that has moved on (or been
// passed on) also keeps its amount, details and person.
export function openingChequeProblems(
  lines: OpeningCheque[],
  context: { cheques: Cheque[]; accounts: MoneyAccount[]; people: Customer[] }
): string[] {
  const problems: string[] = [];
  const others = context.cheques.filter((c) => !isOpeningCheque(c));
  const sayadIds = new Set<string>();

  lines.forEach((line, index) => {
    const name = lineName(index);
    if (!context.people.some((person) => person.id === line.personId)) {
      problems.push(`شخص ${name} را از فهرست اشخاص انتخاب کنید`);
    }
    if (!(parseAmount(line.amount) > 0)) {
      problems.push(`مبلغ ${name} وارد نشده است`);
    }
    if (!/^\d{16}$/.test(line.sayadId)) {
      problems.push(`شناسه صیادی ${name} باید ۱۶ رقم باشد`);
    } else if (
      sayadIds.has(line.sayadId) ||
      others.some((cheque) => cheque.sayadId === line.sayadId)
    ) {
      problems.push(`شناسه صیادی ${name} در چک دیگری ثبت شده است`);
    }
    sayadIds.add(line.sayadId);
    if (!line.serial) problems.push(`سریال ${name} وارد نشده است`);
    if (jalaliKey(line.dueDate) === null) {
      problems.push(`تاریخ سررسید ${name} انتخاب نشده است`);
    }
    if (line.direction === 'received') {
      if (!line.bank) problems.push(`بانک ${name} وارد نشده است`);
      return;
    }
    const account = context.accounts.find(
      (a) => a.id === line.accountId && a.kind === 'bank'
    );
    const kept = context.cheques.some(
      (cheque) =>
        cheque.id === line.chequeId && cheque.accountId === line.accountId
    );
    if (!account) {
      problems.push(`حساب بانکی ${name} انتخاب نشده است`);
    } else if (!account.isActive && !kept) {
      problems.push(
        `حساب «${convertToPersianDigits(account.name)}» غیرفعال است`
      );
    }
  });

  for (const cheque of context.cheques) {
    if (!isOpeningCheque(cheque) || !hasHistory(cheque)) continue;
    const prefix = `چک ${convertToPersianDigits(cheque.serial)} پس از افتتاحیه گردش داشته`;
    const line = lines.find((l) => l.chequeId === cheque.id);
    if (!line) {
      problems.push(`${prefix} و حذف نمی‌شود`);
    } else if (hasMoved(cheque) && changed(line, cheque)) {
      problems.push(`${prefix} و مبلغ، مشخصات و شخص آن تغییر نمی‌کند`);
    }
  }
  return problems;
}

// The cheques once the opening balances hold `lines`: each line becomes,
// or updates, a cheque whose origin is the opening (the line then holds its
// id), and an opening cheque no longer listed is dropped (only one without
// history can be: see `openingChequeProblems`).
export function writeOpeningCheques(
  cheques: Cheque[],
  lines: OpeningCheque[],
  now: string
): { lines: OpeningCheque[]; cheques: Cheque[] } {
  const own = cheques.filter(isOpeningCheque);
  const written: Cheque[] = [];
  const saved = lines.map((line) => {
    const existing = own.find((cheque) => cheque.id === line.chequeId);
    const id = existing?.id ?? newId();
    written.push({
      id,
      sayadId: line.sayadId,
      serial: line.serial,
      bank: line.bank,
      drawer: line.drawer,
      dueDate: line.dueDate,
      direction: line.direction,
      amount: line.amount,
      accountId: line.accountId,
      personId: line.personId,
      personName: line.personName,
      origin: { type: 'opening', id: OPENING_ID },
      spentBy: existing?.spentBy ?? '',
      steps: existing?.steps ?? [],
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    });
    return { ...line, chequeId: id };
  });

  const kept = cheques.flatMap((cheque) =>
    isOpeningCheque(cheque)
      ? written.filter((other) => other.id === cheque.id)
      : [cheque]
  );
  const added = written.filter(
    (cheque) => !own.some((other) => other.id === cheque.id)
  );
  return { lines: saved, cheques: [...added, ...kept] };
}
