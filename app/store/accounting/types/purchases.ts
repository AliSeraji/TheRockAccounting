import type { Customer } from '~/store/customers/types';
import type { StoneWarehouseId } from '~/store/warehouse/types';

// The five kinds of document the خرید و هزینه tab writes. Stone, block and
// goods purchases bring stock in; an expense is bought for the company's own
// use and never reaches a warehouse. A حواله مصرف (consumption) takes goods
// out of a warehouse for the company's own use, or as broken, and books
// them as an expense.
export type PurchaseKind =
  | 'stone'
  | 'block'
  | 'goods'
  | 'expense'
  | 'consumption';

export type GoodsWarehouseId = 'misc' | 'raw';

// Line fields are strings, like the invoice rows. Derived fields (area,
// volume, total) are recalculated on save. `code`, `name` and `unit` are
// copies of the warehouse item, so a saved document still reads after the
// item changes.

export type StonePurchaseLine = {
  id: number;
  // The warehouse stone the line brings in.
  stockId: string;
  code: string;
  name: string;
  thickness: string;
  quantity: string;
  width: string;
  length: string;
  area: string;
  // Per square metre, like the sales invoices.
  price: string;
  total: string;
};

export type BlockPurchaseLine = {
  id: number;
  // The block this line created; '' until the document is saved.
  stockId: string;
  // Given automatically on save.
  code: string;
  name: string;
  length: string;
  width: string;
  height: string;
  weight: string;
  volume: string;
  // Per cubic metre.
  price: string;
  total: string;
};

export type GoodsPurchaseLine = {
  id: number;
  stockId: string;
  code: string;
  name: string;
  unit: string;
  quantity: string;
  price: string;
  total: string;
};

export type ExpenseLine = {
  id: number;
  categoryId: string;
  description: string;
  amount: string;
};

interface PurchaseBase {
  // The supplier, a person in the customer list. Saving links or creates
  // them. Blank only on an expense paid in full without a party.
  personId: string;
  // As typed in the editor.
  personName: string;
  // The supplier's own invoice or bill number.
  billNumber: string;
  // Jalali, like invoice dates.
  date: string;
  notes: string;
  // Rials paid when the document was written, from the money account
  // `paidFrom`. The rest is owed to the supplier.
  paid: string;
  paidFrom: string;
}

// Goods bought for stock also carry freight and VAT, both part of their
// cost. VAT is a percentage of the items.
interface StockPurchaseBase extends PurchaseBase {
  freight: string;
  vatRate: string;
}

export type PurchaseDraft =
  | (StockPurchaseBase & {
      kind: 'stone';
      warehouse: StoneWarehouseId;
      lines: StonePurchaseLine[];
    })
  | (StockPurchaseBase & { kind: 'block'; lines: BlockPurchaseLine[] })
  | (StockPurchaseBase & {
      kind: 'goods';
      warehouse: GoodsWarehouseId;
      lines: GoodsPurchaseLine[];
    })
  | (PurchaseBase & { kind: 'expense'; lines: ExpenseLine[] })
  // No party, bill or payment: those fields stay blank. Its goods leave the
  // warehouse at their last purchase price, which the store puts on each
  // line when its item is picked (never typed), and the whole document goes
  // to one expense category.
  | (PurchaseBase & {
      kind: 'consumption';
      warehouse: GoodsWarehouseId;
      categoryId: string;
      lines: GoodsPurchaseLine[];
    });

// One line of any kind of document.
export type PurchaseLine = PurchaseDraft['lines'][number];

// Where a document's goods go: a stone warehouse or a goods warehouse,
// matching its kind.
export type PurchaseWarehouseId = StoneWarehouseId | GoodsWarehouseId;

// The fields outside the lines that the editor's cards change. Freight and
// VAT only apply to goods bought for stock, the category to a حواله مصرف.
export type PurchaseFields = Partial<
  Omit<StockPurchaseBase, 'personId' | 'personName'> & { categoryId: string }
>;

export type SavedPurchase = PurchaseDraft & {
  id: string;
  // From the 'purchase' series, 'expense' for an expense or 'consumption'
  // for a حواله مصرف.
  number: string;
  createdAt: string;
  updatedAt: string;
};

export type PurchaseSaveResult =
  | { ok: true; id: string; number: string; newSupplier?: Customer }
  | { ok: false; problems: string[] };

export interface PurchasesSlice {
  // Newest first. Documents are never deleted.
  purchases: SavedPurchase[];
  // Checks everything first, then writes the document with its number and
  // ledger entries, a new supplier, the blocks a block purchase creates, and
  // its stock. `id` edits a saved document: that needs
  // can('editAccountingDoc'), and keeps its kind and number. A حواله مصرف
  // posts and moves stock under `{ type: 'consumption', id }`, and can't
  // take more than an item holds.
  savePurchase: (draft: PurchaseDraft, id?: string) => PurchaseSaveResult;
}

// The document the editor is writing: a new one, or a copy of a saved one.
// Saving hands it to savePurchase.
export interface PurchaseDraftSlice {
  draft: PurchaseDraft;
  // Whether anything was changed since the draft was started or loaded, so
  // leaving the editor can ask first.
  draftTouched: boolean;
  // A new purchase dated today, paid from the default cash box: a stone
  // purchase, or one of `kind` (the overview's «هزینه» starts an expense).
  startDraft: (kind?: PurchaseKind) => void;
  // A copy of a saved document, to edit.
  loadDraft: (saved: SavedPurchase) => void;
  // Keeps the party, dates and payment; the lines start over.
  setDraftKind: (kind: PurchaseKind) => void;
  // Ignored unless it matches the kind. The lines start over: they name
  // items of the old warehouse.
  setDraftWarehouse: (warehouse: PurchaseWarehouseId) => void;
  setDraftFields: (fields: PurchaseFields) => void;
  // Typing a name unlinks the person; picking one links them.
  setDraftPerson: (personName: string, personId?: string) => void;
  addDraftLine: () => void;
  // Recalculates the line's area, volume or total. On a حواله مصرف, picking
  // an item puts its last purchase price on the line; a typed price is
  // ignored.
  updateDraftLine: (id: number, change: Partial<PurchaseLine>) => void;
  // The last line stays.
  removeDraftLine: (id: number) => void;
}
