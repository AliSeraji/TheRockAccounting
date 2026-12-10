import type { ReactNode } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '~/components/ui/chart';
import { formatRials } from '../shared/format';
import { FLOW_SERIES } from './flowSeries';
import type { MonthFlow } from './useMonthFlows';

const CONFIG = {
  in: { label: FLOW_SERIES.in.label, color: 'var(--color-chart-in)' },
  out: { label: FLOW_SERIES.out.label, color: 'var(--color-chart-out)' },
} satisfies ChartConfig;

// A month's name under its pair of bars; this month's in bold.
function MonthTick({
  x,
  y,
  payload,
  current,
}: {
  x?: number;
  y?: number;
  payload?: { value: string; index: number };
  current: number;
}): ReactNode {
  const isCurrent = payload?.index === current;
  return (
    <text
      x={x}
      y={y}
      dy={14}
      textAnchor="middle"
      fontSize={12}
      fontWeight={isCurrent ? 700 : 400}
      fill={isCurrent ? 'var(--color-slate-900)' : 'var(--color-slate-600)'}
    >
      {payload?.value}
    </text>
  );
}

// One series in the tooltip: its swatch, its name and the month's amount.
function TooltipLine(value: unknown, name: unknown): ReactNode {
  const series = FLOW_SERIES[name as keyof typeof FLOW_SERIES];
  return (
    <span className="flex w-full items-center gap-2">
      <span
        aria-hidden
        className={`size-2.5 shrink-0 rounded-[2px] ${series.swatch}`}
      />
      <span className="text-slate-600">{series.label}</span>
      <span dir="ltr" className="ms-auto font-bold text-slate-900">
        {formatRials(Number(value))}
      </span>
    </span>
  );
}

// The six months' bars, oldest on the right as the page reads. Each month
// has its money in (gold) right of its money out (blue). Client-only:
// recharts measures the page.
export default function MonthChart({
  months,
}: {
  months: MonthFlow[];
}): ReactNode {
  return (
    <ChartContainer config={CONFIG} className="aspect-auto h-55 w-full">
      <BarChart
        data={months}
        barSize={18}
        barGap={4}
        accessibilityLayer={false}
        margin={{ top: 8, right: 4, bottom: 0, left: 4 }}
      >
        <CartesianGrid vertical={false} stroke="var(--color-slate-200)" />
        <YAxis hide tickCount={5} />
        <XAxis
          dataKey="name"
          reversed
          interval={0}
          tickLine={false}
          axisLine={{ stroke: 'var(--color-slate-300)' }}
          tick={<MonthTick current={months.length - 1} />}
        />
        <ChartTooltip
          cursor={{ fill: 'var(--color-slate-100)' }}
          content={({ active, payload, label }) => (
            // The bars come out first; the tooltip reads money in first.
            <ChartTooltipContent
              active={active}
              label={label}
              payload={payload && [...payload].reverse()}
              formatter={TooltipLine}
            />
          )}
        />
        {/* Drawn left to right, so out comes first to sit on the left. */}
        <Bar dataKey="out" fill="var(--color-out)" radius={[4, 4, 0, 0]} />
        <Bar dataKey="in" fill="var(--color-in)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ChartContainer>
  );
}
