import type { ReactNode } from 'react';
import { cn } from '~/lib/utils';
import type { MoneyDirection } from '~/store/accounting/types';
import { formatRials } from '../../shared/format';

// Where the picked person stands before this document: what they owe the
// company, or it owes them. A cream box on phones, a line under the field
// from md up.
export default function PersonBalance({
  direction,
  balance,
}: {
  direction: MoneyDirection;
  // + the person owes the company, − the company owes them.
  balance: number;
}): ReactNode {
  const theyOwe = balance > 0;
  const label =
    balance === 0
      ? 'حساب این شخص تسویه است'
      : direction === 'receipt'
        ? theyOwe
          ? 'بدهی فعلی'
          : 'طلب این شخص از ما'
        : theyOwe
          ? 'بدهی این شخص به ما'
          : 'بدهی ما به این شخص';
  // What the form is about: a customer's debt on a receipt, the company's
  // on a payment.
  const due = direction === 'receipt' ? theyOwe : balance < 0;

  return (
    <p
      className={cn(
        'flex items-baseline justify-between gap-2 rounded-xl border border-brand-200 bg-brand-100 px-3 py-2.5 text-[13px] text-brand-950 md:justify-start md:gap-1 md:border-0 md:bg-transparent md:px-1 md:py-0 md:text-xs md:font-medium',
        due && direction === 'receipt' && 'md:text-red-700',
        !due && 'md:text-slate-600'
      )}
    >
      <span>
        {label}
        {balance !== 0 && <span className="hidden md:inline">:</span>}
      </span>
      {balance !== 0 && (
        <b className="font-bold md:font-medium">
          {formatRials(Math.abs(balance))} ریال
        </b>
      )}
    </p>
  );
}
