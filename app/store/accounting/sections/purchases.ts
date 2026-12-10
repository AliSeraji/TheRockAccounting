import type { StateCreator } from 'zustand';
import { newId } from '~/lib/id';
import { can } from '~/lib/permissions';
import { useCustomersStore } from '~/store/customers/useCustomers';
import {
  heldByDocument,
  parseQuantity,
  stockOf,
} from '~/store/warehouse/helpers';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import type {
  AccountingStore,
  BlockPurchaseLine,
  LedgerEntry,
  PurchaseDraft,
  PurchaseSaveResult,
  PurchasesSlice,
  SavedPurchase,
} from '../types';
import {
  allocatedTo,
  isLinkedTo,
  purchaseTitle,
  settledDocProblems,
} from '../helpers/allocations';
import { cleanConsumption } from '../helpers/consumption';
import { entriesToPost } from '../helpers/ledger';
import { writeLinkedDoc } from '../helpers/money';
import {
  deriveLines,
  purchaseTotals,
  withoutBlankLines,
} from '../helpers/purchaseLines';
import {
  blockFromLine,
  nextBlockCodes,
  purchaseLedgerLines,
  purchaseStock,
} from '../helpers/purchasePosting';
import {
  numberSeries,
  purchaseProblems,
  purchaseRef,
} from '../helpers/purchases';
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

type LinkedState = Pick<
  AccountingStore,
  'moneyDocs' | 'counters' | 'entries' | 'moneyAccounts'
>;

// What was paid now becomes the document's linked payment, settling it as
// far as other payments left it open. Without a party there is no one to
// pay: the document pays itself, and any earlier linked payment is emptied.
function payNow(
  saved: SavedPurchase,
  state: LinkedState,
  now: string
): Pick<LinkedState, 'moneyDocs' | 'counters'> & { added: LedgerEntry[] } {
  const ref = { type: 'purchase', id: saved.id } as const;
  const { total, paid } = purchaseTotals(saved);
  const open = Math.max(
    0,
    total -
      allocatedTo(
        state.moneyDocs.filter((doc) => !isLinkedTo(doc, ref)),
        ref
      )
  );
  return writeLinkedDoc(
    state,
    {
      direction: 'payment',
      source: ref,
      personId: saved.personId,
      personName: saved.personName,
      date: saved.date,
      amount: saved.personId ? paid : 0,
      accountId: saved.paidFrom,
      settle: Math.min(paid, open),
    },
    now
  );
}

export const createPurchasesSlice: StateCreator<
  AccountingStore,
  [],
  [],
  PurchasesSlice
> = (set, get) => ({
  purchases: [],

  savePurchase: (input, id) => {
    const {
      purchases,
      moneyAccounts,
      expenseCategories,
      entries,
      counters,
      moneyDocs,
    } = get();
    const existing = purchases.find((saved) => saved.id === id);
    if (id && !existing) return refused('سند پیدا نشد');
    if (existing && !can('editAccountingDoc')) {
      return refused('اجازه ویرایش این سند را ندارید');
    }
    if (existing && existing.kind !== input.kind) {
      return refused('نوع سند ثبت‌شده را نمی‌توان تغییر داد');
    }

    const draft = deriveLines(cleanConsumption(input, get()));
    const warehouse = useWarehouseStore.getState();
    const before = existing && purchaseRef(existing.kind, existing.id);
    const problems = purchaseProblems(draft, {
      moneyAccounts,
      expenseCategories,
      enabled: warehouse.enabled,
      hasItem: (where, itemId) =>
        stockOf(warehouse, where, itemId) !== undefined,
      // An edit first returns what the document took.
      available: (where, itemId) =>
        parseQuantity(stockOf(warehouse, where, itemId) ?? '') -
        (before
          ? heldByDocument(warehouse.movements, before, where, itemId)
          : 0),
    });
    if (problems.length > 0) return { ok: false, problems };
    const customers = useCustomersStore.getState();
    const supplier = resolveSupplier(draft, customers.customers);
    if (!supplier.ok) return supplier;
    // Payments that settle the document hold it to its total and person.
    if (existing) {
      const settled = settledDocProblems(
        { type: 'purchase', id: existing.id },
        {
          title: purchaseTitle(existing.kind, existing.number),
          total: purchaseTotals(draft).total,
          personId: supplier.personId,
          isDebt: true,
        },
        moneyDocs,
        'payment'
      );
      if (settled.length > 0) return { ok: false, problems: settled };
    }

    // Everything is checked: from here on nothing is refused. With a backend
    // this is one transaction.
    if (supplier.newSupplier) customers.addCustomer(supplier.newSupplier);
    const now = new Date().toISOString();
    const numbered = existing
      ? { number: existing.number, counters }
      : takeNumber(counters, numberSeries(draft.kind));
    const saved: SavedPurchase = {
      ...finalize(draft, now),
      personId: supplier.personId,
      personName: draft.personName.trim(),
      id: existing?.id ?? newId(),
      number: numbered.number,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    const ref = purchaseRef(saved.kind, saved.id);
    // Balanced by construction, so never null.
    const added =
      entriesToPost(
        entries,
        ref,
        saved.date,
        purchaseLedgerLines(saved),
        now
      ) ?? [];
    // A حواله مصرف pays no one.
    const linked =
      saved.kind === 'consumption'
        ? { moneyDocs, counters: numbered.counters, added: [] }
        : payNow(
            saved,
            {
              moneyDocs,
              counters: numbered.counters,
              entries: [...entries, ...added],
              moneyAccounts,
            },
            now
          );

    set({
      purchases: existing
        ? purchases.map((other) => (other.id === saved.id ? saved : other))
        : [saved, ...purchases],
      entries: [...entries, ...added, ...linked.added],
      counters: linked.counters,
      moneyDocs: linked.moneyDocs,
    });
    // The warehouse follows the saved document: an edit returns what it
    // brought in (or took out) and moves its lines again.
    useWarehouseStore.getState().setDocumentStock(ref, purchaseStock(saved));

    return {
      ok: true,
      id: saved.id,
      number: saved.number,
      newSupplier: supplier.newSupplier,
    };
  },
});
