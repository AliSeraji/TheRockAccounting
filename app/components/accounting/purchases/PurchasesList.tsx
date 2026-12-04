import type { ReactNode } from 'react';
import { Layers, ShoppingCart } from 'lucide-react';
import { Card, CardContent } from '~/components/ui/card';
import DataTable from '~/components/data-table/DataTable';
import ListEmpty from '~/components/data-table/ListEmpty';
import ListHeader from '~/components/data-table/ListHeader';
import type { ListFilter } from '~/components/data-table/types';
import {
  inDateRange,
  useDateFilter,
} from '~/components/data-table/useDateFilter';
import { convertToEnDigits } from '~/lib/utils';
import type { ListFilters, SavedPurchase } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { purchaseColumns } from './columns';
import { PURCHASE_KIND_OPTIONS } from './common';

const PAGE_SIZE = 20;

const normalize = (text: string): string =>
  convertToEnDigits(text).trim().toLowerCase();

const matches = (
  purchase: SavedPurchase,
  { search, type }: ListFilters
): boolean => {
  const query = normalize(search);
  const { number, personName, billNumber, notes } = purchase;
  return (
    (type === 'all' || purchase.kind === type) &&
    (!query ||
      [number, personName, billNumber, notes].some((text) =>
        normalize(text).includes(query)
      ))
  );
};

// The خرید و هزینه tab's list: every purchase and expense, newest first.
export default function PurchasesList(): ReactNode {
  const purchases = useAccountingStore((state) => state.purchases);
  const filters = useAccountingStore((state) => state.filters.purchases);
  const page = useAccountingStore((state) => state.pages.purchases);
  const setFilters = useAccountingStore((state) => state.setFilters);
  const setPage = useAccountingStore((state) => state.setPage);
  const setView = useAccountingStore((state) => state.setView);
  const startDraft = useAccountingStore((state) => state.startDraft);
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const categories = useAccountingStore((state) => state.expenseCategories);
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);

  const filter = (change: Partial<ListFilters>) =>
    setFilters('purchases', change);
  const dateFilter = useDateFilter(filters, filter);

  const filtered = purchases.filter(
    (purchase) =>
      matches(purchase, filters) && inDateRange(purchase.date, dateFilter.range)
  );
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const listFilters: ListFilter[] = [
    {
      key: 'type',
      label: 'نوع سند',
      value: filters.type,
      options: PURCHASE_KIND_OPTIONS,
      onChange: (type) => filter({ type }),
      icon: Layers,
      variant: 'segmented',
    },
    dateFilter.filter,
  ];

  return (
    <Card className="w-full border-slate-200 bg-white/90 backdrop-blur">
      <ListHeader
        title="اسناد خرید و هزینه"
        noun="سند"
        shown={filtered.length}
        total={purchases.length}
        search={filters.search}
        onSearchChange={(search) => filter({ search })}
        searchPlaceholder="شماره، تامین‌کننده یا شماره فاکتور..."
        filters={listFilters}
        addLabel="سند جدید"
        onAdd={() => {
          startDraft();
          setView('purchases', { mode: 'create' });
        }}
      />

      <CardContent className="p-0">
        {visible.length === 0 ? (
          purchases.length === 0 ? (
            <ListEmpty
              icon={ShoppingCart}
              title="هنوز سندی ثبت نشده است"
              hint="خریدها و هزینه‌ها پس از ثبت با «سند جدید» اینجا نمایش داده می‌شوند."
            />
          ) : (
            <ListEmpty
              icon={ShoppingCart}
              title="سندی با این مشخصات یافت نشد"
            />
          )
        ) : (
          <DataTable
            columns={purchaseColumns({ accounts, categories, moneyDocs })}
            items={visible}
            firstRowNumber={(page - 1) * PAGE_SIZE + 1}
            onSelect={(purchase) =>
              setView('purchases', { mode: 'view', id: purchase.id })
            }
            currentPage={page}
            totalPages={totalPages}
            setCurrentPage={(next) => setPage('purchases', next)}
          />
        )}
      </CardContent>
    </Card>
  );
}
