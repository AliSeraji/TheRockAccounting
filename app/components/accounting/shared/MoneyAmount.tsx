import type { ReactNode } from 'react';
import { cn } from '~/lib/utils';
import { EMPTY } from '../../data-table/constants';
import { formatRials } from './format';

const MONEY_CLASS = { in: 'text-money-in', out: 'text-money-out' };

// An amount into (+, gold) or out of (−, blue) the company's money. `side`
// picks which of the two the cell shows, as a bank statement's in and out
// columns do; without it the cell shows either, with its sign.
export default function MoneyAmount({
  amount,
  side,
}: {
  amount: number;
  side?: 'in' | 'out';
}): ReactNode {
  const direction = amount > 0 ? 'in' : 'out';
  if (amount === 0 || (side && side !== direction)) return EMPTY;
  return (
    <span dir="ltr" className={cn('font-bold', MONEY_CLASS[direction])}>
      {!side && (amount > 0 ? '+ ' : '− ')}
      {formatRials(Math.abs(amount))}
    </span>
  );
}
