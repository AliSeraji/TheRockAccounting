import type { ReactNode } from 'react';
import { Badge } from '~/components/ui/badge';
import { cn, convertToPersianDigits } from '~/lib/utils';
import { EMPTY } from '../../data-table/constants';
import type { DataTableColumn } from '../../data-table/types';
import { formatRials } from '../shared/format';
import MoneyAmount from '../shared/MoneyAmount';
import type { RecentDoc } from './recentRows';

// The type chip's colours, as the overview artboard draws them: receipts
// gold, payments blue, cheque moves amber, the rest cream.
function chipClass(row: RecentDoc): string {
  if (row.direction === 'in') return 'bg-money-in/10 text-money-in';
  if (row.direction === 'out') return 'bg-money-out/10 text-money-out';
  if (row.kind === 'cheque') return 'bg-amber-100 text-amber-900';
  return 'bg-slate-100 text-slate-800';
}

function KindBadge({ row }: { row: RecentDoc }): ReactNode {
  return (
    <Badge
      className={cn(
        'rounded-full border-0 font-bold whitespace-nowrap',
        chipClass(row)
      )}
    >
      {row.label}
    </Badge>
  );
}

const kind: DataTableColumn<RecentDoc> = {
  key: 'kind',
  label: 'نوع',
  width: 'w-[10%]',
  mobile: 'badge',
  render: (row) => <KindBadge row={row} />,
};

const number: DataTableColumn<RecentDoc> = {
  key: 'number',
  label: 'شماره',
  width: 'w-[10%]',
  className:
    'text-slate-700 font-vazirmatn text-md whitespace-nowrap items-center',
  mobile: 'code',
  render: (row) => (row.number ? convertToPersianDigits(row.number) : EMPTY),
};

const date: DataTableColumn<RecentDoc> = {
  key: 'date',
  label: 'تاریخ',
  width: 'w-[11%]',
  className: 'whitespace-nowrap',
  mobile: 'meta',
  render: (row) => (row.date ? convertToPersianDigits(row.date) : EMPTY),
};

const party: DataTableColumn<RecentDoc> = {
  key: 'party',
  label: 'طرف حساب',
  width: 'w-[27%]',
  className: 'font-medium text-slate-800',
  mobile: 'title',
  render: (row) => row.party || EMPTY,
};

const account: DataTableColumn<RecentDoc> = {
  key: 'account',
  label: 'صندوق / بانک',
  width: 'w-[17%]',
  mobile: 'meta',
  render: (row) => row.account || EMPTY,
};

// A document that moved money shows its sign and colour; the rest show
// their total plainly.
const amount: DataTableColumn<RecentDoc> = {
  key: 'amount',
  label: 'مبلغ (ریال)',
  width: 'w-[15%]',
  mobile: 'highlight',
  render: (row) =>
    row.signed ? (
      <MoneyAmount amount={row.amount} />
    ) : (
      <span dir="ltr" className="font-bold text-slate-800">
        {formatRials(row.amount)}
      </span>
    ),
};

export const RECENT_COLUMNS: DataTableColumn<RecentDoc>[] = [
  kind,
  number,
  date,
  party,
  account,
  amount,
];
