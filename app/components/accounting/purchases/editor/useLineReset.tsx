import { useState, type ReactNode } from 'react';
import { Alert } from '~/components/warehouse/Alert';
import { hasFilledLines } from '~/store/accounting/helpers/purchaseDraft';
import { useAccountingStore } from '~/store/accounting/useAccounting';

// Runs a change that starts the draft's rows over (another kind or another
// warehouse), asking first when rows are filled in. Render the returned
// `dialog` once.
export function useLineReset(): {
  confirm: (apply: () => void) => void;
  dialog: ReactNode;
} {
  const filled = useAccountingStore((state) => hasFilledLines(state.draft));
  const [pending, setPending] = useState<(() => void) | null>(null);

  const confirm = (apply: () => void) => {
    if (filled) setPending(() => apply);
    else apply();
  };

  const dialog = (
    <Alert
      open={pending !== null}
      set={() => setPending(null)}
      title="ردیف‌ها پاک می‌شوند"
      description="ردیف‌های واردشده به این نوع سند و انبار تعلق دارند و با این تغییر پاک می‌شوند. ادامه می‌دهید؟"
      variant="warning"
      cancelText="انصراف"
      confirmText="ادامه و پاک کردن"
      onConfirm={() => pending?.()}
    />
  );

  return { confirm, dialog };
}
