import type { ReactNode } from 'react';
import { Banknote } from 'lucide-react';
import { cn, convertToPersianDigits } from '~/lib/utils';
import { chequeStatus } from '~/store/accounting/helpers/cheques';
import { parseAmount } from '~/store/accounting/helpers/ledger';
import type { Cheque } from '~/store/accounting/types';
import { ChequeStatusBadge } from '../../cheques/common';
import { formatRials } from '../../shared/format';

// What a cheque is called in one line: a received one by who signed it, an
// issued one by its serial.
const chequeName = (cheque: Cheque): string =>
  cheque.direction === 'received'
    ? cheque.drawer || cheque.personName
    : convertToPersianDigits(cheque.serial);

// One cheque in a box, as the payment artboard shows a passed-on cheque:
// «چک ساختمانی نوین · ۱۸۰٬۰۰۰٬۰۰۰ ریال», then its bank, due date, the end of
// its Sayad ID and its status. `trailing` sits at the end, e.g. «تغییر چک».
// Built of spans, so it can sit inside a button.
export default function ChequeSummary({
  cheque,
  trailing,
  className,
}: {
  cheque: Cheque;
  trailing?: ReactNode;
  className?: string;
}): ReactNode {
  const meta = [
    cheque.bank,
    `سررسید ${cheque.dueDate}`,
    `صیادی …${cheque.sayadId.slice(-4)}`,
  ];

  return (
    <span
      className={cn(
        'flex w-full items-center gap-3 rounded-[10px] border border-brand-300 bg-white px-3 py-2.5 text-start',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-brand-100 text-brand-700"
      >
        <Banknote className="size-[18px]" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-sm font-bold text-slate-900">
          چک {chequeName(cheque)} · {formatRials(parseAmount(cheque.amount))}{' '}
          ریال
        </span>
        <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-slate-600">
          {convertToPersianDigits(meta.join(' · '))}
          <ChequeStatusBadge
            status={chequeStatus(cheque)}
            direction={cheque.direction}
            className="px-2 py-0 text-[11px]"
          />
        </span>
      </span>
      {trailing}
    </span>
  );
}
