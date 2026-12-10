import { useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { Alert } from '~/components/warehouse/Alert';
import { warehouseTitle } from '~/components/warehouse/common';
import { convertToPersianDigits } from '~/lib/utils';
import { settledDraft } from '~/store/accounting/helpers/purchaseDraft';
import { purchaseWarehouse } from '~/store/accounting/helpers/purchases';
import type { PurchaseSaveResult } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { documentName } from '../common';

type Saved = Extract<PurchaseSaveResult, { ok: true }>;

// Saves the editor's draft, over the document `id` when editing. A document
// that brings goods in, or takes them out, changes the warehouse stock, so
// it asks first, as sales invoices do. A supplier added on the way gets
// their own toast. Render the returned `dialogs` once.
export function usePurchaseSaver(
  id: string | undefined,
  onSaved: (saved: Saved) => void
): { save: () => void; dialogs: ReactNode } {
  const savePurchase = useAccountingStore((state) => state.savePurchase);
  const kind = useAccountingStore((state) => state.draft.kind);
  const warehouse = useAccountingStore((state) =>
    purchaseWarehouse(state.draft)
  );
  const [problems, setProblems] = useState<string[]>([]);
  const [confirmStock, setConfirmStock] = useState(false);

  const commit = () => {
    const { draft } = useAccountingStore.getState();
    const result = savePurchase(settledDraft(draft), id);
    if (!result.ok) {
      setProblems(result.problems);
      return;
    }
    onSaved(result);
    const { newSupplier } = result;
    if (newSupplier) {
      toast.success(
        `«${convertToPersianDigits(newSupplier.businessName)}» با کد ${convertToPersianDigits(newSupplier.code)} به‌عنوان تامین‌کننده به اشخاص اضافه شد.`
      );
    }
  };

  const save = () => {
    if (warehouse) setConfirmStock(true);
    else commit();
  };

  const dialogs = (
    <>
      <Alert
        open={problems.length > 0}
        set={() => setProblems([])}
        title="ثبت سند ممکن نیست"
        description={problems.join('؛ ')}
        variant="error"
      />
      <Alert
        open={confirmStock}
        set={setConfirmStock}
        title={`ثبت ${documentName(kind)}`}
        description={`موجودی «${warehouse ? warehouseTitle(warehouse) : ''}» بر اساس ردیف‌های این سند به‌روز می‌شود. ثبت شود؟`}
        variant="warning"
        cancelText="انصراف"
        confirmText="ثبت"
        onConfirm={commit}
      />
    </>
  );

  return { save, dialogs };
}
