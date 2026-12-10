import { inDateRange } from '~/components/data-table/useDateFilter';
import { daysUntil, jalaliKey, type DayRangeKeys } from '~/lib/jalali';
import { chequeStatus } from '~/store/accounting/helpers/cheques';
import type {
  Cheque,
  ChequeDirection,
  ChequeStatus,
  ListFilters,
  MoneyDoc,
} from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { normalizeName } from '~/store/customers/helpers';
import { isAwaiting } from './common';

// One row of the cheques list.
export type ChequeRow = {
  id: string;
  cheque: Cheque;
  status: ChequeStatus;
  // Who the cheque is from or to (`chequeParty`).
  party: string;
  // Days to the due date while the cheque still waits on it; null otherwise.
  daysLeft: number | null;
};

// The name a cheque goes by: who signed a received one, followed by the
// supplier it went to once passed on («رضا محمدی ← معدن چهل‌ستون»); the
// payee of an issued one.
export function chequeParty(cheque: Cheque, moneyDocs: MoneyDoc[]): string {
  if (cheque.direction === 'issued') return cheque.personName;
  const drawer = cheque.drawer || cheque.personName;
  const spentTo = cheque.spentBy
    ? moneyDocs.find((doc) => doc.id === cheque.spentBy)?.personName
    : undefined;
  return spentTo ? `${drawer} ← ${spentTo}` : drawer;
}

// The cheques still waiting first, soonest due first, so the overdue lead;
// then the rest, latest due first.
function byDue(a: ChequeRow, b: ChequeRow): number {
  const aWaits = isAwaiting(a.status);
  if (aWaits !== isAwaiting(b.status)) return aWaits ? -1 : 1;
  const dueA = jalaliKey(a.cheque.dueDate) ?? 0;
  const dueB = jalaliKey(b.cheque.dueDate) ?? 0;
  return (
    (aWaits ? dueA - dueB : dueB - dueA) ||
    b.cheque.createdAt.localeCompare(a.cheque.createdAt)
  );
}

// The cheques of `direction` the list shows: those in the filter's status,
// due within `range`, whose drawer, person, Sayad ID, serial or bank
// contain the search. `total` counts every cheque of that direction.
export function useChequeRows(
  filters: ListFilters,
  direction: ChequeDirection,
  range: DayRangeKeys | null
): { rows: ChequeRow[]; total: number } {
  const cheques = useAccountingStore((state) => state.cheques);
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);

  const query = normalizeName(filters.search);
  const ofDirection = cheques.filter(
    (cheque) => cheque.direction === direction
  );
  const rows = ofDirection
    .map((cheque): ChequeRow => {
      const status = chequeStatus(cheque);
      return {
        id: cheque.id,
        cheque,
        status,
        party: chequeParty(cheque, moneyDocs),
        daysLeft: isAwaiting(status) ? daysUntil(cheque.dueDate) : null,
      };
    })
    .filter(
      (row) =>
        (filters.status === 'all' || row.status === filters.status) &&
        inDateRange(row.cheque.dueDate, range) &&
        (!query ||
          [
            row.party,
            row.cheque.personName,
            row.cheque.sayadId,
            row.cheque.serial,
            row.cheque.bank,
          ].some((text) => normalizeName(text).includes(query)))
    )
    .sort(byDue);

  return { rows, total: ofDirection.length };
}
