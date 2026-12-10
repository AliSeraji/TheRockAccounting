import type { ReactNode } from 'react';
import SummaryRow from '~/components/record-view/SummaryRow';
import { warehouseTitle } from '~/components/warehouse/common';
import { convertToPersianDigits } from '~/lib/utils';
import { purchaseTotals } from '~/store/accounting/helpers/purchaseLines';
import type { SavedPurchase } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import FormCard from '../../shared/FormCard';
import { formatRials } from '../../shared/format';

// What a saved حواله مصرف cost: its goods at their last purchase prices,
// taken off the warehouse's value and booked to its expense category. It
// pays no one, so there is nothing to settle.
export default function ConsumptionSummary({
  purchase,
}: {
  purchase: Extract<SavedPurchase, { kind: 'consumption' }>;
}): ReactNode {
  const categories = useAccountingStore((state) => state.expenseCategories);
  const category = categories.find((c) => c.id === purchase.categoryId);
  const { total } = purchaseTotals(purchase);
  const warehouse = warehouseTitle(purchase.warehouse);
  const expense = convertToPersianDigits(category?.name ?? '');

  return (
    <FormCard title="خلاصه مالی">
      <div className="flex flex-col gap-3">
        <SummaryRow
          label="جمع سند"
          value={`${formatRials(total)} ریال`}
          strong
        />
        <p className="text-[13px] leading-6 text-slate-600">
          {`بهای هر کالا آخرین بهای خرید آن تا تاریخ حواله است. این مبلغ از ارزش «${warehouse}» کم و به هزینه «${expense}» اضافه شد.`}
        </p>
      </div>
    </FormCard>
  );
}
