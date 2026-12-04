import { useState } from 'react';
import { todayJalali } from '~/lib/jalali';
import {
  autoAllocate,
  sameDocRef,
  settleableDocs,
  type SettleableDoc,
} from '~/store/accounting/helpers/allocations';
import { personBalance } from '~/store/accounting/helpers/balances';
import { formatAmount } from '~/store/accounting/helpers/ledger';
import {
  allocationsTotal,
  instrumentsTotal,
} from '~/store/accounting/helpers/money';
import { DEFAULT_CASH_ID } from '~/store/accounting/helpers/treasury';
import { takeNumber } from '~/store/accounting/sections/numbering';
import type {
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

// The account a method starts with: the main cash box, or the first active
// bank account.
export const defaultAccount = (
  method: MoneyMethod,
  accounts: MoneyAccount[]
): string =>
  method === 'cash'
    ? DEFAULT_CASH_ID
    : (accounts.find((a) => a.kind === 'bank' && a.isActive)?.id ?? '');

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
  const moneyDocs = useAccountingStore((s) => s.moneyDocs);
  const entries = useAccountingStore((s) => s.entries);
  const counters = useAccountingStore((s) => s.counters);
  const invoices = useInvoicesStore((s) => s.invoices);
  const { personId } = state.draft;

  const settleable: SettleableDoc[] = personId
    ? settleableDocs(
        direction,
        personId,
        { invoices, purchases, moneyDocs },
        doc?.id
      )
    : [];
  const total = instrumentsTotal(state.draft);
  const allocations: MoneyAllocation[] = state.autoFill
    ? autoAllocate(total, settleable, state.target ?? undefined)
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
        // Another method moves money through another kind of account.
        const switched = change.method && change.method !== instrument.method;
        return {
          ...instrument,
          ...change,
          ...(switched && {
            accountId: defaultAccount(change.method!, accounts),
            reference: '',
          }),
        };
      }),
    });

  return {
    draft: { ...state.draft, allocations },
    personName: state.personName,
    number: doc?.number ?? takeNumber(counters, direction).number,
    total,
    allocated,
    unallocated: Math.max(0, total - allocated),
    balance,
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
