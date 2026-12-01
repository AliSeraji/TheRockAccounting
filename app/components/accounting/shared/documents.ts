import { convertToPersianDigits } from '~/lib/utils';
import type {
  DocRef,
  DocType,
  MoneyTransfer,
  SavedPurchase,
} from '~/store/accounting/types';
import { purchaseSeries } from '../purchases/common';

// What each kind of document is called before its number.
export const DOC_TYPE_LABELS: Record<DocType, string> = {
  invoice: 'فاکتور',
  purchase: 'خرید',
  receipt: 'دریافت',
  payment: 'پرداخت',
  chequeStep: 'چک',
  transfer: 'انتقال',
  opening: 'افتتاحیه',
  consumption: 'حواله مصرف',
};

// The saved documents a title is looked up in. Later phases add theirs.
export interface DocumentLookup {
  purchases: SavedPurchase[];
  transfers: MoneyTransfer[];
}

// A document's kind and number as the accounting pages show it, e.g.
// «خرید #۱۲», «هزینه #۳» or «انتقال #۴». A document without a number, or one
// not found, is named by its kind.
export function documentTitle(ref: DocRef, lookup: DocumentLookup): string {
  let series = DOC_TYPE_LABELS[ref.type];
  let number: string | undefined;
  if (ref.type === 'purchase') {
    const purchase = lookup.purchases.find((saved) => saved.id === ref.id);
    if (purchase) {
      series = purchaseSeries(purchase.kind);
      number = purchase.number;
    }
  } else if (ref.type === 'transfer') {
    number = lookup.transfers.find((saved) => saved.id === ref.id)?.number;
  }
  return number ? `${series} #${convertToPersianDigits(number)}` : series;
}
