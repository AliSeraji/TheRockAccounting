import type { StateCreator } from 'zustand';
import { newId } from '~/lib/id';
import { can } from '~/lib/permissions';
import { useCustomersStore } from '~/store/customers/useCustomers';
import { stockOf } from '~/store/warehouse/helpers';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import type {
  AccountingStore,
  BlockPurchaseLine,
  PurchaseDraft,
  PurchaseSaveResult,
  PurchasesSlice,
  SavedPurchase,
} from '../types';
import { entriesToPost } from '../helpers/ledger';
import { deriveLines, withoutBlankLines } from '../helpers/purchaseLines';
import {
  blockFromLine,
  nextBlockCodes,
  purchaseLedgerLines,
  purchaseStock,
} from '../helpers/purchasePosting';
import { purchaseProblems } from '../helpers/purchases';
import { resolveSupplier } from '../helpers/suppliers';
import { takeNumber } from './numbering';

const refused = (problem: string): PurchaseSaveResult => ({
  ok: false,
  problems: [problem],
});

// Writes the blocks a block purchase describes. A line whose block still
// exists updates its details (its volume is the stock log's to change); any
// other line gets a new block with the next automatic code. Returns the
// lines with their blocks' ids and codes.
function writeBlocks(
  lines: BlockPurchaseLine[],
  date: string
): BlockPurchaseLine[] {
  const warehouse = useWarehouseStore.getState();
  const blockOf = (line: BlockPurchaseLine) =>
    warehouse.blocks.find((block) => block.id === line.stockId);
  const codes = nextBlockCodes(
    warehouse.blocks,
    lines.filter((line) => !blockOf(line)).length
  );
  return lines.map((line) => {
    const block = blockOf(line);
    if (!block) {
      const code = codes.shift() ?? '';
      const stockId = warehouse.addBlock(blockFromLine(line, code, date));
      return { ...line, stockId, code };
    }
    const { name, length, width, height, weight } = blockFromLine(
      line,
      block.code,
      date
    );
    warehouse.updateBlock(block.id, {
      ...block,
      ...{ name, length, width, height, weight, date },
    });
    return { ...line, code: block.code };
  });
}

// The document as it is kept: without blank lines, its blocks written.
const finalize = (draft: PurchaseDraft, date: string): PurchaseDraft => {
  const kept = withoutBlankLines(draft);
  return kept.kind === 'block'
    ? { ...kept, lines: writeBlocks(kept.lines, date) }
    : kept;
};

export const createPurchasesSlice: StateCreator<
  AccountingStore,
  [],
  [],
  PurchasesSlice
> = (set, get) => ({
  purchases: [],

  savePurchase: (input, id) => {
    const { purchases, moneyAccounts, expenseCategories, entries, counters } =
      get();
    const existing = purchases.find((saved) => saved.id === id);
    if (id && !existing) return refused('سند پیدا نشد');
    if (existing && !can('editAccountingDoc')) {
      return refused('اجازه ویرایش این سند را ندارید');
    }
    if (existing && existing.kind !== input.kind) {
      return refused('نوع سند ثبت‌شده را نمی‌توان تغییر داد');
    }

    const draft = deriveLines(input);
    const warehouse = useWarehouseStore.getState();
    const problems = purchaseProblems(draft, {
      moneyAccounts,
      expenseCategories,
      enabled: warehouse.enabled,
      hasItem: (where, itemId) =>
        stockOf(warehouse, where, itemId) !== undefined,
    });
    if (problems.length > 0) return { ok: false, problems };
    const customers = useCustomersStore.getState();
    const supplier = resolveSupplier(draft, customers.customers);
    if (!supplier.ok) return supplier;

    // Everything is checked: from here on nothing is refused. With a backend
    // this is one transaction.
    if (supplier.newSupplier) customers.addCustomer(supplier.newSupplier);
    const now = new Date().toISOString();
    const numbered = existing
      ? { number: existing.number, counters }
      : takeNumber(counters, draft.kind === 'expense' ? 'expense' : 'purchase');
    const saved: SavedPurchase = {
      ...finalize(draft, now),
      personId: supplier.personId,
      personName: draft.personName.trim(),
      id: existing?.id ?? newId(),
      number: numbered.number,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    const ref = { type: 'purchase', id: saved.id } as const;
    // Balanced by construction, so never null.
    const added =
      entriesToPost(
        entries,
        ref,
        saved.date,
        purchaseLedgerLines(saved),
        now
      ) ?? [];

    set({
      purchases: existing
        ? purchases.map((other) => (other.id === saved.id ? saved : other))
        : [saved, ...purchases],
      entries: [...entries, ...added],
      counters: numbered.counters,
    });
    // The warehouse follows the saved document: an edit returns what it
    // brought in and brings its lines in again.
    useWarehouseStore.getState().setDocumentStock(ref, purchaseStock(saved));

    return {
      ok: true,
      id: saved.id,
      number: saved.number,
      newSupplier: supplier.newSupplier,
    };
  },
});
