import type { DetailColumn } from '~/components/invoices/details/DetailsTable';
import { amount, code, text } from '~/components/invoices/details/columns';
import { cleanTrailingZeros } from '~/lib/utils';
import type {
  BlockPurchaseLine,
  ExpenseCategory,
  ExpenseLine,
  GoodsPurchaseLine,
  StonePurchaseLine,
} from '~/store/accounting/types';
import {
  BLOCK_LINE_COLUMNS as BLOCK,
  CONSUMPTION_COLUMNS as CONSUMPTION,
  EXPENSE_COLUMNS as EXPENSE,
  GOODS_COLUMNS as GOODS,
  STONE_LINE_COLUMNS as STONE,
} from '../editor/lines/columns';

// A saved document's rows: the editor's columns, read-only. With no delete
// button the last column also takes the delete column's 5%. Tailwind only
// builds classes written out in full, so the widths are literal.

export const stoneViewColumns: DetailColumn<StonePurchaseLine>[] = [
  { ...STONE.code, render: (line) => code(line.code) },
  { ...STONE.type, render: (line) => text(line.name) },
  { ...STONE.thickness, render: (line) => text(line.thickness) },
  { ...STONE.quantity, render: (line) => text(line.quantity) },
  { ...STONE.width, render: (line) => text(line.width) },
  { ...STONE.length, render: (line) => text(line.length) },
  { ...STONE.area, render: (line) => text(cleanTrailingZeros(line.area)) },
  { ...STONE.price, render: (line) => amount(line.price) },
  {
    ...STONE.total,
    width: 'w-[23%]',
    strong: true,
    render: (line) => amount(line.total),
  },
];

export const blockViewColumns: DetailColumn<BlockPurchaseLine>[] = [
  { ...BLOCK.code, render: (line) => code(line.code) },
  { ...BLOCK.type, render: (line) => text(line.name) },
  { ...BLOCK.length, render: (line) => text(line.length) },
  { ...BLOCK.width, render: (line) => text(line.width) },
  { ...BLOCK.height, render: (line) => text(line.height) },
  { ...BLOCK.weight, render: (line) => text(line.weight) },
  {
    ...BLOCK.volume,
    render: (line) => text(cleanTrailingZeros(line.volume)),
  },
  { ...BLOCK.price, render: (line) => amount(line.price) },
  {
    ...BLOCK.total,
    width: 'w-[23%]',
    strong: true,
    render: (line) => amount(line.total),
  },
];

// Goods rows, and a حواله مصرف's, whose price is named as its own.
const goodsColumns = (
  columns: typeof GOODS | typeof CONSUMPTION
): DetailColumn<GoodsPurchaseLine>[] => [
  { ...columns.code, render: (line) => code(line.code) },
  { ...columns.name, render: (line) => text(line.name) },
  { ...columns.unit, render: (line) => text(line.unit) },
  { ...columns.quantity, render: (line) => text(line.quantity) },
  { ...columns.price, render: (line) => amount(line.price) },
  {
    ...columns.total,
    width: 'w-[21%]',
    strong: true,
    render: (line) => amount(line.total),
  },
];

export const goodsViewColumns = goodsColumns(GOODS);
export const consumptionViewColumns = goodsColumns(CONSUMPTION);

export const expenseViewColumns = (
  categories: ExpenseCategory[]
): DetailColumn<ExpenseLine>[] => [
  {
    ...EXPENSE.category,
    render: (line) =>
      text(categories.find((c) => c.id === line.categoryId)?.name ?? ''),
  },
  { ...EXPENSE.description, render: (line) => text(line.description) },
  {
    ...EXPENSE.amount,
    width: 'w-[29%]',
    strong: true,
    render: (line) => amount(line.amount),
  },
];
