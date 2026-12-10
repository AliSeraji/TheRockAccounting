import type { ReactNode } from 'react';
import { cn } from '~/lib/utils';
import { formatRials } from '../shared/format';
import { FLOW_SERIES } from './flowSeries';
import type { MonthFlow } from './useMonthFlows';

// The phone's chart: this month's money in and out as two bars, each as
// long as its share of the larger, with its amount.
export default function MonthBars({ month }: { month: MonthFlow }): ReactNode {
  const largest = Math.max(month.in, month.out);

  return (
    <div className="flex flex-col gap-3.5">
      {(['in', 'out'] as const).map((key) => {
        const series = FLOW_SERIES[key];
        const share = largest > 0 ? (month[key] / largest) * 100 : 0;
        return (
          <div key={key} className="flex flex-col gap-1.5">
            <span className="flex items-baseline justify-between gap-2 text-xs">
              <span className="text-slate-600">{series.label}</span>
              <span dir="ltr" className={cn('text-sm font-bold', series.text)}>
                {formatRials(month[key])}
              </span>
            </span>
            <span aria-hidden className="h-2.5 rounded-full bg-slate-100">
              <span
                className={cn('block h-full rounded-full', series.swatch)}
                style={{ width: `${share}%` }}
              />
            </span>
          </div>
        );
      })}
    </div>
  );
}
