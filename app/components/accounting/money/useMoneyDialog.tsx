import { useState, type ReactNode } from 'react';
import type { MoneyDirection, MoneyDoc } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import MoneyDialog from './MoneyDialog';
import type { MoneyPrefill } from './dialog/useMoneyForm';

// The form on screen: a new receipt or payment, perhaps started from the
// document it settles, or the saved one `id` names. `key` grows with each
// opening, so a form starts fresh.
type OpenForm = {
  direction: MoneyDirection;
  id?: string;
  prefill?: MoneyPrefill;
  key: number;
};

// Opens the receipt and payment form from any page: `openNew` for a new
// document, `openDoc` to edit one entered on the money tab (a linked one
// changes only through its invoice or purchase). Render the returned
// `dialog` once.
export function useMoneyDialog(): {
  openNew: (direction: MoneyDirection, prefill?: MoneyPrefill) => void;
  openDoc: (doc: MoneyDoc) => void;
  dialog: ReactNode;
} {
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const [form, setForm] = useState<OpenForm | null>(null);
  // Kept apart from `form`, so a closing dialog can fade out.
  const [open, setOpen] = useState(false);

  const show = (change: Omit<OpenForm, 'key'>) => {
    setForm((current) => ({ ...change, key: (current?.key ?? 0) + 1 }));
    setOpen(true);
  };

  const dialog = form && (
    <MoneyDialog
      key={form.key}
      open={open}
      direction={form.direction}
      doc={moneyDocs.find((doc) => doc.id === form.id)}
      prefill={form.prefill}
      onClose={() => setOpen(false)}
    />
  );

  return {
    openNew: (direction, prefill) => show({ direction, prefill }),
    openDoc: (doc) => show({ direction: doc.direction, id: doc.id }),
    dialog,
  };
}
