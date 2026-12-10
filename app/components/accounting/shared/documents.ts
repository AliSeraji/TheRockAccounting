import { convertToPersianDigits } from '~/lib/utils';
import {
  invoiceTitle,
  purchaseTitle,
} from '~/store/accounting/helpers/allocations';
import { findChequeStep } from '~/store/accounting/helpers/cheques';
import type { SavedInvoice } from '~/store/invoices/types';
import type {
  Cheque,
  ChequeDirection,
  ChequeMove,
  DocRef,
  DocType,
  MoneyDoc,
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

// What a cheque's move is called before the cheque's serial, e.g. «وصول چک
// ۸۸۲۱۰۴».
export const STEP_TITLES: Record<
  ChequeDirection,
  Record<ChequeMove, string>
> = {
  received: {
    deposit: 'واگذاری چک',
    clear: 'وصول چک',
    bounce: 'برگشت چک',
    return: 'عودت چک',
  },
  issued: {
    deposit: 'واگذاری چک',
    clear: 'پاس شدن چک',
    bounce: 'برگشت چک',
    return: 'عودت چک',
  },
};

// The saved documents a title is looked up in. Later phases add theirs.
export interface DocumentLookup {
  invoices: SavedInvoice[];
  purchases: SavedPurchase[];
  transfers: MoneyTransfer[];
  moneyDocs: MoneyDoc[];
  cheques: Cheque[];
}

// The document a linked receipt or payment came from, e.g. «فاکتور #۱۱۷۰»
// or «خرید #۳۸»; '' for one entered on the receipts and payments tab.
export function sourceTitle(
  doc: MoneyDoc,
  { invoices, purchases }: Pick<DocumentLookup, 'invoices' | 'purchases'>
): string {
  const { source } = doc;
  if (!source) return '';
  if (source.type === 'invoice') {
    const invoice = invoices.find((saved) => saved.id === source.id);
    return invoice ? invoiceTitle(invoice.data.invoiceNumber) : 'فاکتور';
  }
  const purchase = purchases.find((saved) => saved.id === source.id);
  return purchase ? purchaseTitle(purchase.kind, purchase.number) : 'خرید';
}

// A document's kind and number as the accounting pages show it, e.g.
// «خرید #۱۲», «هزینه #۳», «حواله مصرف #۲» or «انتقال #۴», and a cheque's
// move with its serial, e.g. «وصول چک ۸۸۲۱۰۴». A document without a
// number, or one not found, is named by its kind.
export function documentTitle(ref: DocRef, lookup: DocumentLookup): string {
  if (ref.type === 'chequeStep') {
    const found = findChequeStep(lookup.cheques, ref.id);
    if (found) {
      const { cheque, step } = found;
      return `${STEP_TITLES[cheque.direction][step.move]} ${convertToPersianDigits(cheque.serial)}`;
    }
  }
  let series = DOC_TYPE_LABELS[ref.type];
  let number: string | undefined;
  if (ref.type === 'invoice') {
    number = lookup.invoices.find((saved) => saved.id === ref.id)?.data
      .invoiceNumber;
  } else if (ref.type === 'purchase' || ref.type === 'consumption') {
    // A حواله مصرف is kept with the purchases.
    const purchase = lookup.purchases.find((saved) => saved.id === ref.id);
    if (purchase) {
      series = purchaseSeries(purchase.kind);
      number = purchase.number;
    }
  } else if (ref.type === 'transfer') {
    number = lookup.transfers.find((saved) => saved.id === ref.id)?.number;
  } else if (ref.type === 'receipt' || ref.type === 'payment') {
    number = lookup.moneyDocs.find((saved) => saved.id === ref.id)?.number;
  }
  return number ? `${series} #${convertToPersianDigits(number)}` : series;
}
