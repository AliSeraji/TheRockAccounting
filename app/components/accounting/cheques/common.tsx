import type { ReactNode } from 'react';
import { Badge } from '~/components/ui/badge';
import { cn, convertToPersianDigits } from '~/lib/utils';
import type { ChequeDirection, ChequeStatus } from '~/store/accounting/types';

// The list's switch: one direction at a time, received first.
export const CHEQUE_DIRECTION_OPTIONS: { value: string; label: string }[] = [
  { value: 'received', label: 'دریافتی' },
  { value: 'issued', label: 'پرداختی' },
];

// Where each direction's cheques can stand, in the order of their life.
export const DIRECTION_STATUSES: Record<ChequeDirection, ChequeStatus[]> = {
  received: ['inHand', 'deposited', 'cleared', 'bounced', 'spent', 'returned'],
  issued: ['issued', 'cleared', 'bounced', 'returned'],
};

// The status filter's options for one direction. The first shows all.
export const statusOptions = (
  direction: ChequeDirection
): { value: string; label: string }[] => [
  { value: 'all', label: 'همه وضعیت‌ها' },
  ...DIRECTION_STATUSES[direction].map((status) => ({
    value: status,
    label: chequeStatusLabel(status, direction),
  })),
];

// Whether a cheque still waits on its due date: in our hands, at the bank,
// or issued and not yet cleared.
export const isAwaiting = (status: ChequeStatus): boolean =>
  status === 'inHand' || status === 'deposited' || status === 'issued';

// From this many days before the due date, the chip turns red.
const DUE_SOON_DAYS = 3;

// The days to a due date as the «تا سررسید» chip reads them: «امروز»,
// «فردا», «۶ روز», or «۲ روز گذشته» once it has passed. `long` says
// «۶ روز مانده», for a chip without the column's heading.
export function dueText(days: number, long = false): string {
  if (days === 0) return 'امروز';
  if (days === 1) return 'فردا';
  if (days < 0) return `${convertToPersianDigits(-days)} روز گذشته`;
  return `${convertToPersianDigits(days)} روز${long ? ' مانده' : ''}`;
}

// The «تا سررسید» chip: red when the due date is near or has passed.
export function DueBadge({
  days,
  long,
  className,
}: {
  days: number;
  long?: boolean;
  className?: string;
}): ReactNode {
  return (
    <Badge
      className={cn(
        'rounded-full border-0 font-bold whitespace-nowrap',
        days <= DUE_SOON_DAYS
          ? 'bg-red-50 text-red-800'
          : 'bg-slate-100 text-slate-700',
        className
      )}
    >
      {dueText(days, long)}
    </Badge>
  );
}

const STATUS_LABELS: Record<ChequeStatus, string> = {
  inHand: 'نزد ما',
  deposited: 'نزد بانک',
  cleared: 'وصول شد',
  bounced: 'برگشتی',
  spent: 'خرج شد',
  returned: 'عودت شد',
  issued: 'صادر شده',
};

// How a status is named: an issued cheque that cleared «پاس شد».
export const chequeStatusLabel = (
  status: ChequeStatus,
  direction: ChequeDirection
): string =>
  status === 'cleared' && direction === 'issued'
    ? 'پاس شد'
    : STATUS_LABELS[status];

// The chip colours of the cheques artboard.
const STATUS_CLASS: Record<ChequeStatus, string> = {
  inHand: 'bg-brand-100 text-money-in',
  deposited: 'bg-money-out/10 text-money-out',
  issued: 'bg-money-out/10 text-money-out',
  cleared: 'bg-green-100 text-green-800',
  bounced: 'bg-red-50 text-red-800',
  spent: 'bg-violet-50 text-violet-800',
  returned: 'bg-slate-100 text-slate-700',
};

// A cheque's status as a coloured chip.
export function ChequeStatusBadge({
  status,
  direction,
  className,
}: {
  status: ChequeStatus;
  direction: ChequeDirection;
  className?: string;
}): ReactNode {
  return (
    <Badge
      className={cn(
        'rounded-full border-0 font-bold whitespace-nowrap',
        STATUS_CLASS[status],
        className
      )}
    >
      {chequeStatusLabel(status, direction)}
    </Badge>
  );
}
