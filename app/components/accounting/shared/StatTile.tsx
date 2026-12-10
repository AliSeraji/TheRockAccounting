import type { ReactNode } from 'react';
import { Card } from '~/components/ui/card';
import { cn } from '~/lib/utils';
import { formatRials } from './format';

const TONE_CLASS = { in: 'text-money-in', out: 'text-money-out' };

// One figure on a tab's summary row: what it is, the amount in rials and,
// from md up, a line under it and the tile's `glyph` («ص» for the cash
// box). `tone` colours money in gold and money out blue.
export default function StatTile({
  label,
  amount,
  tone,
  hint,
  glyph,
  className,
}: {
  label: string;
  amount: number;
  tone?: 'in' | 'out';
  hint?: string;
  glyph?: string;
  className?: string;
}): ReactNode {
  return (
    <Card
      className={cn(
        'flex flex-col gap-1 rounded-2xl border-slate-200 bg-white p-3 shadow-none md:gap-1.5 md:px-4.5 md:py-3.5',
        className
      )}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="text-xs text-slate-600 md:text-[13px]">{label}</span>
        {glyph && (
          <span
            aria-hidden
            className="hidden size-8 shrink-0 place-items-center rounded-lg bg-brand-100 text-[13px] font-extrabold text-brand-900 md:grid"
          >
            {glyph}
          </span>
        )}
      </span>
      <span className="flex items-baseline gap-1">
        <span
          dir="ltr"
          className={cn(
            'text-[15px] font-bold text-slate-900 md:text-xl',
            tone && TONE_CLASS[tone]
          )}
        >
          {formatRials(amount)}
        </span>
        <span className="hidden text-xs text-slate-600 md:inline">ریال</span>
      </span>
      {hint && (
        <span className="hidden text-xs text-slate-600 md:block">{hint}</span>
      )}
    </Card>
  );
}
