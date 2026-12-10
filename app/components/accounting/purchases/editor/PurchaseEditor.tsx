import { useState, type ReactNode } from 'react';
import { ArrowRight, Save, X } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '~/components/ui/button';
import { Alert } from '~/components/warehouse/Alert';
import { convertToPersianDigits } from '~/lib/utils';
import type { SavedPurchase } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { documentName, PurchaseKindBadge } from '../common';
import CostsCard from './CostsCard';
import PurchaseHeaderCard from './PurchaseHeaderCard';
import PurchaseKindSwitch from './PurchaseKindSwitch';
import PurchaseLinesCard from './PurchaseLinesCard';
import PurchaseTotalBar from './PurchaseTotalBar';
import SettlementCard from './SettlementCard';
import { saveNote } from './saveNote';
import { usePurchaseSaver } from './usePurchaseSaver';

// Writes a new purchase or expense from the store's draft, or edits the
// saved `purchase` (loaded into the draft first). Every kind shares one
// layout: the header, the rows, freight and VAT beside the payment, the
// totals bar and the save bar. A حواله مصرف pays no one, so it has no
// payment card. A saved document keeps its kind.
export default function PurchaseEditor({
  purchase,
}: {
  purchase?: SavedPurchase;
}): ReactNode {
  const draft = useAccountingStore((state) => state.draft);
  const touched = useAccountingStore((state) => state.draftTouched);
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const setView = useAccountingStore((state) => state.setView);
  const [confirmDiscard, setConfirmDiscard] = useState(false);

  const name = documentName(draft.kind);
  // Back to the document being edited, or to the list.
  const leave = () =>
    setView(
      'purchases',
      purchase ? { mode: 'view', id: purchase.id } : { mode: 'list' }
    );
  const cancel = () => (touched ? setConfirmDiscard(true) : leave());

  const { save, dialogs } = usePurchaseSaver(purchase?.id, ({ number }) => {
    const done = purchase ? 'ویرایش' : 'ثبت';
    toast.success(`${name} #${convertToPersianDigits(number)} ${done} شد.`);
    leave();
  });

  const title = purchase
    ? `ویرایش ${name} #${convertToPersianDigits(purchase.number)}`
    : `${name} جدید`;

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={cancel}
            className="gap-1 text-brand-900 hover:cursor-pointer hover:bg-brand-50 hover:text-brand-950"
          >
            <ArrowRight />
            {purchase ? 'بازگشت' : 'فهرست اسناد'}
          </Button>
          <span className="text-slate-400" aria-hidden="true">
            /
          </span>
          <h2 className="text-lg font-extrabold text-slate-800 lg:text-xl">
            {title}
          </h2>
        </div>
        {purchase ? (
          <PurchaseKindBadge kind={purchase.kind} />
        ) : (
          <PurchaseKindSwitch />
        )}
      </div>

      <PurchaseHeaderCard purchase={purchase} />
      <PurchaseLinesCard />
      {draft.kind !== 'consumption' && (
        <div className="flex flex-col gap-4 lg:flex-row">
          <CostsCard />
          <SettlementCard />
        </div>
      )}
      <PurchaseTotalBar />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-slate-600">
          {saveNote(draft, accounts, purchase !== undefined)}
        </p>
        <div className="flex gap-2.5">
          <Button
            variant="outline"
            onClick={cancel}
            className="gap-2 hover:cursor-pointer"
          >
            <X />
            انصراف
          </Button>
          <Button
            onClick={save}
            className="gap-2 bg-brand-800 font-bold text-white hover:cursor-pointer hover:bg-brand-900"
          >
            <Save />
            {purchase ? 'ذخیره تغییرات' : `ثبت ${name}`}
          </Button>
        </div>
      </div>

      {dialogs}
      <Alert
        open={confirmDiscard}
        set={setConfirmDiscard}
        title="انصراف از سند"
        description="تغییرات ذخیره نشده از بین می‌رود. ادامه می‌دهید؟"
        variant="warning"
        cancelText="ادامه ویرایش"
        confirmText="انصراف از تغییرات"
        onConfirm={leave}
      />
    </div>
  );
}
