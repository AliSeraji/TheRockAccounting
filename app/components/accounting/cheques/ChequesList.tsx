import type { ReactNode } from 'react';
import { Banknote, CircleDot } from 'lucide-react';
import DataTable from '~/components/data-table/DataTable';
import ListEmpty from '~/components/data-table/ListEmpty';
import ListHeader from '~/components/data-table/ListHeader';
import type { ListFilter } from '~/components/data-table/types';
import { useDateFilter } from '~/components/data-table/useDateFilter';
import { Card, CardContent } from '~/components/ui/card';
import { SegmentedControl } from '~/components/ui/segmented-control';
import { useIsMobile } from '~/hooks/use-mobile';
import type {
  Cheque,
  ChequeDirection,
  ListFilters,
} from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { chequeColumns } from './columns';
import {
  CHEQUE_DIRECTION_OPTIONS,
  DIRECTION_STATUSES,
  statusOptions,
} from './common';
import { useChequeRows, type ChequeRow } from './useChequeRows';

const PAGE_SIZE = 20;

const EMPTY_TITLES: Record<ChequeDirection, string> = {
  received: 'هنوز چکی دریافت نشده است',
  issued: 'هنوز چکی صادر نشده است',
};

// The چک‌ها tab's list: the received or the issued cheques, those still
// waiting first. The direction switch sits beside the title, on phones
// too; then the status and due-date filters and search. A row opens the
// cheque (`onOpen`), and the cheque open at the moment (`openId`) stays
// marked.
export default function ChequesList({
  onOpen,
  openId,
}: {
  onOpen: (cheque: Cheque) => void;
  openId?: string;
}): ReactNode {
  const filters = useAccountingStore((state) => state.filters.cheques);
  const page = useAccountingStore((state) => state.pages.cheques);
  const setFilters = useAccountingStore((state) => state.setFilters);
  const setPage = useAccountingStore((state) => state.setPage);
  const isMobile = useIsMobile();

  const direction: ChequeDirection =
    filters.type === 'issued' ? 'issued' : 'received';
  const filter = (change: Partial<ListFilters>) =>
    setFilters('cheques', change);
  // On the due date, which is often still ahead: «این ماه» is all of it.
  const dateFilter = useDateFilter(filters, filter, {
    label: 'سررسید',
    wholePeriods: true,
  });
  const { rows, total } = useChequeRows(filters, direction, dateFilter.range);
  const totalPages = Math.ceil(rows.length / PAGE_SIZE);
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // A status both directions have (برگشتی، عودت شد، …) stays picked.
  const switchDirection = (type: string) => {
    const next: ChequeDirection = type === 'issued' ? 'issued' : 'received';
    const keep = DIRECTION_STATUSES[next].some(
      (status) => status === filters.status
    );
    filter({ type: next, status: keep ? filters.status : 'all' });
  };

  const listFilters: ListFilter[] = [
    {
      key: 'status',
      label: 'وضعیت',
      value: filters.status,
      options: statusOptions(direction),
      onChange: (status) => filter({ status }),
      icon: CircleDot,
    },
    dateFilter.filter,
  ];

  return (
    <Card className="w-full border-slate-200 bg-white/90 backdrop-blur">
      <ListHeader
        title="چک‌ها"
        noun="چک"
        shown={rows.length}
        total={total}
        search={filters.search}
        onSearchChange={(search) => filter({ search })}
        searchPlaceholder="شخص، صیادی یا سریال..."
        filters={listFilters}
        titleAction={
          <SegmentedControl
            value={direction}
            onChange={switchDirection}
            options={CHEQUE_DIRECTION_OPTIONS}
            label="نوع چک"
          />
        }
      />

      <CardContent className="p-0">
        {visible.length === 0 ? (
          <ListEmpty
            icon={Banknote}
            title={
              total === 0
                ? EMPTY_TITLES[direction]
                : 'چکی با این مشخصات یافت نشد'
            }
            hint={
              total === 0
                ? 'چک‌ها در تب «دریافت و پرداخت»، با روش «چک» یا «چک صادره»، ثبت می‌شوند.'
                : undefined
            }
          />
        ) : (
          <DataTable
            columns={chequeColumns(direction, isMobile)}
            items={visible}
            firstRowNumber={(page - 1) * PAGE_SIZE + 1}
            selectedId={openId}
            onSelect={(row: ChequeRow) => onOpen(row.cheque)}
            currentPage={page}
            totalPages={totalPages}
            setCurrentPage={(next) => setPage('cheques', next)}
          />
        )}
      </CardContent>
    </Card>
  );
}
