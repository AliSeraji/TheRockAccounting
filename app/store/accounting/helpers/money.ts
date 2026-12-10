import { newId } from '~/lib/id';
import { jalaliKey, type DayRangeKeys } from '~/lib/jalali';
import { convertToEnDigits, convertToPersianDigits } from '~/lib/utils';
import type { Customer } from '../../customers/types';
import type {
  Cheque,
  LedgerAccount,
  LedgerEntry,
  LedgerLine,
  MoneyAccount,
  MoneyDirection,
  MoneyDoc,
  MoneyDraft,
  MoneyInstrument,
  MoneyMethod,
  NumberingSlice,
  SettledDocRef,
} from '../types';
import { takeNumber } from '../sections/numbering';
import { isLinkedTo, sameDocRef, type SettleableDoc } from './allocations';
import { lostChequesTotal } from './cheques';
import {
  entriesToPost,
  formatAmount,
  parseAmount,
  roundAmount,
} from './ledger';

export const MONEY_LABELS: Record<MoneyDirection, string> = {
  receipt: 'دریافت',
  payment: 'پرداخت',
};

// The ways each direction can move money.
export const DIRECTION_METHODS: Record<MoneyDirection, MoneyMethod[]> = {
  receipt: ['cash', 'transfer', 'cheque'],
  payment: ['cash', 'transfer', 'issuedCheque', 'endorsedCheque'],
};

// The kind of money account a method goes through. A received or
// passed-on cheque goes through none.
const METHOD_ACCOUNT: Partial<Record<MoneyMethod, MoneyAccount['kind']>> = {
  cash: 'cash',
  transfer: 'bank',
  issuedCheque: 'bank',
};

// Where a line's amount sits in the ledger: its cash box or bank account,
// or, for a cheque, the cheques the company holds or has issued.
function instrumentAccount(instrument: MoneyInstrument): LedgerAccount {
  if (
    instrument.method === 'cheque' ||
    instrument.method === 'endorsedCheque'
  ) {
    return { kind: 'chequesReceived' };
  }
  if (instrument.method === 'issuedCheque') return { kind: 'chequesIssued' };
  return { kind: 'money', id: instrument.accountId };
}

// The method a linked document uses for its account: cash for a cash box,
// a transfer for a bank account.
export const methodOf = (account: MoneyAccount | undefined): MoneyMethod =>
  account?.kind === 'bank' ? 'transfer' : 'cash';

const sum = (amounts: string[]): number =>
  roundAmount(
    amounts.reduce((total, amount) => total + parseAmount(amount), 0)
  );

// What a receipt or payment moved, over all its instruments.
export const instrumentsTotal = (doc: Pick<MoneyDoc, 'instruments'>): number =>
  sum(doc.instruments.map((instrument) => instrument.amount));

// What its allocations settle; the rest of the total stays on account.
export const allocationsTotal = (doc: Pick<MoneyDoc, 'allocations'>): number =>
  sum(doc.allocations.map((allocation) => allocation.amount));

// What its allocations leave of a receipt or payment: the part that stays
// on the person's account. `lost` is what its bounced or returned cheques no
// longer pay (`lostChequesTotal`).
export const unallocated = (
  doc: Pick<MoneyDoc, 'instruments' | 'allocations'>,
  lost: number
): number =>
  roundAmount(
    Math.max(0, instrumentsTotal(doc) - lost - allocationsTotal(doc))
  );

// The receipts or payments dated within `range` that moved money: how many,
// and their sum.
export function moneyDocsIn(
  docs: MoneyDoc[],
  direction: MoneyDirection,
  range: DayRangeKeys
): { count: number; total: number } {
  let count = 0;
  let total = 0;
  for (const doc of docs) {
    const day = jalaliKey(doc.date);
    const amount = instrumentsTotal(doc);
    if (
      doc.direction !== direction ||
      amount <= 0 ||
      day === null ||
      day < range.from ||
      day > range.to
    ) {
      continue;
    }
    count += 1;
    total += amount;
  }
  return { count, total: roundAmount(total) };
}

// What the receipts (or payments) hold on account: money not yet allocated
// to any invoice (or purchase).
export const onAccountTotal = (
  docs: MoneyDoc[],
  direction: MoneyDirection,
  cheques: Cheque[]
): number =>
  roundAmount(
    docs
      .filter((doc) => doc.direction === direction)
      .reduce(
        (sum, doc) => sum + unallocated(doc, lostChequesTotal(cheques, doc.id)),
        0
      )
  );

