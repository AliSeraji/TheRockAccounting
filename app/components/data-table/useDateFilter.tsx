import { useToday } from '~/hooks/useToday';
import {
  jalaliKey,
  presetRange,
  rangeLabel,
  type DayRangeKeys,
} from '~/lib/jalali';
import type { InvoiceDateFilter } from '~/store/invoices/types';
import { DATE_OPTIONS, DateFilterPopover, DateRangePanel } from './DateFilter';
import type { ListFilter } from './types';

// The date part of a list's filters: a preset counted back from today, or
// the range dateFrom..dateTo (Jalali 'y/m/d', '' until picked).
export interface DateFilterValue {
  date: InvoiceDateFilter;
  dateFrom: string;
  dateTo: string;
}

// The dates the filter lets through, as `jalaliKey`s; null lets every date
// through. A custom range counts once both ends are picked.
const dateRange = (
  { date, dateFrom, dateTo }: DateFilterValue,
  today: Date,
  wholePeriods: boolean
): DayRangeKeys | null => {
  if (date === 'all') return null;
  if (date !== 'range') return presetRange(date, today, wholePeriods);
  const from = jalaliKey(dateFrom);
  const to = jalaliKey(dateTo);
  if (from === null || to === null) return null;
  return { from: Math.min(from, to), to: Math.max(from, to) };
};

// Whether a Jalali date falls in `range`. A null range lets every date in.
export const inDateRange = (
  date: string,
  range: DayRangeKeys | null
): boolean => {
  if (!range) return true;
  const key = jalaliKey(date);
  return key !== null && key >= range.from && key <= range.to;
};

// The date filter the lists share. Returns today, the range the filter lets
// through, and the filter to hand to `ListHeader`. `label` names the date
// it filters on; `wholePeriods` runs «این هفته» and «این ماه» to their end,
// for dates that can lie ahead.
export function useDateFilter(
  value: DateFilterValue,
  onChange: (change: Partial<DateFilterValue>) => void,
  {
    label = 'تاریخ',
    wholePeriods = false,
  }: { label?: string; wholePeriods?: boolean } = {}
): { today: Date; range: DayRangeKeys | null; filter: ListFilter } {
  const today = useToday();
  const range = dateRange(value, today, wholePeriods);
  const rangeText =
    value.date === 'range' && range ? rangeLabel(range) : undefined;
  const applyRange = (dateFrom: string, dateTo: string) =>
    onChange({ date: 'range', dateFrom, dateTo });

  const filter: ListFilter = {
    key: 'date',
    label,
    value: value.date,
    options: DATE_OPTIONS,
    onChange: (date) => onChange({ date: date as InvoiceDateFilter }),
    valueLabel: rangeText,
    desktop: (
      <DateFilterPopover
        value={value.date}
        rangeText={rangeText}
        from={value.dateFrom}
        to={value.dateTo}
        today={today}
        label={label}
        wholePeriods={wholePeriods}
        onPick={(date) => onChange({ date })}
        onApplyRange={applyRange}
      />
    ),
    panel: (
      <DateRangePanel
        from={value.dateFrom}
        to={value.dateTo}
        onApply={applyRange}
      />
    ),
    panelValue: 'range',
  };
  return { today, range, filter };
}
