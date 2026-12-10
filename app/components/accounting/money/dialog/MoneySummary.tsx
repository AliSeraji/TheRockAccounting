import type { ReactNode } from 'react';
import TotalBar from '~/components/floating-table/TotalBar';
import { useIsMobile } from '~/hooks/use-mobile';
import { formatRials } from '../../shared/format';
import { FORM_TEXT } from './texts';
import type { MoneyForm } from './useMoneyForm';

// The dark summary under the form: what is allocated, what stays on account
// (or, for a payment, paid in advance) and, for a payment, what the company
// still owes the person afterwards; its bounced or returned cheques, if
// any; then the total. The invoice tables'
// TotalBar on desktop, a compact box on phones, which leaves out the
// advance on a payment as the phone mockup does.
export default function MoneySummary({ form }: { form: MoneyForm }): ReactNode {
  const isMobile = useIsMobile();
  const { direction } = form.draft;
  const text = FORM_TEXT[direction];
  const isPayment = direction === 'payment';
  // A payment adds to the person's balance; − means the company owes.
  const owedAfter = Math.max(0, -(form.balance + form.total));

  const stats = [
    { label: 'تخصیص‌یافته', value: formatRials(form.allocated), phone: true },
    {
      label: text.unallocated,
      value: formatRials(form.unallocated),
      phone: !isPayment,
    },
    ...(isPayment
      ? [
          {
            label: isMobile ? 'بدهی بعد از ثبت' : 'بدهی ما بعد از ثبت',
            value: formatRials(owedAfter),
            phone: true,
          },
        ]
      : []),
    // Part of the total that bounced or went back no longer pays anything.
    ...(form.lost > 0
      ? [{ label: 'چک برگشتی', value: formatRials(form.lost), phone: true }]
      : []),
  ];

  if (!isMobile) {
    return (
      <TotalBar
        title={text.total}
        stats={[
          ...stats,
          {
            label: text.total,
            value: formatRials(form.total),
            highlight: true,
          },
        ]}
      />
    );
  }

  return (
    <div className="flex flex-col gap-1.5 rounded-xl bg-slate-800 px-3.5 py-2.5">
      <dl className="m-0 flex justify-between gap-3 text-xs text-brand-300">
        {stats
          .filter((stat) => stat.phone)
          .map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-1.5">
              <dt>{stat.label}</dt>
              <dd className="m-0 font-medium text-white">{stat.value}</dd>
            </div>
          ))}
      </dl>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[13px] font-bold text-brand-300">
          {text.total}
        </span>
        <span className="text-lg font-extrabold text-white">
          {formatRials(form.total)}{' '}
          <span className="text-[11px] font-normal text-brand-300">ریال</span>
        </span>
      </div>
    </div>
  );
}
