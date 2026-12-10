import type { ReactNode } from 'react';
import { daysUntil } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';
import { chequeStatus } from '~/store/accounting/helpers/cheques';
import type { Cheque } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { PARTY_LABELS } from './columns';
import { DueBadge, isAwaiting } from './common';

// What is written on a cheque, two to a row: who it is from or to, the due
// date (with the days left while it waits), the Sayad ID, and the bank and
// serial. An issued cheque also names the chequebook's account.
export default function ChequeFacts({ cheque }: { cheque: Cheque }): ReactNode {
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const received = cheque.direction === 'received';
  const days = isAwaiting(chequeStatus(cheque))
    ? daysUntil(cheque.dueDate)
    : null;

  const facts: { label: string; value: ReactNode }[] = [
    {
      label: PARTY_LABELS[cheque.direction],
      value: received ? cheque.drawer || cheque.personName : cheque.personName,
    },
    {
      label: 'سررسید',
      value: (
        <span className="flex flex-wrap items-center gap-1.5">
          {convertToPersianDigits(cheque.dueDate)}
          {days !== null && <DueBadge days={days} />}
        </span>
      ),
    },
    { label: 'شناسه صیادی', value: cheque.sayadId },
    { label: 'بانک / سریال', value: `${cheque.bank} · ${cheque.serial}` },
    ...(received
      ? []
      : [
          {
            label: 'از دسته‌چک',
            value:
              accounts.find((account) => account.id === cheque.accountId)
                ?.name ?? '',
          },
        ]),
  ];

  return (
    <dl className="m-0 grid grid-cols-2 gap-3">
      {facts.map(({ label, value }) => (
        <div key={label} className="flex min-w-0 flex-col gap-0.5">
          <dt className="text-xs text-slate-600">{label}</dt>
          <dd className="m-0 text-sm font-medium wrap-break-word text-slate-900">
            {typeof value === 'string' ? convertToPersianDigits(value) : value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
