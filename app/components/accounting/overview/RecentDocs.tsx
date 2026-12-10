import type { ReactNode } from 'react';
import { ChevronLeft, FileText } from 'lucide-react';
import { Button } from '~/components/ui/button';
import DataTable from '~/components/data-table/DataTable';
import ListEmpty from '~/components/data-table/ListEmpty';
import { useIsMobile } from '~/hooks/use-mobile';
import type { MoneyDoc } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import FormCard from '../shared/FormCard';
import { useOpenRef } from '../shared/useOpenRef';
import { RECENT_COLUMNS } from './recentColumns';
import { recentRows } from './recentRows';

// آخرین اسناد: the latest documents of every kind, six on desktop and four
// on phones. A row opens its document; a transfer opens the statement of
// the account it left. «همه اسناد» goes to the receipts and payments.
export default function RecentDocs({
  onOpenMoneyDoc,
}: {
  onOpenMoneyDoc: (doc: MoneyDoc) => void;
}): ReactNode {
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const purchases = useAccountingStore((state) => state.purchases);
  const cheques = useAccountingStore((state) => state.cheques);
  const transfers = useAccountingStore((state) => state.transfers);
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const categories = useAccountingStore((state) => state.expenseCategories);
  const openStatement = useAccountingStore((state) => state.openStatement);
  const setActiveTab = useAccountingStore((state) => state.setActiveTab);
  const isMobile = useIsMobile();
  const openRef = useOpenRef({
    openMoneyDoc: onOpenMoneyDoc,
    openTransfer: (id) => {
      const transfer = transfers.find((saved) => saved.id === id);
      if (!transfer) return;
      openStatement(transfer.fromId);
      setActiveTab('treasury');
    },
  });

  const rows = recentRows(
    { moneyDocs, purchases, cheques, transfers, accounts, categories },
    isMobile ? 4 : 6
  );

  return (
    <FormCard
      title="آخرین اسناد"
      aside={
        <Button
          variant="link"
          size="sm"
          onClick={() => setActiveTab('money')}
          className="h-auto gap-0.5 p-0 text-brand-900 hover:cursor-pointer"
        >
          همه اسناد
          <ChevronLeft className="size-4" />
        </Button>
      }
      bodyClassName="p-0"
    >
      {rows.length === 0 ? (
        <ListEmpty
          icon={FileText}
          title="هنوز سندی ثبت نشده است"
          hint="خرید، هزینه، دریافت، پرداخت، چک و انتقال‌ها این‌جا نمایش داده می‌شوند."
        />
      ) : (
        <DataTable
          columns={RECENT_COLUMNS}
          items={rows}
          firstRowNumber={1}
          onSelect={(row) => openRef(row.ref)}
          currentPage={1}
          totalPages={1}
          setCurrentPage={() => {}}
        />
      )}
    </FormCard>
  );
}
