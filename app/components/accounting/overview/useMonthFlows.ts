import { subMonths } from 'date-fns-jalali';
import { monthOf } from '~/lib/jalali';
import { moneyInOut } from '~/store/accounting/helpers/balances';
import { useAccountingStore } from '~/store/accounting/useAccounting';

// One Jalali month's money in and out, in rials.
export type MonthFlow = {
  // The month's first day as a `jalaliKey`, unique across years.
  key: number;
  name: string;
  in: number;
  out: number;
};

// The money that came in and went out in each of the last `count` Jalali
// months, oldest first; the last is this month, so far.
export function useMonthFlows(count: number): MonthFlow[] {
  const entries = useAccountingStore((state) => state.entries);
  const now = new Date();
  return Array.from({ length: count }, (_, index) => {
    const month = monthOf(subMonths(now, count - 1 - index));
    const flows = moneyInOut(entries, month.range);
    return {
      key: month.range.from,
      name: month.name,
      in: flows.in,
      out: flows.out,
    };
  });
}
