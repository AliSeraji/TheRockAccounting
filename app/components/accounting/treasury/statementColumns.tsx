import type { ReactNode } from 'react';
import { Badge } from '~/components/ui/badge';
import { cn, convertToPersianDigits } from '~/lib/utils';
import { EMPTY } from '../../data-table/constants';
import type { DataTableColumn } from '../../data-table/types';
import { formatRials } from '../shared/format';
import type { StatementRow } from './useStatementRows';

const MONEY_CLASS = { in: 'text-money-in', out: 'text-money-out' };

// An amount into (+) or out of (−) the account. `side` picks which of the
// two the cell shows; without it the cell shows either, with its sign.
function Amount({
  amount,
  side,
}: {
  amount: number;
  side?: 'in' | 'out';
}): ReactNode {
  const direction = amount > 0 ? 'in' : 'out';
  if (amount === 0 || (side && side !== direction)) return EMPTY;
  return (
    <span dir="ltr" className={cn('font-bold', MONEY_CLASS[direction])}>
      {!side && (amount > 0 ? '+ ' : '− ')}
      {formatRials(Math.abs(amount))}
    </span>
  );
}

const balanceColumn: DataTableColumn<StatementRow> = {
  key: 'balance',
  label: 'مانده (ریال)',
  width: 'w-[14%]',
  mobile: 'highlight',
  render: (row) => (
    <span
      dir="ltr"
      className={cn(
        'font-bold text-slate-800',
        row.balance < 0 && 'text-red-700'
      )}
    >
      {formatRials(row.balance)}
    </span>
  ),
};

const dateColumn: DataTableColumn<StatementRow> = {
  key: 'date',
  label: 'تاریخ',
  width: 'w-[11%]',
  className: 'whitespace-nowrap',
  mobile: 'meta',
  render: (row) => (row.date ? convertToPersianDigits(row.date) : EMPTY),
};

const documentColumn: DataTableColumn<StatementRow> = {
  key: 'document',
  label: 'سند',
  width: 'w-[13%]',
  mobile: 'badge',
  render: (row) =>
    row.document ? (
      <Badge className="rounded-full border-0 bg-slate-100 font-medium whitespace-nowrap text-slate-800">
        {row.document}
      </Badge>
    ) : (
      EMPTY
    ),
};

const descriptionText = (row: StatementRow) =>
  row.description ? convertToPersianDigits(row.description) : EMPTY;

// Desktop: a column each for money in and out, as on a bank statement. The
// description carries the document's note underneath.
export const STATEMENT_COLUMNS: DataTableColumn<StatementRow>[] = [
  dateColumn,
  documentColumn,
  {
    key: 'description',
    label: 'شرح',
    width: 'w-[29%]',
    className: 'justify-start text-start font-medium text-slate-800',
    render: (row) => (
      <div className="flex flex-col gap-0.5">
        <span>{descriptionText(row)}</span>
        {row.note && (
          <span className="text-xs font-normal text-slate-500">
            {convertToPersianDigits(row.note)}
          </span>
        )}
      </div>
    ),
  },
  {
    key: 'in',
    label: 'واریز (ریال)',
    width: 'w-[14%]',
    render: (row) => <Amount amount={row.amount} side="in" />,
  },
  {
    key: 'out',
    label: 'برداشت (ریال)',
    width: 'w-[14%]',
    render: (row) => <Amount amount={row.amount} side="out" />,
  },
  balanceColumn,
];

// Phones: one signed amount, coloured by its direction, beside the balance.
export const STATEMENT_CARD_COLUMNS: DataTableColumn<StatementRow>[] = [
  {
    key: 'description',
    label: 'شرح',
    width: '',
    mobile: 'title',
    render: descriptionText,
  },
  documentColumn,
  dateColumn,
  {
    key: 'amount',
    label: 'مبلغ (ریال)',
    width: '',
    render: (row) => <Amount amount={row.amount} />,
  },
  balanceColumn,
];