const cleanAmount = (amount: string): string =>
  formatAmount(parseAmount(convertToEnDigits(amount).replace(/[,٬]/g, '')));

const digitsOnly = (text: string): string =>
  convertToEnDigits(text).replace(/\D/g, '');

// One line as it is kept: only a transfer has a tracking number, only a
// received or issued cheque has what is written on it, and only cheque
// lines hold a cheque.
function cleanInstrument({
  cheque,
  chequeId,
  ...instrument
}: MoneyInstrument): MoneyInstrument {
  const line: MoneyInstrument = {
    ...instrument,
    amount: cleanAmount(instrument.amount),
    reference:
      instrument.method === 'transfer'
        ? convertToEnDigits(instrument.reference).trim()
        : '',
  };
  if (instrument.method === 'endorsedCheque') {
    return { ...line, accountId: '', chequeId: chequeId ?? '' };
  }
  if (instrument.method !== 'cheque' && instrument.method !== 'issuedCheque') {
    return line;
  }
  return {
    ...line,
    accountId: instrument.method === 'cheque' ? '' : line.accountId,
    ...(chequeId && { chequeId }),
    cheque: {
      sayadId: digitsOnly(cheque?.sayadId ?? ''),
      serial: digitsOnly(cheque?.serial ?? ''),
      bank: cheque?.bank.trim() ?? '',
      drawer: cheque?.drawer.trim() ?? '',
      dueDate: cheque?.dueDate ?? '',
    },
  };
}

// A draft as it is kept: amounts in Latin digits, text trimmed, each line
// with only its method's fields, and allocations of nothing dropped.
export const cleanMoneyDraft = (draft: MoneyDraft): MoneyDraft => ({
  ...draft,
  notes: draft.notes.trim(),
  instruments: draft.instruments.map(cleanInstrument),
  allocations: draft.allocations
    .map((allocation) => ({
      ...allocation,
      amount: cleanAmount(allocation.amount),
    }))
    .filter((allocation) => parseAmount(allocation.amount) > 0),
});

// A receipt brings each instrument's amount into its account (a cheque into
// the cheques held) and takes the total off what the person owes; a
// payment is the mirror image (an issued cheque into the cheques issued, a
// passed-on one out of the cheques held).
export function moneyDocLines(
  doc: Pick<MoneyDoc, 'direction' | 'personId' | 'instruments'>
): LedgerLine[] {
  const sign = doc.direction === 'receipt' ? 1 : -1;
  const lines: LedgerLine[] = doc.instruments
    .filter((instrument) => parseAmount(instrument.amount) > 0)
    .map((instrument) => ({
      account: instrumentAccount(instrument),
      amount: sign * parseAmount(instrument.amount),
      note: instrument.reference,
    }));
  const total = instrumentsTotal(doc);
  if (total > 0) {
    lines.push({
      account: { kind: 'person', id: doc.personId },
      amount: -sign * total,
    });
  }
  return lines;
}

// How a problem names a line, e.g. «ردیف ۲».
export const instrumentName = (index: number) =>
  `ردیف ${convertToPersianDigits(index + 1)}`;
const row = instrumentName;

// What the account of each method has to be, in a problem.
const ACCOUNT_RULE: Partial<Record<MoneyMethod, string>> = {
  cash: 'نقد است و حساب آن باید صندوق باشد',
  transfer: 'واریز است و حساب آن باید حساب بانکی باشد',
  issuedCheque: 'چک صادره است و حساب آن باید حساب بانکی باشد',
};

