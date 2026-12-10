import { useState, type ReactNode } from 'react';
import { Save, Undo2 } from 'lucide-react';
import { Button } from '~/components/ui/button';
import { Alert } from '~/components/warehouse/Alert';
import OpeningChequesCard from './OpeningChequesCard';
import OpeningHeader from './OpeningHeader';
import OpeningMoneyCard from './OpeningMoneyCard';
import OpeningPeopleCard from './OpeningPeopleCard';
import OpeningStockCard from './OpeningStockCard';
import OpeningSummary from './OpeningSummary';
import { useOpeningForm } from './useOpeningForm';
import { useOpeningSaver } from './useOpeningSaver';

// The «افتتاحیه» settings tab: where the company stood on the day it
// started using the app, entered once and corrected here. Without
// `can('enterOpeningBalances')` the form is read-only.
export default function OpeningSection(): ReactNode {
  const form = useOpeningForm();
  const { save, dialogs } = useOpeningSaver(form);
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const correcting = form.saved !== null;

  return (
    <div className="flex flex-col gap-5 px-2 lg:px-0" dir="rtl">
      <fieldset
        disabled={!form.allowed}
        className="flex min-w-0 flex-col gap-5"
      >
        <legend className="sr-only">افتتاحیه</legend>
        <OpeningHeader form={form} />
        <OpeningMoneyCard form={form} />
        <OpeningPeopleCard form={form} />
        <OpeningStockCard form={form} />
        <OpeningChequesCard form={form} />
      </fieldset>
      <OpeningSummary totals={form.totals} />

      {form.allowed && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[13px] text-slate-600">
            {correcting
              ? 'اصلاح، رقم‌های قبلی را برمی‌گرداند و رقم‌های تازه را ثبت می‌کند.'
              : 'با ثبت، مانده‌ها در حساب‌ها و موجودی کالاها در انبارها ثبت می‌شود.'}
          </p>
          <div className="flex gap-2.5">
            <Button
              variant="outline"
              onClick={() => setConfirmDiscard(true)}
              disabled={!form.touched}
              className="gap-2 hover:cursor-pointer"
            >
              <Undo2 />
              بازگرداندن تغییرات
            </Button>
            <Button
              onClick={save}
              disabled={correcting && !form.touched}
              className="gap-2 bg-brand-800 font-bold text-white hover:cursor-pointer hover:bg-brand-900"
            >
              <Save />
              {correcting ? 'ذخیره اصلاحات' : 'ثبت افتتاحیه'}
            </Button>
          </div>
        </div>
      )}

      {dialogs}
      <Alert
        open={confirmDiscard}
        set={setConfirmDiscard}
        title="بازگرداندن تغییرات"
        description={
          correcting
            ? 'تغییرات ذخیره‌نشده کنار گذاشته می‌شود و افتتاحیه ثبت‌شده نمایش داده می‌شود. ادامه می‌دهید؟'
            : 'هرچه وارد کرده‌اید پاک می‌شود. ادامه می‌دهید؟'
        }
        variant="warning"
        cancelText="ادامه ویرایش"
        confirmText="بازگرداندن"
        onConfirm={form.discard}
      />
    </div>
  );
}
