import type { ReactNode } from 'react';
import { Landmark, Pencil } from 'lucide-react';
import { Button } from '~/components/ui/button';
import { Card, CardContent } from '~/components/ui/card';
import DataTable from '~/components/data-table/DataTable';
import ListEmpty from '~/components/data-table/ListEmpty';
import ListHeader from '~/components/data-table/ListHeader';
import { useDateFilter } from '~/components/data-table/useDateFilter';
import { useIsMobile } from '~/hooks/use-mobile';
import { can } from '~/lib/permissions';
import { convertToPersianDigits } from '~/lib/utils';
import type { ListFilters, MoneyAccount } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { useMoneyDialog } from '../money/useMoneyDialog';
import { useOpenDocument } from '../shared/useOpenDocument';
import { STATEMENT_CARD_COLUMNS, STATEMENT_COLUMNS } from './statementColumns';
import { useStatementRows, type StatementRow } from './useStatementRows';

const PAGE_SIZE = 20;

// گردش حساب: one account's statement, newest first, with the balance after
// each line. A purchase line opens the document in its tab, a linked
// receipt or payment the invoice or purchase it came from, another receipt
// or payment its form, and a transfer line the transfer dialog.
export default function AccountStatement({
  account,
  onEdit,
  onOpenTransfer,
}: {
  account: MoneyAccount;
  onEdit: () => void;
  onOpenTransfer: (id: string) => void;
}): ReactNode {
  const filters = useAccountingStore((state) => state.filters.treasury);
  const page = useAccountingStore((state) => state.pages.treasury);
  const setFilters = useAccountingStore((state) => state.setFilters);
  const setPage = useAccountingStore((state) => state.setPage);
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const openDocument = useOpenDocument();
  const moneyDialog = useMoneyDialog();
  const isMobile = useIsMobile();

  const filter = (change: Partial<ListFilters>) =>
    setFilters('treasury', change);
  const dateFilter = useDateFilter(filters, filter);
  const { rows, total } = useStatementRows(
    account.id,
    filters.search,
    dateFilter.range
  );
  const totalPages = Math.ceil(rows.length / PAGE_SIZE);
  const visible = rows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const open = ({ ref }: StatementRow) => {
    if (ref?.type === 'purchase') {
      openDocument({ type: 'purchase', id: ref.id });
    } else if (ref?.type === 'receipt' || ref?.type === 'payment') {
      const doc = moneyDocs.find((other) => other.id === ref.id);
      if (doc?.source) openDocument(doc.source);
      else if (doc) moneyDialog.openDoc(doc);
    } else if (ref?.type === 'transfer' && can('editAccountingDoc')) {
      onOpenTransfer(ref.id);
    }
  };

  return (
    <Card className="w-full border-slate-200 bg-white/90 backdrop-blur">
      <ListHeader
        title={`گردش حساب — ${convertToPersianDigits(account.name)}`}
        noun="ردیف"
        shown={rows.filter((row) => row.ref).length}
        total={total}
        search={filters.search}
        onSearchChange={(search) => filter({ search })}
        searchPlaceholder="سند، شرح یا توضیح..."
        filters={[dateFilter.filter]}
        titleAction={
          <Button
            variant="ghost"
            size="sm"
            onClick={onEdit}
            aria-label="ویرایش حساب"
            className="h-8 gap-1.5 px-2 text-slate-600 hover:cursor-pointer hover:text-slate-900"
          >
            <Pencil className="size-3.5" />
            <span className="hidden md:inline">ویرایش حساب</span>
          </Button>
        }
      />

      <CardContent className="p-0">
        {visible.length === 0 ? (
          <ListEmpty
            icon={Landmark}
            title={
              total === 0
                ? 'هنوز گردشی برای این حساب ثبت نشده است'
                : 'گردشی با این مشخصات یافت نشد'
            }
            hint={
              total === 0
                ? 'خرید، هزینه، دریافت، پرداخت و انتقال‌هایی که با این حساب ثبت شوند، این‌جا نمایش داده می‌شوند.'
                : undefined
            }
          />
        ) : (
          <DataTable
            columns={isMobile ? STATEMENT_CARD_COLUMNS : STATEMENT_COLUMNS}
            items={visible}
            firstRowNumber={(page - 1) * PAGE_SIZE + 1}
            onSelect={open}
            currentPage={page}
            totalPages={totalPages}
            setCurrentPage={(next) => setPage('treasury', next)}
          />
        )}
      </CardContent>
      {moneyDialog.dialog}
    </Card>
  );
}
