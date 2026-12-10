import { jalaliKey } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';
import { formatQuantity, parseQuantity } from '~/store/warehouse/helpers';
import type {
  GoodsPurchaseLine,
  GoodsWarehouseId,
  OpeningBalances,
  PurchaseDraft,
  PurchaseLine,
  SavedPurchase,
} from '../types';
import { formatAmount } from './ledger';
import { openingUnitCost } from './opening';
import { toNumber } from './purchaseLines';
import type { PurchaseContext } from './purchases';

// The rules of a حواله مصرف (consumption): goods leaving a misc or raw
// warehouse for the company's own use, booked at their last purchase price.

type Consumption = Extract<PurchaseDraft, { kind: 'consumption' }>;

// Where an item's last purchase price is looked up.
export interface PriceSources {
  purchases: SavedPurchase[];
  opening: OpeningBalances | null;
}

// What one unit of an item cost when it was last bought, as of `date`: the
// unit price on the newest goods purchase row naming it, dated on or before
// `date`, without its share of freight or VAT. An item not bought by then
// takes its unit cost in the opening balances, else 0. In rials, as stored.
export function lastPurchasePrice(
  { purchases, opening }: PriceSources,
  warehouse: GoodsWarehouseId,
  itemId: string,
  date: string
): string {
  const until = jalaliKey(date) ?? Infinity;
  let newest: { day: number; createdAt: string; price: string } | null = null;
  for (const purchase of purchases) {
    if (purchase.kind !== 'goods' || purchase.warehouse !== warehouse) continue;
    const day = jalaliKey(purchase.date) ?? 0;
    const line = purchase.lines.filter((l) => l.stockId === itemId).pop();
    if (!line || day > until) continue;
    const isNewer =
      !newest ||
      day > newest.day ||
      (day === newest.day && purchase.createdAt > newest.createdAt);
    if (isNewer) {
      newest = { day, createdAt: purchase.createdAt, price: line.price };
    }
  }
  return formatAmount(
    newest
      ? toNumber(newest.price)
      : openingUnitCost(opening, warehouse, itemId)
  );
}

// A line change as a حواله مصرف takes it: a typed price is dropped, picking
// an item puts its last purchase price (as of the document's date) on the
// line, and unlinking clears it. Other documents' changes pass through.
export function withPickedPrice(
  draft: PurchaseDraft,
  id: number,
  change: Partial<PurchaseLine>,
  sources: PriceSources
): Partial<PurchaseLine> {
  if (draft.kind !== 'consumption') return change;
  const { price: _typed, ...rest } = change as Partial<GoodsPurchaseLine>;
  const line = draft.lines.find((other) => other.id === id);
  if (!line || rest.stockId === undefined || rest.stockId === line.stockId) {
    return rest;
  }
  const price = rest.stockId
    ? lastPurchasePrice(sources, draft.warehouse, rest.stockId, draft.date)
    : '';
  return { ...rest, price };
}

// A حواله مصرف as it is checked and saved: without a party, bill or
// payment (the editor may keep them from another kind), and every picked
// item priced; one picked outside the editor takes its last purchase price
// now. Other documents pass through.
export function cleanConsumption(
  draft: PurchaseDraft,
  sources: PriceSources
): PurchaseDraft {
  if (draft.kind !== 'consumption') return draft;
  return {
    ...draft,
    personId: '',
    personName: '',
    billNumber: '',
    paid: '',
    paidFrom: '',
    lines: draft.lines.map((line) =>
      line.stockId && !line.price.trim()
        ? {
            ...line,
            price: lastPurchasePrice(
              sources,
              draft.warehouse,
              line.stockId,
              draft.date
            ),
          }
        : line
    ),
  };
}

// What else stops a حواله مصرف: its expense category, and taking more of
// an item than the warehouse holds. An item on several lines counts once,
// with all its lines together.
export function consumptionProblems(
  draft: Consumption,
  { expenseCategories, hasItem, available }: PurchaseContext
): string[] {
  const problems: string[] = [];
  if (!expenseCategories.some((c) => c.id === draft.categoryId)) {
    problems.push('دسته هزینه حواله انتخاب نشده است');
  }

  const taken = new Map<string, { line: GoodsPurchaseLine; total: number }>();
  for (const line of draft.lines) {
    if (!line.stockId || !hasItem(draft.warehouse, line.stockId)) continue;
    const before = taken.get(line.stockId);
    taken.set(line.stockId, {
      line: before?.line ?? line,
      total: (before?.total ?? 0) + toNumber(line.quantity),
    });
  }
  for (const [itemId, { line, total }] of taken) {
    const left = available(draft.warehouse, itemId);
    if (parseQuantity(formatQuantity(total - left)) <= 0) continue;
    const name = [line.code, line.name].filter(Boolean).join(' ');
    const stock = [formatQuantity(Math.max(0, left)), line.unit]
      .filter(Boolean)
      .join(' ');
    problems.push(
      convertToPersianDigits(
        `مقدار «${name}» بیشتر از موجودی انبار است (موجودی: ${stock})`
      )
    );
  }
  return problems;
}
