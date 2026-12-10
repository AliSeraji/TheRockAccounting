import { todayJalali } from '~/lib/jalali';
import type {
  BlockPurchaseLine,
  ExpenseLine,
  GoodsPurchaseLine,
  PurchaseDraft,
  PurchaseFields,
  PurchaseKind,
  PurchaseLine,
  PurchaseWarehouseId,
  SavedPurchase,
  StonePurchaseLine,
} from '../types';
import { SUPPLIES_CATEGORY_ID } from '../sections/categories';
import { deriveLines, lineSummaries, purchaseTotals } from './purchaseLines';
import { DEFAULT_CASH_ID } from './treasury';

// The editor's draft, as plain functions the draft slice calls.

const blankStone = (id: number): StonePurchaseLine => ({
  id,
  stockId: '',
  code: '',
  name: '',
  thickness: '',
  quantity: '',
  width: '',
  length: '',
  area: '',
  price: '',
  total: '',
});

const blankBlock = (id: number): BlockPurchaseLine => ({
  id,
  stockId: '',
  code: '',
  name: '',
  length: '',
  width: '',
  height: '',
  weight: '',
  volume: '',
  price: '',
  total: '',
});

const blankGoods = (id: number): GoodsPurchaseLine => ({
  id,
  stockId: '',
  code: '',
  name: '',
  unit: '',
  quantity: '',
  price: '',
  total: '',
});

const blankExpense = (id: number): ExpenseLine => ({
  id,
  categoryId: '',
  description: '',
  amount: '',
});

// What a draft keeps when its kind changes: everything but the kind, the
// warehouse and the lines.
type DraftBase = Omit<
  Extract<PurchaseDraft, { kind: 'stone' }>,
  'kind' | 'warehouse' | 'lines'
>;

const baseOf = (draft: PurchaseDraft): DraftBase => ({
  personId: draft.personId,
  personName: draft.personName,
  billNumber: draft.billNumber,
  date: draft.date,
  notes: draft.notes,
  paid: draft.paid,
  paidFrom: draft.paidFrom,
  freight: 'freight' in draft ? draft.freight : '',
  vatRate: 'vatRate' in draft ? draft.vatRate : '',
});

// A document of `kind` with one blank line. Stone starts in the main
// warehouse and goods in misc; an expense has no freight or VAT. A حواله
// مصرف starts in misc, booked to «ملزومات مصرفی», with no party, bill or
// payment.
function draftOfKind(kind: PurchaseKind, base: DraftBase): PurchaseDraft {
  switch (kind) {
    case 'stone':
      return { ...base, kind, warehouse: 'main', lines: [blankStone(1)] };
    case 'block':
      return { ...base, kind, lines: [blankBlock(1)] };
    case 'goods':
      return { ...base, kind, warehouse: 'misc', lines: [blankGoods(1)] };
    case 'expense': {
      const { freight: _freight, vatRate: _vatRate, ...common } = base;
      return { ...common, kind, lines: [blankExpense(1)] };
    }
    case 'consumption': {
      const { freight: _freight, vatRate: _vatRate, ...common } = base;
      return {
        ...common,
        personId: '',
        personName: '',
        billNumber: '',
        paid: '',
        kind,
        warehouse: 'misc',
        categoryId: SUPPLIES_CATEGORY_ID,
        lines: [blankGoods(1)],
      };
    }
  }
}

// A new stone purchase dated `date`, paid (if at all) from the default cash
// box.
export const newDraft = (date: string = todayJalali()): PurchaseDraft =>
  draftOfKind('stone', {
    personId: '',
    personName: '',
    billNumber: '',
    date,
    notes: '',
    paid: '',
    paidFrom: DEFAULT_CASH_ID,
    freight: '',
    vatRate: '',
  });

// A saved document as a draft to edit.
export const draftFromSaved = ({
  id: _id,
  number: _number,
  createdAt: _createdAt,
  updatedAt: _updatedAt,
  ...draft
}: SavedPurchase): PurchaseDraft => draft;

export const withKind = (
  draft: PurchaseDraft,
  kind: PurchaseKind
): PurchaseDraft =>
  kind === draft.kind ? draft : draftOfKind(kind, baseOf(draft));

