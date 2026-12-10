import type { ReactNode } from 'react';
import ViewField from '~/components/record-view/ViewField';
import { warehouseTitle } from '~/components/warehouse/common';
import type { SavedPurchase } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import FormCard from '../../shared/FormCard';

// A saved حواله مصرف's details, in place of a purchase's party and bill:
// the expense category its goods were booked to, what they were for, its
// date and the warehouse they left.
export default function ConsumptionDetails({
  purchase,
}: {
  purchase: Extract<SavedPurchase, { kind: 'consumption' }>;
}): ReactNode {
  const categories = useAccountingStore((state) => state.expenseCategories);
  const category = categories.find((c) => c.id === purchase.categoryId);

  return (
    <FormCard title="مشخصات سند">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ViewField label="دسته هزینه" value={category?.name ?? ''} />
        <ViewField label="شرح" value={purchase.notes} />
        <ViewField label="تاریخ" value={purchase.date} />
        <ViewField
          label="انبار مبدأ"
          value={warehouseTitle(purchase.warehouse)}
        />
      </div>
    </FormCard>
  );
}
