import { convertToPersianDigits } from '~/lib/utils';
import { purchaseSettlement } from '~/store/accounting/helpers/allocations';
import { purchaseTotals } from '~/store/accounting/helpers/purchaseLines';
import { purchaseWarehouse } from '~/store/accounting/helpers/purchases';
import type {
  ExpenseCategory,
  MoneyAccount,
  MoneyDoc,
  SavedPurchase,
} from '~/store/accounting/types';
import { EMPTY } from '../../data-table/constants';
import type { DataTableColumn } from '../../data-table/types';
import { warehouseTitle } from '../../warehouse/common';
import { formatRials } from '../shared/format';
import { PurchaseKindBadge } from './common';

// What the columns look up: accounts and categories by id, and the
// payments that settled each document.
export interface PurchaseColumnContext {
  accounts: MoneyAccount[];
  categories: ExpenseCategory[];
  moneyDocs: MoneyDoc[];
}

// Who the document is with. An expense without a party names its
// categories instead, and a حواله مصرف the category it was booked to.
export const partyOf = (
  purchase: SavedPurchase,
  categories: ExpenseCategory[]
): string => {
  if (purchase.personName) return purchase.personName;
  const ids =
    purchase.kind === 'expense'
      ? purchase.lines.map((line) => line.categoryId)
      : purchase.kind === 'consumption'
        ? [purchase.categoryId]
        : [];
  const names = ids.map((id) => categories.find((c) => c.id === id)?.name);
  return [...new Set(names.filter(Boolean))].join('، ') || EMPTY;
};

// Where the goods went, or which account paid an expense, and the
// supplier's own bill number.
const detailOf = (
  purchase: SavedPurchase,
  accounts: MoneyAccount[]
): string => {
  const warehouse = purchaseWarehouse(purchase);
  const where = warehouse
    ? warehouseTitle(warehouse)
    : accounts.find((account) => account.id === purchase.paidFrom)?.name;
  const bill = purchase.billNumber && `فاکتور ${purchase.billNumber}`;
  const text = [where, bill].filter(Boolean).join(' · ');
  return text ? convertToPersianDigits(text) : EMPTY;
};

export const purchaseColumns = ({
  accounts,
  categories,
  moneyDocs,
}: PurchaseColumnContext): DataTableColumn<SavedPurchase>[] => [
  {
    key: 'number',
    label: 'شماره',
    width: 'w-[8%]',
    className:
      'text-slate-700 font-vazirmatn text-md whitespace-nowrap items-center',
    mobile: 'code',
    render: (purchase) => convertToPersianDigits(purchase.number),
  },
  {
    key: 'kind',
    label: 'نوع سند',
    width: 'w-[11%]',
    mobile: 'badge',
    render: (purchase) => <PurchaseKindBadge kind={purchase.kind} />,
  },
  {
    key: 'party',
    label: 'طرف حساب',
    width: 'w-[20%]',
    className: 'font-medium text-slate-800',
    mobile: 'title',
    render: (purchase) => convertToPersianDigits(partyOf(purchase, categories)),
  },
  {
    key: 'date',
    label: 'تاریخ',
    width: 'w-[10%]',
    mobile: 'meta',
    render: (purchase) =>
      purchase.date ? convertToPersianDigits(purchase.date) : EMPTY,
  },
  {
    key: 'detail',
    label: 'انبار یا حساب',
    width: 'w-[17%]',
    mobile: 'meta',
    render: (purchase) => detailOf(purchase, accounts),
  },
  {
    key: 'total',
    label: 'جمع سند (ریال)',
    width: 'w-[13%]',
    className: 'font-semibold text-slate-800',
    mobile: 'highlight',
    render: (purchase) => formatRials(purchaseTotals(purchase).total),
  },
  // A حواله مصرف pays no one.
  {
    key: 'paid',
    label: 'پرداخت‌شده',
    width: 'w-[10%]',
    render: (purchase) =>
      purchase.kind === 'consumption'
        ? EMPTY
        : formatRials(purchaseSettlement(purchase, moneyDocs).paid),
  },
  {
    key: 'remaining',
    label: 'مانده بدهی',
    width: 'w-[11%]',
    render: (purchase) => {
      if (purchase.kind === 'consumption') return EMPTY;
      const { remaining } = purchaseSettlement(purchase, moneyDocs);
      return (
        <span className={remaining > 0 ? 'font-semibold' : 'text-slate-500'}>
          {formatRials(remaining)}
        </span>
      );
    },
  },
];
