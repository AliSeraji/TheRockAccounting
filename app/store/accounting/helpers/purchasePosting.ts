import { convertToEnDigits } from '~/lib/utils';
import { emptyBlock } from '~/store/warehouse/sections/blocks';
import type {
  BlockItem,
  StockChange,
  WarehouseId,
} from '~/store/warehouse/types';
import type { BlockPurchaseLine, LedgerLine, PurchaseDraft } from '../types';
import { purchaseTotals, toNumber } from './purchaseLines';
import { purchaseWarehouse } from './purchases';

// The ledger lines a saved purchase posts. Goods bought for stock go to the
// warehouse's inventory account at their full cost (items + freight + VAT);
// an expense goes to each line's category. The party is owed the total:
// what was paid now is the linked payment's to post (`savePurchase`). An
// expense without a party has no one to owe, so it is paid in full here,
// straight from the money account. A حواله مصرف moves its goods' cost from
// the warehouse's inventory to its expense category; no one is owed.
export function purchaseLedgerLines(doc: PurchaseDraft): LedgerLine[] {
  const { total, paid } = purchaseTotals(doc);
  const lines: LedgerLine[] = [];
  const warehouse = purchaseWarehouse(doc);

  if (doc.kind === 'consumption') {
    if (total === 0) return [];
    return [
      { account: { kind: 'expense', id: doc.categoryId }, amount: total },
      { account: { kind: 'inventory', id: doc.warehouse }, amount: -total },
    ];
  }
  if (doc.kind === 'expense') {
    for (const line of doc.lines) {
      lines.push({
        account: { kind: 'expense', id: line.categoryId },
        amount: toNumber(line.amount),
        note: line.description,
      });
    }
  } else if (warehouse) {
    lines.push({
      account: { kind: 'inventory', id: warehouse },
      amount: total,
    });
  }

  if (doc.personId) {
    lines.push({
      account: { kind: 'person', id: doc.personId },
      amount: -total,
    });
  } else if (paid > 0) {
    lines.push({ account: { kind: 'money', id: doc.paidFrom }, amount: -paid });
  }
  return lines;
}

// The stock a saved purchase brings in, one change per line: pieces for
// stones and goods, cubic metres for blocks. An expense brings none, and a
// حواله مصرف takes its goods out.
export function purchaseStock(doc: PurchaseDraft): StockChange[] {
  const into = (warehouse: WarehouseId, itemId: string, amount: string) =>
    itemId ? [{ warehouse, itemId, delta: toNumber(amount) }] : [];
  switch (doc.kind) {
    case 'stone':
    case 'goods':
      return doc.lines.flatMap((line) =>
        into(doc.warehouse, line.stockId, line.quantity)
      );
    case 'block':
      return doc.lines.flatMap((line) =>
        into('block', line.stockId, line.volume)
      );
    case 'expense':
      return [];
    case 'consumption':
      return doc.lines
        .flatMap((line) => into(doc.warehouse, line.stockId, line.quantity))
        .map((change) => ({ ...change, delta: -change.delta }));
  }
}

// `count` new block codes after the highest one in use: ک-210, ک-211, …
export function nextBlockCodes(blocks: BlockItem[], count: number): string[] {
  const numbers = blocks.map((block) => {
    const digits = convertToEnDigits(block.code).match(/(\d+)\s*$/);
    return digits ? Number(digits[1]) : 0;
  });
  const first = Math.max(0, ...numbers) + 1;
  return Array.from({ length: count }, (_, i) => `ک-${first + i}`);
}

// The warehouse block a purchase line describes. Its volume starts at zero:
// the purchase brings it in through the stock log.
export const blockFromLine = (
  line: BlockPurchaseLine,
  code: string,
  date: string
): BlockItem => ({
  ...emptyBlock,
  code,
  name: line.name.trim(),
  length: line.length,
  width: line.width,
  height: line.height,
  weight: line.weight,
  date,
});