// What stops a receipt or payment from being saved; its cheque lines are
// checked by `chequeLineProblems` too. `settleable` is what the person can
// settle in this direction; `saved` the document being edited, whose
// deactivated accounts may stay; `lost` what its bounced or returned
// cheques no longer pay, which its allocations can't use.
export function moneyDocProblems(
  draft: MoneyDraft,
  context: {
    accounts: MoneyAccount[];
    people: Customer[];
    settleable: SettleableDoc[];
    saved?: MoneyDoc;
    lost: number;
  }
): string[] {
  const problems: string[] = [];
  const noun = MONEY_LABELS[draft.direction];
  if (!context.people.some((person) => person.id === draft.personId)) {
    problems.push('شخص را از فهرست اشخاص انتخاب کنید');
  }
  if (jalaliKey(draft.date) === null) {
    problems.push(`تاریخ ${noun} انتخاب نشده است`);
  }
  if (draft.instruments.length === 0) {
    problems.push(`مبلغ ${noun} وارد نشده است`);
  }
  draft.instruments.forEach((instrument, index) => {
    if (!DIRECTION_METHODS[draft.direction].includes(instrument.method)) {
      problems.push(`روش ${row(index)} در ${noun} به کار نمی‌رود`);
      return;
    }
    // A passed-on cheque's amount is the cheque's, checked with it.
    if (
      instrument.method !== 'endorsedCheque' &&
      !(parseAmount(instrument.amount) > 0)
    ) {
      problems.push(`مبلغ ${row(index)} وارد نشده است`);
    }
    const kind = METHOD_ACCOUNT[instrument.method];
    if (!kind) return;
    const account = context.accounts.find(
      (candidate) => candidate.id === instrument.accountId
    );
    const keptAccount = context.saved?.instruments.some(
      (saved) => saved.accountId === instrument.accountId
    );
    if (!instrument.accountId) {
      problems.push(`حساب ${row(index)} انتخاب نشده است`);
    } else if (!account) {
      problems.push(`حساب ${row(index)} پیدا نشد`);
    } else if (account.kind !== kind) {
      problems.push(`${row(index)} ${ACCOUNT_RULE[instrument.method]}`);
    } else if (!account.isActive && !keptAccount) {
      problems.push(`حساب «${account.name}» غیرفعال است`);
    }
  });
  for (const allocation of draft.allocations) {
    const doc = context.settleable.find((candidate) =>
      sameDocRef(candidate.ref, allocation)
    );
    if (!doc) {
      problems.push(`سندی که ${noun} به آن تخصیص یافته، از آن این شخص نیست`);
    } else if (parseAmount(allocation.amount) > doc.remaining) {
      problems.push(`تخصیص به ${doc.title} از مانده آن بیشتر است`);
    }
  }
  if (allocationsTotal(draft) > instrumentsTotal(draft) - context.lost) {
    problems.push(
      context.lost > 0
        ? `جمع تخصیص‌ها از مبلغ ${noun}، بدون چک‌های برگشتی، بیشتر است`
        : `جمع تخصیص‌ها از مبلغ ${noun} بیشتر است`
    );
  }
  return problems;
}

// The receipt or payment a document writes for itself, from its own
// «دریافتی» or «پرداخت همین الان».
export interface LinkedDocSpec {
  direction: MoneyDirection;
  source: SettledDocRef;
  personId: string;
  personName: string;
  date: string;
  amount: number;
  accountId: string;
  // How much of `amount` settles the source; the rest stays on account.
  settle: number;
}

interface LinkedDocState {
  moneyDocs: MoneyDoc[];
  counters: NumberingSlice['counters'];
  entries: LedgerEntry[];
  moneyAccounts: MoneyAccount[];
}

// The documents, counters and ledger entries to append once `spec` is
// written: the source's linked receipt or payment is added, updated, or,
// when its amount is cleared, emptied rather than deleted. Nothing changes
// for a source that never had one and paid nothing.
export function writeLinkedDoc(
  state: LinkedDocState,
  spec: LinkedDocSpec,
  now: string
): Pick<LinkedDocState, 'moneyDocs' | 'counters'> & { added: LedgerEntry[] } {
  const existing = state.moneyDocs.find((doc) => isLinkedTo(doc, spec.source));
  const amount = roundAmount(spec.amount);
  if (!existing && amount <= 0) {
    return { moneyDocs: state.moneyDocs, counters: state.counters, added: [] };
  }
  const numbered = existing
    ? { number: existing.number, counters: state.counters }
    : takeNumber(state.counters, spec.direction);
  const account = state.moneyAccounts.find((a) => a.id === spec.accountId);
  const settle = roundAmount(Math.min(spec.settle, amount));
  const doc: MoneyDoc = {
    id: existing?.id ?? newId(),
    direction: spec.direction,
    number: numbered.number,
    personId: spec.personId,
    personName: spec.personName,
    date: spec.date,
    instruments:
      amount > 0
        ? [
            {
              id: 1,
              method: methodOf(account),
              amount: formatAmount(amount),
              accountId: spec.accountId,
              reference: '',
            },
          ]
        : [],
    allocations:
      settle > 0 ? [{ ...spec.source, amount: formatAmount(settle) }] : [],
    notes: '',
    source: spec.source,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  };
  // Balanced by construction, so never null.
  const added =
    entriesToPost(
      state.entries,
      { type: doc.direction, id: doc.id },
      doc.date,
      moneyDocLines(doc),
      now
    ) ?? [];
  return {
    moneyDocs: existing
      ? state.moneyDocs.map((other) => (other.id === doc.id ? doc : other))
      : [doc, ...state.moneyDocs],
    counters: numbered.counters,
    added,
  };
}
