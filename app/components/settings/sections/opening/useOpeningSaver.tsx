import { useState, type ReactNode } from 'react';
import { toast } from 'sonner';
import { Alert } from '~/components/warehouse/Alert';
import { convertToPersianDigits } from '~/lib/utils';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import type { OpeningForm } from './useOpeningForm';

// Saves the form's opening. It changes balances and warehouse stock, so it
// asks first; what the store refuses is listed in an error dialog. Render
// the returned `dialogs` once.
export function useOpeningSaver(form: OpeningForm): {
  save: () => void;
  dialogs: ReactNode;
} {
  const saveOpening = useAccountingStore((state) => state.saveOpening);
  const [problems, setProblems] = useState<string[]>([]);
  const [confirm, setConfirm] = useState(false);
  const correcting = form.saved !== null;

  const commit = () => {
    const result = saveOpening(form.draft);
    if (!result.ok) {
      setProblems(result.problems);
      return;
    }
    toast.success(correcting ? 'افتتاحیه اصلاح شد.' : 'افتتاحیه ثبت شد.');
  };

  const date = convertToPersianDigits(form.draft.date);
  const description = correcting
    ? `رقم‌های قبلی افتتاحیه برگردانده و رقم‌های تازه با تاریخ ${date} ثبت می‌شود. موجودی انبارها هم بر اساس آن به‌روز می‌شود. ثبت شود؟`
    : `مانده صندوق و بانک‌ها، اشخاص و چک‌ها با تاریخ ${date} ثبت و موجودی کالاها به انبارها اضافه می‌شود. ثبت شود؟`;

  const dialogs = (
    <>
      <Alert
        open={problems.length > 0}
        set={() => setProblems([])}
        title="ثبت افتتاحیه ممکن نیست"
        description={problems.join('؛ ')}
        variant="error"
      />
      <Alert
        open={confirm}
        set={setConfirm}
        title={correcting ? 'اصلاح افتتاحیه' : 'ثبت افتتاحیه'}
        description={description}
        variant="warning"
        cancelText="انصراف"
        confirmText="ثبت"
        onConfirm={commit}
      />
    </>
  );

  return { save: () => setConfirm(true), dialogs };
}
