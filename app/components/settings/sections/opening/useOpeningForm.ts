import { todayJalali } from '~/lib/jalali';
import { can } from '~/lib/permissions';
import {
  draftOf,
  emptyOpening,
  openingTotals,
} from '~/store/accounting/helpers/opening';
import type {
  ChequeDirection,
  OpeningCheque,
  OpeningDraft,
  OpeningPerson,
  OpeningStock,
} from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import type { WarehouseId } from '~/store/warehouse/types';

const nextId = (lines: { id: number }[]): number =>
  Math.max(0, ...lines.map((line) => line.id)) + 1;

const replaced = <T extends { id: number }>(
  lines: T[],
  id: number,
  change: Partial<T>
): T[] => lines.map((line) => (line.id === id ? { ...line, ...change } : line));

const without = <T extends { id: number }>(lines: T[], id: number): T[] =>
  lines.filter((line) => line.id !== id);

// The opening form's state: the working copy in the store once anything is
// typed, else the saved opening, else a blank one dated today. Every change
// writes a new working copy; `discard` drops it.
export function useOpeningForm() {
  const opening = useAccountingStore((state) => state.opening);
  const working = useAccountingStore((state) => state.openingDraft);
  const setDraft = useAccountingStore((state) => state.setOpeningDraft);

  const draft: OpeningDraft =
    working ?? (opening ? draftOf(opening) : emptyOpening(todayJalali()));
  const edit = (change: Partial<OpeningDraft>) =>
    setDraft({ ...draft, ...change });

  return {
    draft,
    saved: opening,
    // Whether there are changes not saved yet.
    touched: working !== null,
    allowed: can('enterOpeningBalances'),
    totals: openingTotals(draft),

    setDate: (date: string) => edit({ date }),
    discard: () => setDraft(null),

    // One amount per cash box or bank account.
    setMoney: (accountId: string, amount: string) =>
      edit({
        money: draft.money.some((line) => line.accountId === accountId)
          ? draft.money.map((line) =>
              line.accountId === accountId ? { ...line, amount } : line
            )
          : [...draft.money, { accountId, amount }],
      }),

    addPerson: () =>
      edit({
        people: [
          ...draft.people,
          {
            id: nextId(draft.people),
            personId: '',
            personName: '',
            amount: '',
          },
        ],
      }),
    updatePerson: (id: number, change: Partial<OpeningPerson>) =>
      edit({ people: replaced(draft.people, id, change) }),
    removePerson: (id: number) => edit({ people: without(draft.people, id) }),

    addStock: (warehouse: WarehouseId) =>
      edit({
        stock: [
          ...draft.stock,
          {
            id: nextId(draft.stock),
            warehouse,
            itemId: '',
            quantity: '',
            unitCost: '',
          },
        ],
      }),
    updateStock: (id: number, change: Partial<OpeningStock>) =>
      edit({ stock: replaced(draft.stock, id, change) }),
    removeStock: (id: number) => edit({ stock: without(draft.stock, id) }),

    addCheque: (direction: ChequeDirection) =>
      edit({
        cheques: [
          ...draft.cheques,
          {
            id: nextId(draft.cheques),
            direction,
            amount: '',
            accountId: '',
            personId: '',
            personName: '',
            sayadId: '',
            serial: '',
            bank: '',
            drawer: '',
            dueDate: '',
          },
        ],
      }),
    updateCheque: (id: number, change: Partial<OpeningCheque>) =>
      edit({ cheques: replaced(draft.cheques, id, change) }),
    removeCheque: (id: number) => edit({ cheques: without(draft.cheques, id) }),
  };
}

export type OpeningForm = ReturnType<typeof useOpeningForm>;
