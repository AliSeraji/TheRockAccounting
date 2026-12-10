import {
  BLOCK_MEASURE_UNIT,
  STONE_MEASURE_UNIT,
} from '~/components/invoice/row-cards/fields';
import {
  formatAmount,
  formatMeasure,
  formatValue,
  type RowSummary,
} from '~/components/invoice/row-cards/summary';
import { convertToPersianDigits } from '~/lib/utils';
import type {
  BlockPurchaseLine,
  ExpenseCategory,
  ExpenseLine,
  GoodsPurchaseLine,
  StonePurchaseLine,
} from '~/store/accounting/types';

// What a closed purchase row card shows, as the invoice cards do. Units are
// written out in full.

const join = (parts: string[]): string => parts.filter(Boolean).join(' · ');
const digits = (text: string): string => convertToPersianDigits(text.trim());

const size = (...values: string[]): string =>
  values.every((value) => formatValue(value))
    ? `${values.map(formatValue).join('×')} متر`
    : '';

export const stoneLineSummary = (line: StonePurchaseLine): RowSummary => ({
  title: digits(line.name),
  code: digits(line.code),
  meta: join([
    formatValue(line.quantity) && `${formatValue(line.quantity)} عدد`,
    size(line.width, line.length),
    formatValue(line.thickness) &&
      `قطر ${formatValue(line.thickness)} سانتی‌متر`,
  ]),
  amount: formatAmount(line.total),
  measure: formatMeasure(line.area, STONE_MEASURE_UNIT),
});

// `code` is the block's code, or the one saving will give it.
export const blockLineSummary = (
  line: BlockPurchaseLine,
  code: string
): RowSummary => ({
  title: digits(line.name),
  code: digits(code),
  meta: join([
    size(line.length, line.width, line.height),
    formatValue(line.weight) && `${formatValue(line.weight)} تن`,
  ]),
  amount: formatAmount(line.total),
  measure: formatMeasure(line.volume, BLOCK_MEASURE_UNIT),
});

// A row without a price (a حواله مصرف's item never bought) shows its amount
// alone.
export const goodsLineSummary = (line: GoodsPurchaseLine): RowSummary => {
  const quantity = formatValue(line.quantity);
  const price = formatAmount(line.price);
  const amount = quantity && `${quantity} ${line.unit}`.trim();
  return {
    title: digits(line.name),
    code: digits(line.code),
    meta: amount && price ? `${amount} × ${price}` : amount,
    amount: formatAmount(line.total),
    measure: '',
  };
};

export const expenseLineSummary = (
  line: ExpenseLine,
  categories: ExpenseCategory[]
): RowSummary => ({
  title: digits(
    categories.find((category) => category.id === line.categoryId)?.name ?? ''
  ),
  code: '',
  meta: digits(line.description),
  amount: formatAmount(line.amount),
  measure: '',
});
