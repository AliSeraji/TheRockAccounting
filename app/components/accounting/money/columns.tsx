import { convertToPersianDigits } from '~/lib/utils';
import { EMPTY } from '../../data-table/constants';
import type { DataTableColumn } from '../../data-table/types';
import MoneyAmount from '../shared/MoneyAmount';
import { MoneyDirectionBadge } from './common';
import type { MoneyRow } from './useMoneyRows';

const number: DataTableColumn<MoneyRow> = {
  key: 'number',
  label: 'شماره',
  width: 'w-[8%]',
  className:
    'text-slate-700 font-vazirmatn text-md whitespace-nowrap items-center',
  mobile: 'code',
  render: (row) => convertToPersianDigits(row.doc.number),
};

const date: DataTableColumn<MoneyRow> = {
  key: 'date',
  label: 'تاریخ',
  width: 'w-[11%]',
  className: 'whitespace-nowrap',
  mobile: 'meta',
  render: (row) =>
    row.doc.date ? convertToPersianDigits(row.doc.date) : EMPTY,
};

const direction: DataTableColumn<MoneyRow> = {
  key: 'direction',
  label: 'نوع',
  width: 'w-[9%]',
  mobile: 'badge',
  render: (row) => <MoneyDirectionBadge direction={row.doc.direction} />,
};

const person: DataTableColumn<MoneyRow> = {
  key: 'person',
  label: 'طرف حساب',
  width: 'w-[20%]',
  className: 'font-medium text-slate-800',
  mobile: 'title',
  render: (row) => convertToPersianDigits(row.doc.personName) || EMPTY,
};

const method: DataTableColumn<MoneyRow> = {
  key: 'method',
  label: 'روش',
  width: 'w-[17%]',
  mobile: 'meta',
  render: (row) => (row.method ? convertToPersianDigits(row.method) : EMPTY),
};

const purpose: DataTableColumn<MoneyRow> = {
  key: 'purpose',
  label: 'بابت',
  width: 'w-[19%]',
  render: (row) => row.purpose,
};

const amount: DataTableColumn<MoneyRow> = {
  key: 'amount',
  label: 'مبلغ (ریال)',
  width: 'w-[14%]',
  mobile: 'highlight',
  render: (row) => <MoneyAmount amount={row.amount} />,
};

export const MONEY_COLUMNS: DataTableColumn<MoneyRow>[] = [
  number,
  date,
  direction,
  person,
  method,
  purpose,
  amount,
];

// Phones: the amount leads the card's figures.
export const MONEY_CARD_COLUMNS: DataTableColumn<MoneyRow>[] = [
  number,
  date,
  direction,
  person,
  method,
  amount,
  purpose,
];
