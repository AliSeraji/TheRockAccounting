import type { ReactNode } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { Card, CardContent } from '~/components/ui/card';
import DataTable from '~/components/data-table/DataTable';
import ListEmpty from '~/components/data-table/ListEmpty';
import ListHeader from '~/components/data-table/ListHeader';
import type { ListFilter } from '~/components/data-table/types';
import { useDateFilter } from '~/components/data-table/useDateFilter';
import { useIsMobile } from '~/hooks/use-mobile';
import type { ListFilters, MoneyDoc } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { useOpenDocument } from '../shared/useOpenDocument';
import { MONEY_CARD_COLUMNS, MONEY_COLUMNS } from './columns';
import { DIRECTION_OPTIONS } from './common';
import { useMoneyRows, type MoneyRow } from './useMoneyRows';

const PAGE_SIZE = 20;

// The دریافت و پرداخت tab's list: every receipt and payment, newest first.
// A linked one opens the invoice or purchase it came from; one entered on
// this tab goes to `onOpen`. `actions` are the desktop header's buttons.
export default function MoneyList({
  actions,
  onOpen,
}: {
  actions: ReactNode;
  onOpen: (doc: MoneyDoc) => void;
}): ReactNode {
  const filters = useAccountingStore((state) => state.filters.money);
  const page = useAccountingStore((state) => state.pages.money);
  const setFilters = useAccountingStore((state) => state.setFilters);
  const setPage = useAccountingStore((state) => state.setPage);
  const openDocument = useOpenDocument();
  const isMobile = useIsMobile();

  const filter = (change: Partial<ListFilters>) => setFilters('money', change);
  const dateFilter = useDateFilter(filters, filter);
  const { rows, total } = useMoneyRows(filters, dateFilter.range);
  const totalPages = Math.ceil(rows.length / PAGE_SIZE);
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const listFilters: ListFilter[] = [
    {
      key: 'type',
      label: 'نوع سند',
      value: filters.type,
      options: DIRECTION_OPTIONS,
      onChange: (type) => filter({ type }),
      icon: ArrowLeftRight,
      variant: 'segmented',
    },
    dateFilter.filter,
  ];

  const open = ({ doc }: MoneyRow) =>
    doc.source ? openDocument(doc.source) : onOpen(doc);

  return (
    <Card className="w-full border-slate-200 bg-white/90 backdrop-blur">
      <ListHeader
        title="دریافت‌ها و پرداخت‌ها"
        noun="سند"
        shown={rows.length}
        total={total}
        search={filters.search}
        onSearchChange={(search) => filter({ search })}
        searchPlaceholder="شماره، شخص یا فاکتور..."
        filters={listFilters}
        actions={actions}
      />

      <CardContent className="p-0">
        {visible.length === 0 ? (
          <ListEmpty
            icon={ArrowLeftRight}
            title={
              total === 0
                ? 'هنوز دریافت یا پرداختی ثبت نشده است'
                : 'سندی با این مشخصات یافت نشد'
            }
            hint={
              total === 0
                ? 'دریافتیِ فاکتورها، پرداختِ همراه خریدها و سندهای «دریافت جدید» و «پرداخت جدید» این‌جا نمایش داده می‌شوند.'
                : undefined
            }
          />
        ) : (
          <DataTable
            columns={isMobile ? MONEY_CARD_COLUMNS : MONEY_COLUMNS}
            items={visible}
            firstRowNumber={(page - 1) * PAGE_SIZE + 1}
            onSelect={open}
            currentPage={page}
            totalPages={totalPages}
            setCurrentPage={(next) => setPage('money', next)}
          />
        )}
      </CardContent>
    </Card>
  );
}
