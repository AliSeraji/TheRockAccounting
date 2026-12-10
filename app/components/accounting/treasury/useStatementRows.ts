import { jalaliKey, type DayRangeKeys } from '~/lib/jalali';
import { normalizeName } from '~/store/customers/helpers';
import { findChequeStep } from '~/store/accounting/helpers/cheques';
import { accountStatement } from '~/store/accounting/helpers/statement';
import type { DocRef } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { useInvoicesStore } from '~/store/invoices/useInvoicesStore';
import { inDateRange } from '../../data-table/useDateFilter';
import { partyOf } from '../purchases/columns';
import { documentTitle, sourceTitle } from '../shared/documents';

// One row of the statement table. The row carrying what the account held
// before the picked dates has no document.
export type StatementRow = {
  id: string;
  ref: DocRef | null;
  date: string;
  document: string;
  description: string;
  note: string;
  // + into the account, − out of it
  amount: number;
  balance: number;
};

// The statement of account `accountId`, newest first, as the table shows
// it: each line names its document and says what it was. `range` keeps the
// lines on those dates, with a «مانده از قبل» row for what came before;
// `search` keeps the lines whose document, description or note contain it.
export function useStatementRows(
  accountId: string,
  search: string,
  range: DayRangeKeys | null
): { rows: StatementRow[]; total: number } {
  const entries = useAccountingStore((state) => state.entries);
  const purchases = useAccountingStore((state) => state.purchases);
  const transfers = useAccountingStore((state) => state.transfers);
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const categories = useAccountingStore((state) => state.expenseCategories);
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const invoices = useInvoicesStore((state) => state.invoices);
  const cheques = useAccountingStore((state) => state.cheques);
  const lookup = { invoices, purchases, transfers, moneyDocs, cheques };

  const accountName = (id: string) =>
    accounts.find((account) => account.id === id)?.name ?? '';

  // What the line was: who a purchase, receipt, payment or cheque was with,
  // or the other account of a transfer. A linked receipt or payment notes
  // the document it came from.
  const describe = (ref: DocRef, amount: number) => {
    if (ref.type === 'receipt' || ref.type === 'payment') {
      const doc = moneyDocs.find((saved) => saved.id === ref.id);
      if (doc) {
        const source = sourceTitle(doc, lookup);
        return {
          description: doc.personName,
          note: source ? `از ${source}` : doc.notes,
        };
      }
    }
    if (ref.type === 'purchase') {
      const purchase = purchases.find((saved) => saved.id === ref.id);
      if (purchase) {
        return {
          description: partyOf(purchase, categories),
          note: purchase.notes,
        };
      }
    }
    if (ref.type === 'transfer') {
      const transfer = transfers.find((saved) => saved.id === ref.id);
      if (transfer) {
        return {
          description:
            amount > 0
              ? `از ${accountName(transfer.fromId)}`
              : `به ${accountName(transfer.toId)}`,
          note: transfer.note,
        };
      }
    }
    if (ref.type === 'chequeStep') {
      const found = findChequeStep(cheques, ref.id);
      if (found) {
        return {
          description: found.cheque.personName,
          note: found.step.note,
        };
      }
    }
    if (ref.type === 'opening') {
      return { description: 'مانده اول دوره', note: '' };
    }
    return { description: '', note: '' };
  };

  const lines = accountStatement(entries, accountId);
  const all: StatementRow[] = lines.map((line) => ({
    ...line,
    ...describe(line.ref, line.amount),
    id: `${line.ref.type}:${line.ref.id}|${line.date}`,
    document: documentTitle(line.ref, lookup),
  }));

  const query = normalizeName(search);
  const shown = all.filter(
    (row) =>
      inDateRange(row.date, range) &&
      (!query ||
        [row.document, row.description, row.note].some((text) =>
          normalizeName(text).includes(query)
        ))
  );

  const before = range
    ? all.filter((row) => (jalaliKey(row.date) ?? 0) < range.from)
    : [];
  const carried: StatementRow[] =
    before.length > 0 && !query
      ? [
          {
            id: 'carried',
            ref: null,
            date: '',
            document: '',
            description: 'مانده از قبل',
            note: '',
            amount: 0,
            balance: before[before.length - 1].balance,
          },
        ]
      : [];

  return { rows: [...shown.reverse(), ...carried], total: all.length };
}
