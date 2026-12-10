import { newId } from '~/lib/id';
import { jalaliKey } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';
import type {
  Cheque,
  MoneyAccount,
  MoneyDoc,
  MoneyDraft,
  MoneyInstrument,
} from '../types';
import { chequeStatus, hasHistory, hasMoved } from './cheques';
import { parseAmount } from './ledger';
import { MONEY_LABELS, instrumentName } from './money';

// A line that writes a cheque of the document's own: one received with a
// receipt, or one a payment issues.
const ownsCheque = (instrument: MoneyInstrument): boolean =>
  instrument.method === 'cheque' || instrument.method === 'issuedCheque';

const serialOf = (cheque: Pick<Cheque, 'serial'>): string =>
  convertToPersianDigits(cheque.serial);

// A draft's cheque lines as they are saved: a passed-on cheque takes its
// own amount, an issued one its bank account's bank, and a line keeps a
// cheque id only if that cheque is this document's (`docId`).
export function prepareChequeLines(
  draft: MoneyDraft,
  context: { cheques: Cheque[]; accounts: MoneyAccount[]; docId?: string }
): MoneyDraft {
  const instruments = draft.instruments.map((instrument) => {
    if (instrument.method === 'endorsedCheque') {
      const cheque = context.cheques.find((c) => c.id === instrument.chequeId);
      return cheque ? { ...instrument, amount: cheque.amount } : instrument;
    }
    if (!ownsCheque(instrument)) return instrument;
    const { chequeId, ...line } = instrument;
    const own = context.cheques.some(
      (c) => c.id === chequeId && c.origin.id === context.docId
    );
    const prepared: MoneyInstrument = own ? { ...line, chequeId } : line;
    if (instrument.method === 'issuedCheque' && instrument.cheque) {
      const account = context.accounts.find(
        (a) => a.id === instrument.accountId
      );
      prepared.cheque = {
        ...instrument.cheque,
        bank: account?.bank ?? '',
        drawer: '',
      };
    }
    return prepared;
  });
  return { ...draft, instruments };
}

// Whether `line` writes `cheque` differently from how it was saved.
function changed(line: MoneyInstrument, cheque: Cheque): boolean {
  const details = line.cheque;
  return (
    !details ||
    parseAmount(line.amount) !== parseAmount(cheque.amount) ||
    details.sayadId !== cheque.sayadId ||
    details.serial !== cheque.serial ||
    details.bank !== cheque.bank ||
    details.drawer !== cheque.drawer ||
    details.dueDate !== cheque.dueDate ||
    (cheque.direction === 'issued' && line.accountId !== cheque.accountId)
  );
}

// What stops `draft` from keeping the cheques of `saved`, the document
// being edited. A cheque with any history stays on it; one that has moved
// on (or been passed on) also keeps its amount, details and person.
function movedChequeProblems(
  draft: MoneyDraft,
  saved: MoneyDoc,
  cheques: Cheque[]
): string[] {
  const noun = MONEY_LABELS[saved.direction];
  const problems: string[] = [];
  for (const cheque of cheques) {
    if (cheque.origin.id !== saved.id || !hasHistory(cheque)) continue;
    const prefix = `چک ${serialOf(cheque)} پس از این ${noun} گردش داشته`;
    const line = draft.instruments.find(
      (instrument) =>
        ownsCheque(instrument) && instrument.chequeId === cheque.id
    );
    if (!line) {
      problems.push(`${prefix} و حذف نمی‌شود`);
    } else if (hasMoved(cheque)) {
      if (changed(line, cheque)) {
        problems.push(`${prefix} و مبلغ و مشخصات آن تغییر نمی‌کند`);
      }
      if (draft.personId !== cheque.personId) {
        problems.push(`${prefix} و شخص ${noun} تغییر نمی‌کند`);
      }
    }
  }
  return problems;
}

