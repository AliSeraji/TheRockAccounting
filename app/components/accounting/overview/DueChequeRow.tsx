import type { ReactNode } from 'react';
import { cn, convertToPersianDigits } from '~/lib/utils';
import { parseAmount } from '~/store/accounting/helpers/ledger';
import type { Cheque } from '~/store/accounting/types';
import { CHEQUE_DIRECTION_OPTIONS, DueBadge } from '../cheques/common';
import { MoneyDirectionBadge } from '../money/common';
import { formatRials } from '../shared/format';

// A cheque's direction as the money chip shows it: «دریافتی» in gold,
// «پرداختی» in blue.
function DirectionChip({ cheque }: { cheque: Cheque }): ReactNode {
  const label = CHEQUE_DIRECTION_OPTIONS.find(
    (option) => option.value === cheque.direction
  )?.label;
  return (
    <MoneyDirectionBadge
      direction={cheque.direction === 'received' ? 'receipt' : 'payment'}
      label={label}
      className="min-w-13 justify-center"
    />
  );
}

// One cheque due soon: its direction, who it is from or to, its bank and
// due date, its amount and the days left. `compact` is the phone's card:
// the person and the days first, then the direction, bank and amount.
export default function DueChequeRow({
  cheque,
  party,
  days,
  compact,
  onOpen,
}: {
  cheque: Cheque;
  party: string;
  days: number;
  compact: boolean;
  onOpen: () => void;
}): ReactNode {
  const amount = (
    <span
      dir="ltr"
      className="text-sm font-bold whitespace-nowrap text-slate-900"
    >
      {formatRials(parseAmount(cheque.amount))}
    </span>
  );
  const bank = convertToPersianDigits(cheque.bank);

  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        'flex w-full rounded-xl border border-slate-200 bg-white text-start transition-colors hover:cursor-pointer hover:border-brand-300 focus-visible:outline-2 focus-visible:outline-brand-600',
        compact
          ? 'flex-col gap-2 p-3'
          : 'min-h-12 items-center gap-3 px-3.5 py-2'
      )}
    >
      {compact ? (
        <>
          <span className="flex items-center justify-between gap-2">
            <span className="truncate text-sm font-bold text-slate-800">
              {convertToPersianDigits(party)}
            </span>
            <DueBadge days={days} long className="min-w-18.5 justify-center" />
          </span>
          <span className="flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-2 text-xs text-slate-600">
              <DirectionChip cheque={cheque} />
              <span className="truncate">{bank}</span>
            </span>
            {amount}
          </span>
        </>
      ) : (
        <>
          <DirectionChip cheque={cheque} />
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="truncate text-sm font-medium text-slate-800">
              {convertToPersianDigits(party)}
            </span>
            <span className="truncate text-xs text-slate-600">
              {bank} · سررسید {convertToPersianDigits(cheque.dueDate)}
            </span>
          </span>
          {amount}
          <DueBadge days={days} long className="min-w-18.5 justify-center" />
        </>
      )}
    </button>
  );
}
