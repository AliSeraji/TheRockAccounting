import { useState } from 'react';
import { jalaliKey, todayJalali } from '~/lib/jalali';
import {
  autoAllocate,
  sameDocRef,
  settleableDocs,
  type SettleableDoc,
} from '~/store/accounting/helpers/allocations';
import { personBalance } from '~/store/accounting/helpers/balances';
import {
  chequeStatus,
  hasHistory,
  hasMoved,
  lostChequesTotal,
} from '~/store/accounting/helpers/cheques';
import { formatAmount } from '~/store/accounting/helpers/ledger';
import {
  allocationsTotal,
  instrumentsTotal,
} from '~/store/accounting/helpers/money';
import { DEFAULT_CASH_ID } from '~/store/accounting/helpers/treasury';
import { takeNumber } from '~/store/accounting/sections/numbering';
import type {
  Cheque,
  MoneyAccount,
  MoneyAllocation,
  MoneyDirection,
  MoneyDoc,
  MoneyDraft,
  MoneyInstrument,
  MoneyMethod,
  SettledDocRef,
} from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { useInvoicesStore } from '~/store/invoices/useInvoicesStore';

// The account a method starts with: the main cash box for cash, the first
// active bank account for a transfer or an issued cheque, and none for a
// received or passed-on cheque.
export const defaultAccount = (
  method: MoneyMethod,
  accounts: MoneyAccount[]
): string => {
  if (method === 'cash') return DEFAULT_CASH_ID;
  if (method === 'transfer' || method === 'issuedCheque') {
    return accounts.find((a) => a.kind === 'bank' && a.isActive)?.id ?? '';
  }
  return '';
};

// A cheque line before anything is typed on it.
export const EMPTY_CHEQUE = {
  sayadId: '',
  serial: '',
  bank: '',
  drawer: '',
  dueDate: '',
};

// A line switched to `method`: its account and tracking number start over,
// a received or issued cheque starts blank, and a passed-on cheque has no
// amount until one is picked. It no longer holds the cheque it had.
function switchMethod(
  { cheque, chequeId, ...line }: MoneyInstrument,
  method: MoneyMethod,
  accounts: MoneyAccount[]
): MoneyInstrument {
  const switched = {
    ...line,
    method,
    accountId: defaultAccount(method, accounts),
    reference: '',
  };
  if (method === 'cheque' || method === 'issuedCheque') {
    return { ...switched, cheque: { ...EMPTY_CHEQUE } };
  }
  if (method === 'endorsedCheque') return { ...switched, amount: '' };
  return switched;
}

// Whether a line writes a cheque of the document's own.
const ownsCheque = (instrument: MoneyInstrument): boolean =>
  instrument.method === 'cheque' || instrument.method === 'issuedCheque';

const newInstrument = (
  id: number,
  accounts: MoneyAccount[]
): MoneyInstrument => ({
  id,
  method: 'cash',
  amount: '',
  accountId: defaultAccount('cash', accounts),
  reference: '',
});

// A new receipt or payment started from the document it settles («ثبت
// دریافت» on an invoice, «ثبت پرداخت» on a purchase): its person, and what
// it still owes as the amount.
export interface MoneyPrefill {
  personId: string;
  personName: string;
  target: SettledDocRef;
  amount: number;
}

// The form's working state. While `autoFill` is on, the allocations follow
// the amount, `target` first and then the oldest document; typing an
// allocation turns it off.
interface FormState {
  draft: MoneyDraft;
  personName: string;
  autoFill: boolean;
  target: SettledDocRef | null;
}

function initialState(
  direction: MoneyDirection,
  doc?: MoneyDoc,
  prefill?: MoneyPrefill
): FormState {
  if (doc) {
    const { personId, date, instruments, allocations, notes } = doc;
    return {
      draft: { direction, personId, date, instruments, allocations, notes },
      personName: doc.personName,
      autoFill: false,
      target: null,
    };
  }
  const { moneyAccounts } = useAccountingStore.getState();
  const instrument = newInstrument(1, moneyAccounts);
  return {
    draft: {
      direction,
      personId: prefill?.personId ?? '',
      date: todayJalali(),
      instruments: [
        prefill
          ? { ...instrument, amount: formatAmount(prefill.amount) }
          : instrument,
      ],
      allocations: [],
      notes: '',
    },
    personName: prefill?.personName ?? '',
    autoFill: true,
    target: prefill?.target ?? null,
  };
}