// What stops the cheque lines of `draft` (prepared by `prepareChequeLines`)
// from being saved. `saved` is the document being edited.
export function chequeLineProblems(
  draft: MoneyDraft,
  { cheques, saved }: { cheques: Cheque[]; saved?: MoneyDoc }
): string[] {
  const problems: string[] = [];
  const sayadIds = new Set<string>();
  const passedOn = new Set<string>();
  // The document's own cheques are checked against its lines instead.
  const others = cheques.filter((cheque) => cheque.origin.id !== saved?.id);

  draft.instruments.forEach((instrument, index) => {
    const name = instrumentName(index);
    if (instrument.method === 'endorsedCheque') {
      const cheque = cheques.find(
        (c) => c.id === instrument.chequeId && c.direction === 'received'
      );
      if (!cheque) {
        problems.push(`چک ${name} انتخاب نشده است`);
        return;
      }
      if (passedOn.has(cheque.id)) {
        problems.push(`چک ${serialOf(cheque)} دو بار آمده است`);
      }
      passedOn.add(cheque.id);
      const free =
        chequeStatus(cheque) === 'inHand' ||
        (saved !== undefined && cheque.spentBy === saved.id);
      if (!free) problems.push(`چک ${serialOf(cheque)} دیگر نزد ما نیست`);
      return;
    }
    if (!ownsCheque(instrument)) return;

    const details = instrument.cheque;
    if (!details) {
      problems.push(`مشخصات چک ${name} وارد نشده است`);
      return;
    }
    if (!/^\d{16}$/.test(details.sayadId)) {
      problems.push(`شناسه صیادی ${name} باید ۱۶ رقم باشد`);
    } else if (
      sayadIds.has(details.sayadId) ||
      others.some((cheque) => cheque.sayadId === details.sayadId)
    ) {
      problems.push(`شناسه صیادی ${name} در چک دیگری ثبت شده است`);
    }
    sayadIds.add(details.sayadId);
    if (!details.serial) problems.push(`سریال چک ${name} وارد نشده است`);
    if (instrument.method === 'cheque' && !details.bank) {
      problems.push(`بانک چک ${name} وارد نشده است`);
    }
    if (jalaliKey(details.dueDate) === null) {
      problems.push(`تاریخ سررسید ${name} انتخاب نشده است`);
    }
  });

  if (saved) problems.push(...movedChequeProblems(draft, saved, cheques));
  return problems;
}

// The cheques once `doc` is saved: its cheque lines become, or update, its
// cheques (each line then holds its cheque's id), a cheque it no longer
// holds is dropped (only one without history can be: see
// `chequeLineProblems`), and a payment marks the received cheques it passes
// on as spent, and frees those it no longer does.
export function writeCheques(
  cheques: Cheque[],
  doc: MoneyDoc,
  now: string
): { doc: MoneyDoc; cheques: Cheque[] } {
  const own = cheques.filter((cheque) => cheque.origin.id === doc.id);
  const written: Cheque[] = [];
  const instruments = doc.instruments.map((instrument) => {
    if (!ownsCheque(instrument) || !instrument.cheque) return instrument;
    const existing = own.find((cheque) => cheque.id === instrument.chequeId);
    const id = existing?.id ?? newId();
    written.push({
      ...instrument.cheque,
      id,
      direction: instrument.method === 'cheque' ? 'received' : 'issued',
      amount: instrument.amount,
      accountId:
        instrument.method === 'issuedCheque' ? instrument.accountId : '',
      personId: doc.personId,
      personName: doc.personName,
      origin: { type: doc.direction, id: doc.id },
      spentBy: existing?.spentBy ?? '',
      steps: existing?.steps ?? [],
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    });
    return { ...instrument, chequeId: id };
  });

  const spent = new Set(
    instruments
      .filter((instrument) => instrument.method === 'endorsedCheque')
      .map((instrument) => instrument.chequeId)
  );
  const kept = cheques.flatMap((cheque): Cheque[] => {
    if (cheque.origin.id === doc.id) {
      const rewritten = written.find((w) => w.id === cheque.id);
      return rewritten ? [rewritten] : [];
    }
    const spentHere = spent.has(cheque.id);
    if (spentHere === (cheque.spentBy === doc.id)) return [cheque];
    return [{ ...cheque, spentBy: spentHere ? doc.id : '', updatedAt: now }];
  });
  const added = written.filter(
    (cheque) => !own.some((other) => other.id === cheque.id)
  );
  return { doc: { ...doc, instruments }, cheques: [...added, ...kept] };
}
