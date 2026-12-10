import type { StateCreator } from 'zustand';
import { can } from '~/lib/permissions';
import { convertToPersianDigits } from '~/lib/utils';
import { useCustomersStore } from '~/store/customers/useCustomers';
import { itemNameOf } from '~/store/warehouse/helpers';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import type {
  AccountingStore,
  MoneyDoc,
  OpeningBalances,
  OpeningDraft,
  OpeningSaveResult,
  OpeningSlice,
} from '../types';
import { settledDocProblems } from '../helpers/allocations';
import { entriesToPost } from '../helpers/ledger';
import {
  cleanOpening,
  OPENING_ID,
  OPENING_REF,
  OPENING_TITLE,
  openingAmount,
  openingLedgerLines,
  openingProblems,
  openingStockChanges,
} from '../helpers/opening';
import {
  openingChequeProblems,
  prepareOpeningCheques,
  writeOpeningCheques,
} from '../helpers/openingCheques';

const refused = (problem: string): OpeningSaveResult => ({
  ok: false,
  problems: [problem],
});

// What stops people's opening balances from changing: what receipts settle
// of a debt to us, or payments of one we owed, holds it to at least that
// much, in the same direction.
function settledOpeningProblems(
  before: OpeningBalances | null,
  after: OpeningDraft,
  moneyDocs: MoneyDoc[]
): string[] {
  const lines = [...after.people, ...(before?.people ?? [])];
  const personIds = new Set(lines.map((line) => line.personId));
  return [...personIds].flatMap((personId) => {
    const amount = openingAmount(after, personId);
    const name = lines.find((line) => line.personId === personId)?.personName;
    const title = `${OPENING_TITLE} «${convertToPersianDigits(name ?? '')}»`;
    return (['receipt', 'payment'] as const).flatMap((direction) =>
      settledDocProblems(
        { type: 'opening', id: personId },
        {
          title,
          total: Math.max(0, direction === 'receipt' ? amount : -amount),
          personId,
          isDebt: true,
        },
        moneyDocs.filter((doc) => doc.direction === direction),
        direction
      )
    );
  });
}

export const createOpeningSlice: StateCreator<
  AccountingStore,
  [],
  [],
  OpeningSlice
> = (set, get) => ({
  opening: null,
  openingDraft: null,

  setOpeningDraft: (draft) => set({ openingDraft: draft }),

  saveOpening: (input) => {
    if (!can('enterOpeningBalances')) {
      return refused('اجازه ثبت افتتاحیه را ندارید');
    }
    const { opening, moneyAccounts, cheques, moneyDocs, entries } = get();
    const people = useCustomersStore.getState().customers;
    const warehouse = useWarehouseStore.getState();
    const cleaned = cleanOpening(input);
    const draft: OpeningDraft = {
      ...cleaned,
      cheques: prepareOpeningCheques(cleaned.cheques, {
        cheques,
        accounts: moneyAccounts,
      }),
    };
    const problems = [
      ...openingProblems(draft, {
        accounts: moneyAccounts,
        people,
        itemName: (where, itemId) => itemNameOf(warehouse, where, itemId),
      }),
      ...openingChequeProblems(draft.cheques, {
        cheques,
        accounts: moneyAccounts,
        people,
      }),
      ...settledOpeningProblems(opening, draft, moneyDocs),
    ];
    if (problems.length > 0) return { ok: false, problems };

    // Everything is checked: from here on nothing is refused. With a backend
    // this is one transaction.
    const now = new Date().toISOString();
    const written = writeOpeningCheques(cheques, draft.cheques, now);
    const saved: OpeningBalances = {
      ...draft,
      cheques: written.lines,
      createdAt: opening?.createdAt ?? now,
      updatedAt: now,
    };
    // Balanced by construction, so never null.
    const added =
      entriesToPost(
        entries,
        OPENING_REF,
        saved.date,
        openingLedgerLines(saved),
        now
      ) ?? [];

    set({
      opening: saved,
      openingDraft: null,
      cheques: written.cheques,
      entries: [...entries, ...added],
    });
    // A correction returns the stock the opening brought in and brings its
    // lines in again.
    useWarehouseStore
      .getState()
      .setDocumentStock(
        { type: 'opening', id: OPENING_ID },
        openingStockChanges(saved)
      );
    return { ok: true };
  },
});
