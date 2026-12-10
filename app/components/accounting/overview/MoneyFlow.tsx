import { lazy, Suspense, type ReactNode } from 'react';
import { ChartNoAxesColumn } from 'lucide-react';
import ListEmpty from '~/components/data-table/ListEmpty';
import { useIsMobile } from '~/hooks/use-mobile';
import { cn } from '~/lib/utils';
import FormCard from '../shared/FormCard';
import { formatRials } from '../shared/format';
import { FLOW_SERIES } from './flowSeries';
import MonthBars from './MonthBars';
import { useMonthFlows } from './useMonthFlows';

const MonthChart = lazy(() => import('./MonthChart.client'));

const MONTHS = 6;
const CHART_HEIGHT = 'h-55';

// The chart's legend, in the card's title bar.
function Legend(): ReactNode {
  return (
    <span className="flex items-center gap-4 text-xs text-slate-700">
      {(['in', 'out'] as const).map((key) => (
        <span key={key} className="flex items-center gap-1.5">
          <span
            aria-hidden
            className={cn('size-2.5 rounded-[3px]', FLOW_SERIES[key].swatch)}
          />
          {FLOW_SERIES[key].label}
        </span>
      ))}
    </span>
  );
}

// ورود و خروج پول: the money in and out of the last six months as paired
// bars, with the figures in a table for screen readers. Phones show this
// month's two bars only.
export default function MoneyFlow({
  className,
}: {
  className?: string;
}): ReactNode {
  const months = useMonthFlows(MONTHS);
  const isMobile = useIsMobile();
  const current = months[months.length - 1];

  if (isMobile) {
    return (
      <FormCard title={`ورود و خروج — ${current.name}`} className={className}>
        <MonthBars month={current} />
      </FormCard>
    );
  }

  const empty = months.every((month) => month.in === 0 && month.out === 0);
  return (
    <FormCard
      title="ورود و خروج پول — شش ماه اخیر"
      aside={<Legend />}
      className={className}
      bodyClassName="px-4 pt-4 pb-3"
    >
      {empty ? (
        <ListEmpty
          icon={ChartNoAxesColumn}
          title="در شش ماه اخیر پولی وارد یا خارج نشده است"
        />
      ) : (
        <div
          role="img"
          aria-label="نمودار ستونی ورودی و خروجی شش ماه اخیر"
          className={CHART_HEIGHT}
        >
          <Suspense fallback={<div className={CHART_HEIGHT} />}>
            <MonthChart months={months} />
          </Suspense>
        </div>
      )}
      <table className="sr-only">
        <caption>ورود و خروج پول در شش ماه اخیر، به ریال</caption>
        <thead>
          <tr>
            <th scope="col">ماه</th>
            <th scope="col">{FLOW_SERIES.in.label}</th>
            <th scope="col">{FLOW_SERIES.out.label}</th>
          </tr>
        </thead>
        <tbody>
          {months.map((month) => (
            <tr key={month.key}>
              <th scope="row">{month.name}</th>
              <td>{formatRials(month.in)}</td>
              <td>{formatRials(month.out)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </FormCard>
  );
}
