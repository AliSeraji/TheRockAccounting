import type { ReactNode } from 'react';
import { Lock, Pencil } from 'lucide-react';
import InvoiceTableCard from '~/components/floating-table/InvoiceTableCard';
import SummaryRow from '~/components/record-view/SummaryRow';
import ViewField from '~/components/record-view/ViewField';
import ViewHeader from '~/components/record-view/ViewHeader';
import { Button } from '~/components/ui/button';
import { warehouseTitle } from '~/components/warehouse/common';
import { can } from '~/lib/permissions';
import { convertToPersianDigits } from '~/lib/utils';
import { purchaseTotals } from '~/store/accounting/helpers/purchaseLines';
import { purchaseWarehouse } from '~/store/accounting/helpers/purchases';
import type { SavedPurchase } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import FormCard from '../../shared/FormCard';
import { formatRials } from '../../shared/format';
import {
  documentName,
  PURCHASE_LINES_TITLE,
  PurchaseKindBadge,
} from '../common';
import ViewLines from './ViewLines';

const rials = (amount: number): string => `${formatRials(amount)} ریال`;

// A saved purchase or expense, read-only, laid out like a saved invoice:
// the header with «ویرایش», the document's details, its rows, and what it
// cost, what was paid and what is still owed.
export default function PurchaseView({
  purchase,
}: {
  purchase: SavedPurchase;
}): ReactNode {
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const setView = useAccountingStore((state) => state.setView);
  const loadDraft = useAccountingStore((state) => state.loadDraft);

  const isExpense = purchase.kind === 'expense';
  const warehouse = purchaseWarehouse(purchase);
  const party = convertToPersianDigits(purchase.personName.trim());
  const account = accounts.find((a) => a.id === purchase.paidFrom);
  const vatRate = purchase.kind === 'expense' ? '' : purchase.vatRate;
  const { items, freight, vat, total, paid, remaining } =
    purchaseTotals(purchase);

  const edit = () => {
    loadDraft(purchase);
    setView('purchases', { mode: 'edit', id: purchase.id });
  };

  return (
    <div className="flex w-full flex-col gap-4">
      <ViewHeader
        title={`${documentName(purchase.kind)} #${convertToPersianDigits(purchase.number)}`}
        tags={<PurchaseKindBadge kind={purchase.kind} />}
        createdAt={purchase.createdAt}
        updatedAt={purchase.updatedAt}
        onBack={() => setView('purchases', { mode: 'list' })}
        backLabel="فهرست اسناد"
      >
        {can('editAccountingDoc') ? (
          <Button
            onClick={edit}
            className="gap-2 bg-linear-to-r from-brand-700 to-brand-900 hover:from-brand-800 hover:to-brand-950 text-white shadow-md hover:cursor-pointer"
          >
            <Pencil className="size-4" />
            ویرایش
          </Button>
        ) : (
          <span className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600">
            <Lock className="size-3.5" />
            اجازه ویرایش این سند را ندارید
          </span>
        )}
      </ViewHeader>

      <FormCard title="مشخصات سند">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ViewField
            label={isExpense ? 'طرف حساب' : 'تامین‌کننده'}
            value={party || (isExpense ? 'بدون طرف حساب' : '')}
          />
          <ViewField
            label={isExpense ? 'شماره قبض / فاکتور' : 'شماره فاکتور فروشنده'}
            value={purchase.billNumber}
          />
          <ViewField label="تاریخ" value={purchase.date} />
          <ViewField
            label={isExpense ? 'انبار' : 'انبار مقصد'}
            value={
              warehouse ? warehouseTitle(warehouse) : 'هزینه به انبار نمی‌رود'
            }
          />
        </div>
      </FormCard>

      <InvoiceTableCard
        title={PURCHASE_LINES_TITLE[purchase.kind]}
        count={purchase.lines.length}
      >
        <ViewLines purchase={purchase} />
      </InvoiceTableCard>

      <FormCard title="خلاصه مالی">
        <div className="flex flex-col gap-3">
          {!isExpense && (
            <>
              <SummaryRow label="جمع اقلام" value={rials(items)} />
              <SummaryRow label="کرایه حمل" value={rials(freight)} />
              <SummaryRow
                label={`ارزش افزوده (${convertToPersianDigits(vatRate || '0')}٪)`}
                value={rials(vat)}
              />
            </>
          )}
          <SummaryRow label="جمع سند" value={rials(total)} strong />
          <SummaryRow
            label={
              paid > 0 && account
                ? `پرداخت‌شده از ${convertToPersianDigits(account.name)}`
                : 'پرداخت‌شده'
            }
            value={rials(paid)}
          />
          <SummaryRow
            label={party ? `مانده بدهی به ${party}` : 'مانده بدهی'}
            value={rials(remaining)}
          />
        </div>
      </FormCard>
    </div>
  );
}
