import type { ReactNode } from 'react';
import { Badge } from '~/components/ui/badge';
import { cn } from '~/lib/utils';
import { MONEY_LABELS } from '~/store/accounting/helpers/money';
import type { MoneyDirection, MoneyMethod } from '~/store/accounting/types';

// How each way of moving money is named.
export const METHOD_LABELS: Record<MoneyMethod, string> = {
  cash: 'نقد',
  transfer: 'واریز',
  cheque: 'چک',
  issuedCheque: 'چک صادره',
  endorsedCheque: 'خرج چک',
};

// The list's direction filter. The first option shows both.
export const DIRECTION_OPTIONS: { value: string; label: string }[] = [
  { value: 'all', label: 'همه' },
  { value: 'receipt', label: MONEY_LABELS.receipt },
  { value: 'payment', label: MONEY_LABELS.payment },
];

// A document's direction as a chip, in the colour of its amount: gold for
// money in, blue for money out. `label` names it otherwise, e.g. a cheque's
// «دریافتی».
export function MoneyDirectionBadge({
  direction,
  label,
  className,
}: {
  direction: MoneyDirection;
  label?: string;
  className?: string;
}): ReactNode {
  return (
    <Badge
      className={cn(
        'rounded-full border-0 font-bold whitespace-nowrap',
        direction === 'receipt'
          ? 'bg-money-in/10 text-money-in'
          : 'bg-money-out/10 text-money-out',
        className
      )}
    >
      {label ?? MONEY_LABELS[direction]}
    </Badge>
  );
}
