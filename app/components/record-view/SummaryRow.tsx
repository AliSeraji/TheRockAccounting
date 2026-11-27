import type { ReactNode } from 'react';
import { cn } from '~/lib/utils';

// One line of an opened record's money summary: a label and its amount.
// `strong` marks the line that sums the others.
export default function SummaryRow({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}): ReactNode {
  return (
    <div
      className={cn(
        'flex justify-between items-center gap-4 text-sm',
        strong && 'border-t border-slate-200 pt-3 text-base font-bold'
      )}
    >
      <span className={strong ? 'text-slate-800' : 'text-slate-600'}>
        {label}
      </span>
      <span
        className={cn(
          'font-medium',
          strong ? 'text-brand-800' : 'text-slate-800'
        )}
      >
        {value}
      </span>
    </div>
  );
}
