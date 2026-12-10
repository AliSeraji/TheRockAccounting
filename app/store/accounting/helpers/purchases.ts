import { convertToPersianDigits } from '~/lib/utils';
import type { WarehouseId } from '~/store/warehouse/types';
import type {
  ExpenseCategory,
  MoneyAccount,
  NumberSeries,
  PurchaseDraft,
  PurchaseKind,
} from '../types';
import { consumptionProblems } from './consumption';
import { lineSummaries, purchaseTotals, toNumber } from './purchaseLines';

// The series a document's number comes from, as its number reads:
// «خرید #۱۲», «هزینه #۳», «حواله مصرف #۲».
export const purchaseSeries = (kind: PurchaseKind): string =>
  kind === 'expense' ? 'هزینه' : kind === 'consumption' ? 'حواله مصرف' : 'خرید';

// The counter a new document of `kind` takes its number from.
export const numberSeries = (kind: PurchaseKind): NumberSeries =>
  kind === 'expense' || kind === 'consumption' ? kind : 'purchase';

// What a saved document's ledger entries and stock movements are filed
// under: a حواله مصرف is its own kind of document.
export const purchaseRef = (
  kind: PurchaseKind,
  id: string
): { type: 'purchase' | 'consumption'; id: string } => ({
  type: kind === 'consumption' ? 'consumption' : 'purchase',
  id,
});

// What a purchase needs to know about the rest of the app.
export interface PurchaseContext {
  moneyAccounts: MoneyAccount[];
  expenseCategories: ExpenseCategory[];
  // Which warehouses are switched on.
  enabled: Record<WarehouseId, boolean>;
  hasItem: (warehouse: WarehouseId, id: string) => boolean;
  // How much of an item a حواله مصرف may take: its stock, plus what the
  // document being edited already took.
  available: (warehouse: WarehouseId, id: string) => number;
}

// The warehouse a document brings its stock into, or a حواله مصرف takes it
// out of; none for an expense.
export const purchaseWarehouse = (draft: PurchaseDraft): WarehouseId | null => {
  switch (draft.kind) {
    case 'stone':
    case 'goods':
    case 'consumption':
      return draft.warehouse;
    case 'block':
      return 'block';
    case 'expense':
      return null;
  }
};

const row = (index: number) => `ردیف ${convertToPersianDigits(index + 1)}`;

// What is wrong with each filled line. Row numbers match the table on
// screen, blank rows included.
function lineProblems(
  draft: PurchaseDraft,
  context: PurchaseContext
): string[] {
  const problems: string[] = [];
  const warehouse = purchaseWarehouse(draft);
  const isLinked = (stockId: string) =>
    warehouse !== null && !!stockId && context.hasItem(warehouse, stockId);
  lineSummaries(draft).forEach(({ filled, amount }, index) => {
    if (!filled) return;
    switch (draft.kind) {
      case 'stone':
      case 'goods': {
        const { stockId, quantity } = draft.lines[index];
        if (!isLinked(stockId)) {
          problems.push(`${row(index)} به کالایی از انبار وصل نیست`);
        }
        if (toNumber(quantity) <= 0 || amount <= 0) {
          problems.push(`مقدار یا بهای ${row(index)} کامل نیست`);
        }
        break;
      }
      // Its price comes with the item and may be zero.
      case 'consumption': {
        const { stockId, quantity } = draft.lines[index];
        if (!isLinked(stockId)) {
          problems.push(`${row(index)} به کالایی از انبار وصل نیست`);
        }
        if (toNumber(quantity) <= 0) {
          problems.push(`مقدار ${row(index)} وارد نشده است`);
        }
        break;
      }
      case 'block':
        if (!draft.lines[index].name.trim()) {
          problems.push(`نوع کوپ ${row(index)} وارد نشده است`);
        }
        if (amount <= 0) {
          problems.push(`ابعاد یا بهای ${row(index)} کامل نیست`);
        }
        break;
      case 'expense': {
        const { categoryId } = draft.lines[index];
        const known = context.expenseCategories.some(
          (c) => c.id === categoryId
        );
        if (!known) {
          problems.push(`دسته هزینه ${row(index)} انتخاب نشده است`);
        }
        if (amount <= 0) problems.push(`مبلغ ${row(index)} وارد نشده است`);
        break;
      }
    }
  });
  return problems;
}

// What stops `draft` from being saved, worded for the error dialog. Empty
// when it can be saved.
export function purchaseProblems(
  draft: PurchaseDraft,
  context: PurchaseContext
): string[] {
  const problems: string[] = [];
  const hasParty = draft.personName.trim() !== '';

  if (!draft.date) problems.push('تاریخ سند انتخاب نشده است');
  const needsParty = draft.kind !== 'expense' && draft.kind !== 'consumption';
  if (needsParty && !hasParty) {
    problems.push('تامین‌کننده وارد نشده است');
  }
  const warehouse = purchaseWarehouse(draft);
  if (warehouse && !context.enabled[warehouse]) {
    problems.push(
      draft.kind === 'consumption'
        ? 'انبار حواله غیرفعال است'
        : 'انبار مقصد غیرفعال است'
    );
  }

  if (!lineSummaries(draft).some((line) => line.filled)) {
    problems.push('هیچ ردیفی در سند وارد نشده است');
  }
  problems.push(...lineProblems(draft, context));
  if (draft.kind === 'consumption') {
    problems.push(...consumptionProblems(draft, context));
  }

  const { total, paid } = purchaseTotals(draft);
  if (paid > total) problems.push('مبلغ پرداخت بیشتر از جمع سند است');
  if (draft.kind === 'expense' && !hasParty && paid !== total) {
    problems.push('هزینه بدون طرف حساب باید همین الان کامل پرداخت شود');
  }
  if (paid > 0) {
    const account = context.moneyAccounts.find((a) => a.id === draft.paidFrom);
    if (!account) problems.push('حساب پرداخت انتخاب نشده است');
    else if (!account.isActive) problems.push('حساب پرداخت غیرفعال است');
  }
  return problems;
}
