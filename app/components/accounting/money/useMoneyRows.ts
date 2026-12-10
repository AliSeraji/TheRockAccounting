import { jalaliKey, type DayRangeKeys } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';
import { normalizeName } from '~/store/customers/helpers';
import { lostChequesTotal } from '~/store/accounting/helpers/cheques';
import {
  instrumentsTotal,
  unallocated,
} from '~/store/accounting/helpers/money';
import { OPENING_TITLE } from '~/store/accounting/helpers/opening';
import { purchaseSeries } from '~/store/accounting/helpers/purchases';
import type {
  ListFilters,
  MoneyAccount,
  MoneyDoc,
  MoneyMethod,
  SavedPurchase,
} from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import type { SavedInvoice } from '~/store/invoices/types';
import { useInvoicesStore } from '~/store/invoices/useInvoicesStore';
import { inDateRange } from '../../data-table/useDateFilter';
import { METHOD_LABELS } from './common';

// One row of the receipts and payments list.
export type MoneyRow = {
  id: string;
  doc: MoneyDoc;
  // How the money moved: «نقد · صندوق اصلی», or «نقد + واریز × ۲» for
  // several instruments.
  method: string;
  // What it settled: «فاکتور #۱۱۵۸، #۱۱۶۱», «خرید #۳۸ + علی‌الحساب».
  purpose: string;
  // + for a receipt, − for a payment.
  amount: number;
};

// How a document moved its money, for a list row or a settlement line: one
// way with its account («نقد · صندوق اصلی»), a cheque with its serial
// («چک ۸۸۲۱۰۴»), or several ways counted.
export function methodText(doc: MoneyDoc, accounts: MoneyAccount[]): string {
  const { instruments } = doc;
  if (instruments.length === 1) {
    const [only] = instruments;
    const account = accounts.find((a) => a.id === only.accountId);
    const serial = only.cheque?.serial;
    const label = serial
      ? `${METHOD_LABELS[only.method]} ${convertToPersianDigits(serial)}`
      : METHOD_LABELS[only.method];
    return [label, account?.name].filter(Boolean).join(' · ');
  }
  const counts = new Map<MoneyMethod, number>();
  for (const { method } of instruments) {
    counts.set(method, (counts.get(method) ?? 0) + 1);
  }
  return [...counts]
    .map(([method, count]) =>
      count > 1 ? `${METHOD_LABELS[method]} × ${count}` : METHOD_LABELS[method]
    )
    .join(' + ');
}

// The settled documents, those of one series sharing its name, then
// «علی‌الحساب» for whatever is left on the person's account. An old debt
// from the opening balances is «مانده افتتاحیه».
function purposeText(
  doc: MoneyDoc,
  invoices: SavedInvoice[],
  purchases: SavedPurchase[],
  lost: number
): string {
  if (instrumentsTotal(doc) <= 0) return 'بدون مبلغ';
  const series = new Map<string, string[]>();
  for (const allocation of doc.allocations) {
    let name = 'فاکتور';
    let number: string | undefined;
    if (allocation.type === 'opening') {
      name = OPENING_TITLE;
    } else if (allocation.type === 'invoice') {
      number = invoices.find((saved) => saved.id === allocation.id)?.data
        .invoiceNumber;
    } else {
      const purchase = purchases.find((saved) => saved.id === allocation.id);
      name = purchase ? purchaseSeries(purchase.kind) : 'خرید';
      number = purchase?.number;
    }
    const numbers = series.get(name) ?? [];
    if (number) numbers.push(`#${number}`);
    series.set(name, numbers);
  }
  const parts = [...series].map(([name, numbers]) =>
    [name, numbers.join('، ')].filter(Boolean).join(' ')
  );
  if (unallocated(doc, lost) > 0) parts.push('علی‌الحساب');
  return convertToPersianDigits(parts.join(' + '));
}

const newestFirst = (a: MoneyRow, b: MoneyRow): number =>
  (jalaliKey(b.doc.date) ?? 0) - (jalaliKey(a.doc.date) ?? 0) ||
  b.doc.createdAt.localeCompare(a.doc.createdAt);

// The receipts and payments the list shows, newest first: those of the
// filter's direction, dated within `range`, whose number, person, method,
// settled documents, notes or tracking numbers contain the search.
export function useMoneyRows(
  filters: ListFilters,
  range: DayRangeKeys | null
): { rows: MoneyRow[]; total: number } {
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const purchases = useAccountingStore((state) => state.purchases);
  const cheques = useAccountingStore((state) => state.cheques);
  const invoices = useInvoicesStore((state) => state.invoices);

  const query = normalizeName(filters.search);
  const rows = moneyDocs
    .filter(
      (doc) =>
        (filters.type === 'all' || doc.direction === filters.type) &&
        inDateRange(doc.date, range)
    )
    .map(
      (doc): MoneyRow => ({
        id: doc.id,
        doc,
        method: methodText(doc, accounts),
        purpose: purposeText(
          doc,
          invoices,
          purchases,
          lostChequesTotal(cheques, doc.id)
        ),
        amount: (doc.direction === 'receipt' ? 1 : -1) * instrumentsTotal(doc),
      })
    )
    .filter(
      (row) =>
        !query ||
        [
          row.doc.number,
          row.doc.personName,
          row.method,
          row.purpose,
          row.doc.notes,
          ...row.doc.instruments.flatMap((instrument) => [
            instrument.reference,
            instrument.cheque?.serial ?? '',
            instrument.cheque?.sayadId ?? '',
          ]),
        ].some((text) => normalizeName(text).includes(query))
    )
    .sort(newestFirst);

  return { rows, total: moneyDocs.length };
}
