import {
  DELETE_COLUMN,
  ROW_NUMBER_COLUMN,
  type FloatingColumn,
} from '~/components/floating-table/columns';
import { BLOCK_COLUMNS } from '~/components/invoice/block/common';
import { STONE_COLUMNS } from '~/components/invoice/common';

// The purchase tables' columns between the row number and the delete button.
// Stone and block reuse the invoice tables' columns, priced as purchases.

const tableOf = (columns: Record<string, FloatingColumn>): FloatingColumn[] => [
  ROW_NUMBER_COLUMN,
  ...Object.values(columns),
  DELETE_COLUMN,
];

export const STONE_LINE_COLUMNS = {
  ...STONE_COLUMNS,
  price: { ...STONE_COLUMNS.price, label: 'بهای خرید' },
} satisfies Record<string, FloatingColumn>;

export const STONE_TABLE = tableOf(STONE_LINE_COLUMNS);

export const BLOCK_LINE_COLUMNS = {
  ...BLOCK_COLUMNS,
  price: { ...BLOCK_COLUMNS.price, label: 'بهای هر مترمکعب' },
} satisfies Record<string, FloatingColumn>;

export const BLOCK_TABLE = tableOf(BLOCK_LINE_COLUMNS);

export const GOODS_COLUMNS = {
  code: { label: 'کد', width: 'w-[11%]' },
  name: { label: 'شرح کالا', width: 'w-[31%]', align: 'start' },
  unit: { label: 'واحد', width: 'w-[9%]' },
  quantity: { label: 'مقدار', width: 'w-[11%]' },
  price: { label: 'بهای واحد', unit: 'ریال', width: 'w-[14%]' },
  total: { label: 'مبلغ کل', unit: 'ریال', width: 'w-[16%]' },
} satisfies Record<string, FloatingColumn>;

export const GOODS_TABLE = tableOf(GOODS_COLUMNS);

// A حواله مصرف's rows are goods rows priced at each item's last purchase
// price, which isn't typed.
export const CONSUMPTION_COLUMNS = {
  ...GOODS_COLUMNS,
  price: { ...GOODS_COLUMNS.price, label: 'بهای آخرین خرید' },
} satisfies Record<string, FloatingColumn>;

export const CONSUMPTION_TABLE = tableOf(CONSUMPTION_COLUMNS);

export const EXPENSE_COLUMNS = {
  category: { label: 'دسته هزینه', width: 'w-[26%]', align: 'start' },
  description: { label: 'شرح', width: 'w-[42%]', align: 'start' },
  amount: { label: 'مبلغ', unit: 'ریال', width: 'w-[24%]' },
} satisfies Record<string, FloatingColumn>;

export const EXPENSE_TABLE = tableOf(EXPENSE_COLUMNS);
