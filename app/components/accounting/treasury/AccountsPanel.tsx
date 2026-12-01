import { useId, type ReactNode } from 'react';
import { ArrowRightLeft, Plus } from 'lucide-react';
import { Button } from '~/components/ui/button';
import { cn } from '~/lib/utils';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import AccountCard from './AccountCard';

const BUTTON = 'h-11 gap-2 rounded-xl hover:cursor-pointer';

// حساب‌های پول: a card per cash box and bank account, active ones first,
// with the transfer and new-account buttons. From md up the buttons sit
// beside the heading; on phones they close the two-column grid.
export default function AccountsPanel({
  onAdd,
  onTransfer,
}: {
  onAdd: () => void;
  onTransfer: () => void;
}): ReactNode {
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const selectedId = useAccountingStore((state) => state.statementAccountId);
  const openStatement = useAccountingStore((state) => state.openStatement);
  const headingId = useId();
  // A deactivated account stays on the page, so its history can be read.
  const ordered = [
    ...accounts.filter((account) => account.isActive),
    ...accounts.filter((account) => !account.isActive),
  ];
  // A transfer needs two accounts to move money between.
  const canTransfer = accounts.filter((account) => account.isActive).length > 1;

  const buttons = (className?: string) => (
    <>
      <Button
        variant="outline"
        onClick={onTransfer}
        disabled={!canTransfer}
        title={canTransfer ? undefined : 'برای انتقال، دست‌کم دو حساب لازم است'}
        className={cn(BUTTON, 'border-slate-300 bg-white', className)}
      >
        <ArrowRightLeft />
        انتقال
        <span className="hidden md:inline">بین حساب‌ها</span>
      </Button>
      <Button
        onClick={onAdd}
        className={cn(
          BUTTON,
          'bg-brand-800 font-bold text-white hover:bg-brand-900',
          className
        )}
      >
        <Plus />
        حساب جدید
      </Button>
    </>
  );

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3.5">
      <div className="hidden items-center justify-between gap-3 md:flex">
        <h2 id={headingId} className="text-xl font-extrabold text-slate-900">
          حساب‌های پول
        </h2>
        <div className="flex gap-2.5">{buttons()}</div>
      </div>
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] md:gap-3.5">
        {ordered.map((account) => (
          <AccountCard
            key={account.id}
            account={account}
            selected={account.id === selectedId}
            onSelect={() => openStatement(account.id)}
          />
        ))}
        {buttons('min-h-12 md:hidden')}
      </div>
    </section>
  );
}
