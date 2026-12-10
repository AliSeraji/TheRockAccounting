import { convertToEnDigits } from '~/lib/utils';
import { calcBlockVolume } from '~/store/warehouse/helpers';
import type {
  BlockPurchaseLine,
  ExpenseLine,
  GoodsPurchaseLine,
  PurchaseDraft,
  PurchaseKind,
  PurchaseLine,
  StonePurchaseLine,
} from '../types';

// A typed number, Persian digits allowed. Blank or invalid is 0.
export const toNumber = (value: string): number =>
  parseFloat(convertToEnDigits(value)) || 0;

// Whole rials, as the invoice rows keep them.
const rials = (amount: number): string =>
  amount > 0 ? amount.toFixed(0) : '0';

// The same arithmetic as the invoice rows: a stone's area is width × length ×
// count, a block's volume length × width × height, both priced per unit.
export const deriveStoneLine = (line: StonePurchaseLine): StonePurchaseLine => {
  const area =
    toNumber(line.width) * toNumber(line.length) * toNumber(line.quantity);
  const rounded = area > 0 ? area.toFixed(2) : '0';
  return {
    ...line,
    area: rounded,
    total: rials(toNumber(rounded) * toNumber(line.price)),
  };
};

export const deriveBlockLine = (line: BlockPurchaseLine): BlockPurchaseLine => {
  const volume = calcBlockVolume({
    length: convertToEnDigits(line.length),
    width: convertToEnDigits(line.width),
    height: convertToEnDigits(line.height),
  });
  return {
    ...line,
    volume,
    total: rials(toNumber(volume) * toNumber(line.price)),
  };
};

export const deriveGoodsLine = (
  line: GoodsPurchaseLine
): GoodsPurchaseLine => ({
  ...line,
  total: rials(toNumber(line.quantity) * toNumber(line.price)),
});

// The draft with every line's derived fields recalculated.
export function deriveLines(draft: PurchaseDraft): PurchaseDraft {
  switch (draft.kind) {
    case 'stone':
      return { ...draft, lines: draft.lines.map(deriveStoneLine) };
    case 'block':
      return { ...draft, lines: draft.lines.map(deriveBlockLine) };
    case 'goods':
      return { ...draft, lines: draft.lines.map(deriveGoodsLine) };
    case 'consumption':
      return { ...draft, lines: draft.lines.map(deriveGoodsLine) };
    case 'expense':
      return draft;
  }
}

// The fields a person types on each kind of line. A line with none of them
// is blank and isn't saved.
const STONE_INPUTS = [
  'code',
  'name',
  'thickness',
  'quantity',
  'width',
  'length',
  'price',
] as const satisfies readonly (keyof StonePurchaseLine)[];
const BLOCK_INPUTS = [
  'name',
  'length',
  'width',
  'height',
  'weight',
  'price',
] as const satisfies readonly (keyof BlockPurchaseLine)[];
const GOODS_INPUTS = [
  'code',
  'name',
  'quantity',
  'price',
] as const satisfies readonly (keyof GoodsPurchaseLine)[];
const EXPENSE_INPUTS = [
  'categoryId',
  'description',
  'amount',
] as const satisfies readonly (keyof ExpenseLine)[];
// A حواله مصرف's price comes with its item, so it isn't typed.
const CONSUMPTION_INPUTS = [
  'code',
  'name',
  'quantity',
] as const satisfies readonly (keyof GoodsPurchaseLine)[];

const isFilled = <L>(line: L, inputs: readonly (keyof L)[]): boolean =>
  inputs.some((field) => String(line[field]).trim() !== '');

// Whether one line of a `kind` document has anything typed in it.
export const isFilledLine = (
  kind: PurchaseKind,
  line: PurchaseLine
): boolean => {
  const inputs: Record<PurchaseKind, readonly string[]> = {
    stone: STONE_INPUTS,
    block: BLOCK_INPUTS,
    goods: GOODS_INPUTS,
    expense: EXPENSE_INPUTS,
    consumption: CONSUMPTION_INPUTS,
  };
  const fields = line as unknown as Record<string, unknown>;
  return inputs[kind].some(
    (field) => String(fields[field] ?? '').trim() !== ''
  );
};

// Each line in table order, blank ones included so row numbers match the
// screen: whether it is filled in, and its amount in rials.
export function lineSummaries(
  draft: PurchaseDraft
): { filled: boolean; amount: number }[] {
  switch (draft.kind) {
    case 'stone':
      return draft.lines.map((line) => ({
        filled: isFilled(line, STONE_INPUTS),
        amount: toNumber(line.total),
      }));
    case 'block':
      return draft.lines.map((line) => ({
        filled: isFilled(line, BLOCK_INPUTS),
        amount: toNumber(line.total),
      }));
    case 'goods':
      return draft.lines.map((line) => ({
        filled: isFilled(line, GOODS_INPUTS),
        amount: toNumber(line.total),
      }));
    case 'expense':
      return draft.lines.map((line) => ({
        filled: isFilled(line, EXPENSE_INPUTS),
        amount: toNumber(line.amount),
      }));
    case 'consumption':
      return draft.lines.map((line) => ({
        filled: isFilled(line, CONSUMPTION_INPUTS),
        amount: toNumber(line.total),
      }));
  }
}

// The draft as it is saved: without blank lines.
export function withoutBlankLines(draft: PurchaseDraft): PurchaseDraft {
  const keep = <L>(lines: L[], inputs: readonly (keyof L)[]) =>
    lines.filter((line) => isFilled(line, inputs));
  switch (draft.kind) {
    case 'stone':
      return { ...draft, lines: keep(draft.lines, STONE_INPUTS) };
    case 'block':
      return { ...draft, lines: keep(draft.lines, BLOCK_INPUTS) };
    case 'goods':
      return { ...draft, lines: keep(draft.lines, GOODS_INPUTS) };
    case 'expense':
      return { ...draft, lines: keep(draft.lines, EXPENSE_INPUTS) };
    case 'consumption':
      return { ...draft, lines: keep(draft.lines, CONSUMPTION_INPUTS) };
  }
}

export type PurchaseTotals = {
  items: number;
  freight: number;
  vat: number;
  // What the document costs: items + freight + VAT.
  total: number;
  paid: number;
  // Still owed to the supplier.
  remaining: number;
};

// VAT is a percentage of the items only, rounded to whole rials. Only goods
// bought for stock carry freight and VAT; a حواله مصرف costs what its goods
// cost.
export function purchaseTotals(draft: PurchaseDraft): PurchaseTotals {
  const items = lineSummaries(draft).reduce(
    (sum, line) => sum + (line.filled ? line.amount : 0),
    0
  );
  const isStock = 'freight' in draft;
  const freight = isStock ? toNumber(draft.freight) : 0;
  const vat = isStock ? Math.round((items * toNumber(draft.vatRate)) / 100) : 0;
  const total = items + freight + vat;
  const paid = toNumber(draft.paid);
  return { items, freight, vat, total, paid, remaining: total - paid };
}
