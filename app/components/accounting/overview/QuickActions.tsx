import { useState, type ReactNode } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Plus,
  type LucideIcon,
} from 'lucide-react';
import { Alert } from '~/components/warehouse/Alert';
import { Button } from '~/components/ui/button';
import { cn } from '~/lib/utils';
import type { MoneyDirection, PurchaseKind } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';

type Action = {
  label: string;
  // What the button does, for screen readers.
  title: string;
  icon: LucideIcon;
  run: () => void;
  primary?: boolean;
};

// The overview's new-document buttons: a purchase or an expense opens the
// purchases editor, a receipt or payment its form (`onMoney`). An editor
// left open with changes asks before a new document replaces it. Phones get
// four square buttons in a row.
export default function QuickActions({
  onMoney,
}: {
  onMoney: (direction: MoneyDirection) => void;
}): ReactNode {
  const view = useAccountingStore((state) => state.views.purchases);
  const touched = useAccountingStore((state) => state.draftTouched);
  const startDraft = useAccountingStore((state) => state.startDraft);
  const setView = useAccountingStore((state) => state.setView);
  const setActiveTab = useAccountingStore((state) => state.setActiveTab);
  // The document a confirmed discard starts; null while nothing waits.
  const [pending, setPending] = useState<{ kind?: PurchaseKind } | null>(null);

  const startPurchase = (kind?: PurchaseKind) => {
    startDraft(kind);
    setView('purchases', { mode: 'create' });
    setActiveTab('purchases');
  };
  const newPurchase = (kind?: PurchaseKind) => {
    const editing = view.mode === 'create' || view.mode === 'edit';
    if (editing && touched) setPending({ kind });
    else startPurchase(kind);
  };

  const actions: Action[] = [
    {
      label: 'خرید',
      title: 'خرید جدید',
      icon: Plus,
      run: () => newPurchase(),
      primary: true,
    },
    {
      label: 'هزینه',
      title: 'هزینه جدید',
      icon: Plus,
      run: () => newPurchase('expense'),
    },
    {
      label: 'دریافت',
      title: 'دریافت جدید',
      icon: ArrowDownLeft,
      run: () => onMoney('receipt'),
    },
    {
      label: 'پرداخت',
      title: 'پرداخت جدید',
      icon: ArrowUpRight,
      run: () => onMoney('payment'),
    },
  ];

  return (
    <div
      role="group"
      aria-label="سند جدید"
      className="grid grid-cols-4 gap-2 md:flex md:flex-wrap md:gap-2.5"
    >
      {actions.map(({ label, title, icon: Icon, run, primary }) => (
        <Button
          key={label}
          variant={primary ? 'default' : 'outline'}
          onClick={run}
          aria-label={title}
          className={cn(
            'h-auto min-h-17.5 flex-col gap-1.5 rounded-[14px] px-2 text-xs font-bold hover:cursor-pointer md:min-h-11 md:flex-row md:gap-2 md:rounded-xl md:px-4.5 md:text-sm',
            primary
              ? 'bg-brand-800 text-white hover:bg-brand-900'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50 md:font-medium [&_svg]:text-brand-900'
          )}
        >
          <Icon className="size-5 md:size-4" />
          {label}
        </Button>
      ))}

      <Alert
        open={pending !== null}
        set={() => setPending(null)}
        title="سند نیمه‌کاره کنار گذاشته شود؟"
        description="سندی که در تب خرید و هزینه می‌نوشتید ذخیره نشده است. با شروع سند جدید، تغییرات آن از دست می‌رود."
        cancelText="انصراف"
        confirmText="شروع سند جدید"
        onConfirm={() => pending && startPurchase(pending.kind)}
      />
    </div>
  );
}
