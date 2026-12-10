import type { ReactNode } from 'react';
import { ArrowUpRight, Lock, Pencil } from 'lucide-react';
import InvoiceTableCard from '~/components/floating-table/InvoiceTableCard';
import SummaryRow from '~/components/record-view/SummaryRow';
import ViewField from '~/components/record-view/ViewField';
import ViewHeader from '~/components/record-view/ViewHeader';
import { Button } from '~/components/ui/button';
import { warehouseTitle } from '~/components/warehouse/common';
import { can } from '~/lib/permissions';
import { convertToPersianDigits } from '~/lib/utils';
import { purchaseSettlement } from '~/store/accounting/helpers/allocations';
import { purchaseTotals } from '~/store/accounting/helpers/purchaseLines';
import { purchaseWarehouse } from '~/store/accounting/helpers/purchases';
import type { SavedPurchase } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import SettlementList from '../../money/SettlementList';
import { useMoneyDialog } from '../../money/useMoneyDialog';
import FormCard from '../../shared/FormCard';
import { formatRials } from '../../shared/format';
import {
  documentName,
  PURCHASE_LINES_TITLE,
  PurchaseKindBadge,
} from '../common';
import ConsumptionDetails from './ConsumptionDetails';
import ConsumptionSummary from './ConsumptionSummary';
import ViewLines from './ViewLines';

const rials = (amount: number): string => `${formatRials(amount)} ریال`;

// A saved purchase or expense, read-only, laid out like a saved invoice:
// the header with «ثبت پرداخت» and «ویرایش», the document's details, its
// rows, and what it cost, the payments that settled it and what is still
// owed. A حواله مصرف pays no one, so its details and summary are its own.
export default function PurchaseView({
  purchase,
}: {
  purchase: SavedPurchase;
}): ReactNode {
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const setView = useAccountingStore((state) => state.setView);
  const loadDraft = useAccountingStore((state) => state.loadDraft);
  const moneyDialog = useMoneyDialog();

  const isExpense = purchase.kind === 'expense';
  const warehouse = purchaseWarehouse(purchase);
  const party = convertToPersianDigits(purchase.personName.trim());
  // An expense without a party pays itself, from this account.
  const account = accounts.find((a) => a.id === purchase.paidFrom);
  const vatRate = 'vatRate' in purchase ? purchase.vatRate : '';
  const { items, freight, vat, total } = purchaseTotals(purchase);
  const { paid, remaining } = purchaseSettlement(purchase, moneyDocs);
  const target = { type: 'purchase', id: purchase.id } as const;

  const edit = () => {
    loadDraft(purchase);
    setView('purchases', { mode: 'edit', id: purchase.id });
  };

  const pay = () =>
    moneyDialog.openNew('payment', {
      personId: purchase.personId,
      personName: purchase.personName,
      target,
      amount: remaining,
    });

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
        {purchase.personId && remaining > 0 && (
          <Button
            variant="outline"
            onClick={pay}
            className="gap-2 border-brand-300 text-brand-900 hover:bg-brand-50 hover:cursor-pointer"
          >
            <ArrowUpRight className="size-4" />
            ثبت پرداخت
          </Button>
        )}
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

      {purchase.kind === 'consumption' ? (
        <ConsumptionDetails purchase={purchase} />
      ) : (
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
      )}

      <InvoiceTableCard
        title={PURCHASE_LINES_TITLE[purchase.kind]}
        count={purchase.lines.length}
      >
        <ViewLines purchase={purchase} />
      </InvoiceTableCard>

      {purchase.kind === 'consumption' ? (
        <ConsumptionSummary purchase={purchase} />
      ) : (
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
            {purchase.personId ? (
              <>
                <SettlementList target={target} onOpen={moneyDialog.openDoc} />
                <SummaryRow label="پرداخت‌شده" value={rials(paid)} />
                <SummaryRow
                  label={`مانده بدهی به ${party}`}
                  value={rials(remaining)}
                />
              </>
            ) : (
              <SummaryRow
                label={
                  account
                    ? `پرداخت‌شده از ${convertToPersianDigits(account.name)}`
                    : 'پرداخت‌شده'
                }
                value={rials(paid)}
              />
            )}
          </div>
        </FormCard>
      )}
      {moneyDialog.dialog}
    </div>
  );
}
