import type { ReactNode } from 'react';
import { formatRials } from '~/components/accounting/shared/format';
import type { OpeningTotals } from '~/store/accounting/helpers/opening';

const signed = (amount: number): string =>
  `${amount < 0 ? '−' : ''}${formatRials(Math.abs(amount))}`;

// The dark totals under the opening form, in the colours of the invoice
// totals bar: each group's sum, then what it all comes to, the company's
// capital on the opening day (what it had and was owed, less what it
// owed).
export default function OpeningSummary({
  totals,
}: {
  totals: OpeningTotals;
}): ReactNode {
  const stats = [
    { label: 'صندوق و بانک', value: totals.money },
    { label: 'طلب از اشخاص', value: totals.receivable },
    { label: 'بدهی به اشخاص', value: totals.payable },
    { label: 'موجودی انبار', value: totals.stock },
    { label: 'چک‌های نزد ما', value: totals.chequesIn },
    { label: 'چک‌های صادره', value: totals.chequesOut },
  ];

  return (
    <div className="flex flex-col gap-3 rounded-xl bg-slate-800 px-5 py-3.5">
      <dl className="m-0 grid grid-cols-2 gap-x-5 gap-y-2.5 md:grid-cols-3 xl:grid-cols-6">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-0.5">
            <dt className="text-xs text-brand-300">{stat.label}</dt>
            <dd className="m-0 text-sm font-medium text-white">
              {formatRials(stat.value)}
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-slate-600 pt-2.5">
        <span className="flex flex-col">
          <span className="text-[13px] font-bold text-brand-300">
            سرمایه اول دوره
          </span>
          <span className="text-[11px] text-slate-400">
            دارایی‌ها و طلب‌ها، منهای بدهی‌ها
          </span>
        </span>
        <span className="text-lg font-extrabold text-white">
          {signed(totals.equity)}{' '}
          <span className="text-[11px] font-normal text-brand-300">ریال</span>
        </span>
      </div>
    </div>
  );
}