// A stone purchase goes to main or secondary, goods (and a حواله مصرف) to
// misc or raw. The lines start over, since they name items of the old
// warehouse.
export function withWarehouse(
  draft: PurchaseDraft,
  warehouse: PurchaseWarehouseId
): PurchaseDraft {
  if (draft.kind === 'stone' && draft.warehouse !== warehouse) {
    if (warehouse === 'main' || warehouse === 'secondary') {
      return { ...draft, warehouse, lines: [blankStone(1)] };
    }
  }
  if (
    (draft.kind === 'goods' || draft.kind === 'consumption') &&
    draft.warehouse !== warehouse
  ) {
    if (warehouse === 'misc' || warehouse === 'raw') {
      return { ...draft, warehouse, lines: [blankGoods(1)] };
    }
  }
  return draft;
}

// Freight and VAT only apply to goods bought for stock, the category only
// to a حواله مصرف.
export function withFields(
  draft: PurchaseDraft,
  fields: PurchaseFields
): PurchaseDraft {
  const { freight, vatRate, categoryId, ...common } = fields;
  switch (draft.kind) {
    case 'expense':
      return { ...draft, ...common };
    case 'consumption':
      return {
        ...draft,
        ...common,
        categoryId: categoryId ?? draft.categoryId,
      };
    default:
      return {
        ...draft,
        ...common,
        freight: freight ?? draft.freight,
        vatRate: vatRate ?? draft.vatRate,
      };
  }
}

export function withNewLine(draft: PurchaseDraft): PurchaseDraft {
  const lines: PurchaseLine[] = draft.lines;
  const id = Math.max(0, ...lines.map((line) => line.id)) + 1;
  switch (draft.kind) {
    case 'stone':
      return { ...draft, lines: [...draft.lines, blankStone(id)] };
    case 'block':
      return { ...draft, lines: [...draft.lines, blankBlock(id)] };
    case 'goods':
      return { ...draft, lines: [...draft.lines, blankGoods(id)] };
    case 'expense':
      return { ...draft, lines: [...draft.lines, blankExpense(id)] };
    case 'consumption':
      return { ...draft, lines: [...draft.lines, blankGoods(id)] };
  }
}

// `draft` with `edit` applied to its lines, whatever their kind.
function mapLines(
  draft: PurchaseDraft,
  edit: <L extends PurchaseLine>(lines: L[]) => L[]
): PurchaseDraft {
  switch (draft.kind) {
    case 'stone':
      return { ...draft, lines: edit(draft.lines) };
    case 'block':
      return { ...draft, lines: edit(draft.lines) };
    case 'goods':
      return { ...draft, lines: edit(draft.lines) };
    case 'expense':
      return { ...draft, lines: edit(draft.lines) };
    case 'consumption':
      return { ...draft, lines: edit(draft.lines) };
  }
}

// The caller passes fields of the draft's own kind of line.
export const withLineChange = (
  draft: PurchaseDraft,
  id: number,
  change: Partial<PurchaseLine>
): PurchaseDraft =>
  deriveLines(
    mapLines(draft, (lines) =>
      lines.map((line) =>
        line.id === id ? ({ ...line, ...change, id } as typeof line) : line
      )
    )
  );

// Like the invoice tables, the last line can't be removed.
export const withoutLine = (draft: PurchaseDraft, id: number): PurchaseDraft =>
  mapLines(draft, (lines) =>
    lines.length > 1 ? lines.filter((line) => line.id !== id) : lines
  );

export const hasFilledLines = (draft: PurchaseDraft): boolean =>
  lineSummaries(draft).some((line) => line.filled);

// An expense without a party must be paid in full at once, so its payment
// follows its total instead of being typed.
export const isPaidInFull = (draft: PurchaseDraft): boolean =>
  draft.kind === 'expense' && !draft.personName.trim();

// The draft as it is saved and totalled.
export const settledDraft = (draft: PurchaseDraft): PurchaseDraft =>
  isPaidInFull(draft)
    ? { ...draft, paid: String(purchaseTotals(draft).total) }
    : draft;