// The receipt or payment form: a new one in `direction` (started from
// `prefill` when given), or `doc` being edited. Returns what the form
// shows and the changes it can make.
export function useMoneyForm(
  direction: MoneyDirection,
  doc?: MoneyDoc,
  prefill?: MoneyPrefill
) {
  const [state, setState] = useState(() =>
    initialState(direction, doc, prefill)
  );
  const accounts = useAccountingStore((s) => s.moneyAccounts);
  const purchases = useAccountingStore((s) => s.purchases);
  const opening = useAccountingStore((s) => s.opening);
  const moneyDocs = useAccountingStore((s) => s.moneyDocs);
  const entries = useAccountingStore((s) => s.entries);
  const counters = useAccountingStore((s) => s.counters);
  const cheques = useAccountingStore((s) => s.cheques);
  const invoices = useInvoicesStore((s) => s.invoices);
  const { personId } = state.draft;
  // The document's own cheques, and what those that bounced or went back
  // no longer pay: the allocations can't use it.
  const own = doc ? cheques.filter((c) => c.origin.id === doc.id) : [];
  const lost = doc ? lostChequesTotal(cheques, doc.id) : 0;
  const chequeOf = (instrument: MoneyInstrument): Cheque | undefined =>
    instrument.chequeId
      ? cheques.find((c) => c.id === instrument.chequeId)
      : undefined;
  // A line whose cheque has moved on since the document was saved keeps it
  // as it is, and so does the person.
  const isLocked = (instrument: MoneyInstrument): boolean =>
    ownsCheque(instrument) &&
    own.some((c) => c.id === instrument.chequeId && hasMoved(c));
  // A line whose cheque has any history stays on the document.
  const isKept = (instrument: MoneyInstrument): boolean =>
    ownsCheque(instrument) &&
    own.some((c) => c.id === instrument.chequeId && hasHistory(c));

  const settleable: SettleableDoc[] = personId
    ? settleableDocs(
        direction,
        personId,
        { invoices, purchases, moneyDocs, opening },
        doc?.id
      )
    : [];
  const total = instrumentsTotal(state.draft);
  const counted = Math.max(0, total - lost);
  const allocations: MoneyAllocation[] = state.autoFill
    ? autoAllocate(counted, settleable, state.target ?? undefined)
    : state.draft.allocations;
  const allocated = allocationsTotal({ allocations });
  // The person's balance without this document, so an edit shows where
  // they stood before it.
  const balance = personBalance(
    entries.filter(
      (entry) => !(entry.ref.id === doc?.id && entry.ref.type === direction)
    ),
    personId
  );

  const update = (change: Partial<MoneyDraft>, autoFill = state.autoFill) =>
    setState((current) => ({
      ...current,
      autoFill,
      draft: { ...current.draft, ...change },
    }));

  const updateInstrument = (id: number, change: Partial<MoneyInstrument>) =>
    update({
      instruments: state.draft.instruments.map((instrument) => {
        if (instrument.id !== id) return instrument;
        return change.method && change.method !== instrument.method
          ? switchMethod(instrument, change.method, accounts)
          : { ...instrument, ...change };
      }),
    });

  // The cheques line `id` can pass on: received ones still in our hands, or
  // already passed on by this payment, and not picked on another line.
  // The soonest due first.
  const passable = (id: number): Cheque[] =>
    cheques
      .filter(
        (cheque) =>
          cheque.direction === 'received' &&
          (chequeStatus(cheque) === 'inHand' ||
            (doc !== undefined && cheque.spentBy === doc.id)) &&
          !state.draft.instruments.some(
            (other) =>
              other.id !== id &&
              other.method === 'endorsedCheque' &&
              other.chequeId === cheque.id
          )
      )
      .sort(
        (a, b) => (jalaliKey(a.dueDate) ?? 0) - (jalaliKey(b.dueDate) ?? 0)
      );

  return {
    draft: { ...state.draft, allocations },
    personName: state.personName,
    number: doc?.number ?? takeNumber(counters, direction).number,
    total,
    allocated,
    unallocated: Math.max(0, counted - allocated),
    // What the document's bounced or returned cheques no longer pay.
    lost,
    balance,
    chequeOf,
    isLocked,
    isKept,
    passable,
    // The person stays while a cheque of the document has moved on.
    personLocked: state.draft.instruments.some(isLocked),
    // The documents the table lists: those still owing, and those this
    // document already settles.
    docs: settleable.filter(
      (d) => d.remaining > 0 || allocations.some((a) => sameDocRef(a, d.ref))
    ),

    // Another person has other documents, so the auto-fill starts again
    // from their oldest.
    setPerson: (name: string, id = '') =>
      setState((current) => ({
        personName: name,
        autoFill: true,
        target: null,
        draft: { ...current.draft, personId: id, allocations: [] },
      })),
    setDate: (date: string) => update({ date }),
    setNotes: (notes: string) => update({ notes }),
    addInstrument: () =>
      update({
        instruments: [
          ...state.draft.instruments,
          newInstrument(
            Math.max(0, ...state.draft.instruments.map((i) => i.id)) + 1,
            accounts
          ),
        ],
      }),
    removeInstrument: (id: number) =>
      update({
        instruments: state.draft.instruments.filter((i) => i.id !== id),
      }),
    updateInstrument,
    // A passed-on cheque moves its own amount.
    pickCheque: (id: number, cheque: Cheque) =>
      updateInstrument(id, { chequeId: cheque.id, amount: cheque.amount }),
    // Typing a share keeps the other shares as they are shown, and stops
    // filling them in by itself.
    setAllocation: (ref: SettledDocRef, amount: string) =>
      update(
        {
          allocations: [
            ...allocations.filter((a) => !sameDocRef(a, ref)),
            { ...ref, amount },
          ],
        },
        false
      ),
  };
}

export type MoneyForm = ReturnType<typeof useMoneyForm>;
