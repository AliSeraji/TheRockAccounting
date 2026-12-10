import { convertToPersianDigits } from '~/lib/utils';
import { parseAmount } from '~/store/accounting/helpers/ledger';
import type { ChequeDirection } from '~/store/accounting/types';
import { EMPTY } from '../../data-table/constants';
import type { DataTableColumn } from '../../data-table/types';
import { formatRials } from '../shared/format';
import { ChequeStatusBadge, DueBadge } from './common';
import type { ChequeRow } from './useChequeRows';

// Who a received cheque is from, or who an issued one is to.
export const PARTY_LABELS: Record<ChequeDirection, string> = {
  received: 'صادرکننده',
  issued: 'در وجه',
};

// The end of a cheque's Sayad ID, as the list shows it: «…۳۴۵۶».
const sayadEnd = (row: ChequeRow): string =>
  `…${convertToPersianDigits(row.cheque.sayadId.slice(-4))}`;

const partyName = (row: ChequeRow): string =>
  convertToPersianDigits(row.party) || EMPTY;

// Desktop: the name, with the end of the Sayad ID under it.
const party = (direction: ChequeDirection): DataTableColumn<ChequeRow> => ({
  key: 'party',
  label: PARTY_LABELS[direction],
  width: 'w-[28%]',
  render: (row) => (
    <span className="flex min-w-0 flex-col items-center gap-0.5">
      <span className="font-medium text-slate-800">{partyName(row)}</span>
      <span className="text-xs text-slate-500">صیادی {sayadEnd(row)}</span>
    </span>
  ),
});

// Phones: the name heads the card.
const partyTitle = (
  direction: ChequeDirection
): DataTableColumn<ChequeRow> => ({
  key: 'party',
  label: PARTY_LABELS[direction],
  width: '',
  mobile: 'title',
  render: partyName,
});

const sayad: DataTableColumn<ChequeRow> = {
  key: 'sayad',
  label: 'صیادی',
  width: '',
  mobile: 'meta',
  render: sayadEnd,
};

const bank: DataTableColumn<ChequeRow> = {
  key: 'bank',
  label: 'بانک',
  width: 'w-[11%]',
  mobile: 'meta',
  render: (row) => row.cheque.bank || EMPTY,
};

const dueDate: DataTableColumn<ChequeRow> = {
  key: 'dueDate',
  label: 'سررسید',
  width: 'w-[12%]',
  className: 'whitespace-nowrap',
  render: (row) => convertToPersianDigits(row.cheque.dueDate) || EMPTY,
};

const amount: DataTableColumn<ChequeRow> = {
  key: 'amount',
  label: 'مبلغ (ریال)',
  width: 'w-[17%]',
  className: 'font-bold text-slate-800',
  mobile: 'highlight',
  render: (row) => formatRials(parseAmount(row.cheque.amount)),
};

const status: DataTableColumn<ChequeRow> = {
  key: 'status',
  label: 'وضعیت',
  width: 'w-[14%]',
  mobile: 'badge',
  render: (row) => (
    <ChequeStatusBadge status={row.status} direction={row.cheque.direction} />
  ),
};

const until: DataTableColumn<ChequeRow> = {
  key: 'until',
  label: 'تا سررسید',
  width: 'w-[13%]',
  render: (row) =>
    row.daysLeft === null ? EMPTY : <DueBadge days={row.daysLeft} />,
};

// The artboard's columns for one direction: on desktop the name, bank, due
// date, amount, status and days left; on phones the status and name head
// the card, the bank and Sayad ID under them, then the figures.
export const chequeColumns = (
  direction: ChequeDirection,
  phone: boolean
): DataTableColumn<ChequeRow>[] =>
  phone
    ? [status, partyTitle(direction), bank, sayad, amount, dueDate, until]
    : [party(direction), bank, dueDate, amount, status, until];
