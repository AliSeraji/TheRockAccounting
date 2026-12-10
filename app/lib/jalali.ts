import {
  differenceInCalendarDays,
  endOfMonth,
  endOfWeek,
  getDate,
  getMonth,
  getYear,
  newDate,
  startOfMonth,
  startOfWeek,
  subDays,
} from 'date-fns-jalali';
import { convertToEnDigits, convertToPersianDigits } from './utils';

export type DatePreset = 'today' | 'yesterday' | 'week' | 'month';

// Both ends of a date range, as `jalaliKey`s.
export type DayRangeKeys = { from: number; to: number };

const MONTHS = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
];

// A Jalali date as one comparable number: '1405/8/9' → 14050809. Dates are
// stored unpadded, so the strings themselves don't sort. Null when `date`
// isn't a y/m/d date.
export function jalaliKey(date: string): number | null {
  const parts = convertToEnDigits(date).split('/').map(Number);
  if (parts.length !== 3 || !parts.every((n) => Number.isInteger(n))) {
    return null;
  }
  const [year, month, day] = parts;
  return year * 10000 + month * 100 + day;
}

const keyOf = (date: Date): number =>
  getYear(date) * 10000 + (getMonth(date) + 1) * 100 + getDate(date);

// `now` as a stored Jalali date, unpadded: '1405/8/9'.
export const todayJalali = (now: Date = new Date()): string =>
  `${getYear(now)}/${getMonth(now) + 1}/${getDate(now)}`;

// The Jalali month `now` falls in: its name («آبان») and all its days,
// including those still to come.
export function monthOf(now: Date = new Date()): {
  name: string;
  range: DayRangeKeys;
} {
  const start = getYear(now) * 10000 + (getMonth(now) + 1) * 100;
  return {
    name: MONTHS[getMonth(now)],
    range: { from: start + 1, to: start + 31 },
  };
}

// The days a preset covers, counted back from `now`. A week starts on
// Saturday, a month on its 1st. With `whole`, a week or month runs to its
// end, for dates that can lie ahead, such as cheques' due dates.
export function presetRange(
  preset: DatePreset,
  now: Date = new Date(),
  whole = false
): DayRangeKeys {
  const today = keyOf(now);
  switch (preset) {
    case 'today':
      return { from: today, to: today };
    case 'yesterday': {
      const yesterday = keyOf(subDays(now, 1));
      return { from: yesterday, to: yesterday };
    }
    case 'week':
      return {
        from: keyOf(startOfWeek(now, { weekStartsOn: 6 })),
        to: whole ? keyOf(endOfWeek(now, { weekStartsOn: 6 })) : today,
      };
    case 'month':
      return {
        from: keyOf(startOfMonth(now)),
        to: whole ? keyOf(endOfMonth(now)) : today,
      };
  }
}

const split = (key: number) => ({
  year: Math.floor(key / 10000),
  month: Math.floor(key / 100) % 100,
  day: key % 100,
});

// A stored Jalali date as the calendar's day value; null when it isn't one.
export function jalaliDay(
  date: string
): { year: number; month: number; day: number } | null {
  const key = jalaliKey(date);
  return key === null ? null : split(key);
}

// Calendar days from `now` to the stored Jalali `date`: 0 on the day, less
// than 0 once it has passed; null when `date` isn't a y/m/d date.
export function daysUntil(date: string, now: Date = new Date()): number | null {
  const day = jalaliDay(date);
  if (!day) return null;
  return differenceInCalendarDays(
    newDate(day.year, day.month - 1, day.day),
    now
  );
}

// with the year only when asked for.
export function dayLabel(key: number, withYear = false): string {
  const { year, month, day } = split(key);
  const text = `${day} ${MONTHS[month - 1]}${withYear ? ` ${year}` : ''}`;
  return convertToPersianDigits(text);
}

// or with years when they differ.
export function rangeLabel({ from, to }: DayRangeKeys): string {
  const start = split(from);
  const end = split(to);
  if (start.year !== end.year) {
    return `${dayLabel(from, true)} تا ${dayLabel(to, true)}`;
  }
  if (start.month !== end.month) {
    return `${dayLabel(from)} تا ${dayLabel(to)}`;
  }
  return `${convertToPersianDigits(start.day)} تا ${dayLabel(to)}`;
}
