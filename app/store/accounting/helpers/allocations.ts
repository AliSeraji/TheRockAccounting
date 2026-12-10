import { jalaliKey } from '~/lib/jalali';
import { convertToPersianDigits, formatRialAmount } from '~/lib/utils';
import { invoiceTotal, isSalesInvoice } from '../../invoices/helpers';
import type { SavedInvoice } from '../../invoices/types';
import type {
  MoneyAllocation,
  MoneyDirection,
  MoneyDoc,
  OpeningBalances,
  PurchaseKind,
  SavedPurchase,
  SettledDocRef,
} from '../types';
import { formatAmount, parseAmount, roundAmount } from './ledger';
import { OPENING_TITLE, openingAmount } from './opening';
import { purchaseTotals } from './purchaseLines';
import { purchaseSeries } from './purchases';

export const sameDocRef = (a: SettledDocRef, b: SettledDocRef): boolean =>
  a.type === b.type && a.id === b.id;

// Whether `doc` is the receipt or payment `target` writes for itself.
export const isLinkedTo = (doc: MoneyDoc, target: SettledDocRef): boolean =>
  doc.source !== null && sameDocRef(doc.source, target);

// What the receipts or payments in `docs` settle of `target`.
export function allocatedTo(docs: MoneyDoc[], target: SettledDocRef): number {
  let sum = 0;
  for (const doc of docs) {
    for (const allocation of doc.allocations) {
      if (sameDocRef(allocation, target)) sum += parseAmount(allocation.amount);
    }
  }
  return roundAmount(sum);
}

// A Jalali date as a sortable number; an unreadable one sorts first.
const dayOf = (date: string): number => jalaliKey(date) ?? 0;

// A receipt or payment that settles a document, and how much of it.
export type SettlingDoc = { doc: MoneyDoc; amount: number };

// The receipts or payments in `docs` that settle `target`, oldest first.
export function settlingDocs(
  docs: MoneyDoc[],
  target: SettledDocRef
): SettlingDoc[] {
  return docs
    .map((doc) => ({ doc, amount: allocatedTo([doc], target) }))
    .filter((settling) => settling.amount > 0)
    .sort(
      (a, b) =>
        dayOf(a.doc.date) - dayOf(b.doc.date) ||
        a.doc.createdAt.localeCompare(b.doc.createdAt)
    );
}

// What a purchase or expense has been paid and still owes. Payments settle
// a document with a party; an expense without one pays itself in full. A
// حواله مصرف pays and owes no one.
export function purchaseSettlement(
  purchase: SavedPurchase,
  moneyDocs: MoneyDoc[]
): { paid: number; remaining: number } {
  if (purchase.kind === 'consumption') return { paid: 0, remaining: 0 };
  const { total, paid } = purchaseTotals(purchase);
  const settled = purchase.personId
    ? allocatedTo(moneyDocs, { type: 'purchase', id: purchase.id })
    : roundAmount(paid);
  return { paid: settled, remaining: roundAmount(total - settled) };
}

// What a sales invoice charges, what its «دریافتی» and later receipts have
// settled, and what it still owes. A pre-invoice owes nothing.
export function invoiceSettlement(
  invoice: SavedInvoice,
  moneyDocs: MoneyDoc[]
): { total: number; received: number; remaining: number } {
  const total = invoiceTotal(invoice);
  const received = allocatedTo(moneyDocs, { type: 'invoice', id: invoice.id });
  const remaining = isSalesInvoice(invoice) ? roundAmount(total - received) : 0;
  return { total, received, remaining };
}

export const invoiceTitle = (number: string): string =>
  `فاکتور #${convertToPersianDigits(number)}`;

export const purchaseTitle = (kind: PurchaseKind, number: string): string =>
  `${purchaseSeries(kind)} #${convertToPersianDigits(number)}`;

// A document money can settle: what it charges, and what the receipts or
// payments not being edited have left of it.
export type SettleableDoc = {
  ref: SettledDocRef;
  // «فاکتور #۱۱۸۲», «خرید #۳۸», «هزینه #۳»
  title: string;
  date: string;
  total: number;
  remaining: number;
};

export interface SettleSources {
  invoices: SavedInvoice[];
  purchases: SavedPurchase[];
  moneyDocs: MoneyDoc[];
  opening: OpeningBalances | null;
}

type Candidate = Omit<SettleableDoc, 'remaining'> & { createdAt: string };

// What `personId` can settle: what they owed in the opening balances and
// their sales invoices by a receipt, or what they were owed and their
// purchases and expenses by a payment. Oldest first, by date and then by
// when each was saved, as allocation fills them. `exceptId` is the receipt
// or payment being edited: its own allocations don't count as settled.
export function settleableDocs(
  direction: MoneyDirection,
  personId: string,
  { invoices, purchases, moneyDocs, opening }: SettleSources,
  exceptId?: string
): SettleableDoc[] {
  const others = moneyDocs.filter((doc) => doc.id !== exceptId);
  const owed =
    (direction === 'receipt' ? 1 : -1) * openingAmount(opening, personId);
  const fromOpening: Candidate[] =
    opening && owed > 0
      ? [
          {
            ref: { type: 'opening', id: personId },
            title: OPENING_TITLE,
            date: opening.date,
            total: roundAmount(owed),
            createdAt: opening.createdAt,
          },
        ]
      : [];
  const fromDocs: Candidate[] =
    direction === 'receipt'
      ? invoices
          .filter(
            (invoice) =>
              isSalesInvoice(invoice) && invoice.data.customerId === personId
          )
          .map((invoice) => ({
            ref: { type: 'invoice', id: invoice.id } as const,
            title: invoiceTitle(invoice.data.invoiceNumber),
            date: invoice.data.invoiceDate,
            total: invoiceTotal(invoice),
            createdAt: invoice.createdAt,
          }))
      : purchases
          .filter((purchase) => purchase.personId === personId)
          .map((purchase) => ({
            ref: { type: 'purchase', id: purchase.id } as const,
            title: purchaseTitle(purchase.kind, purchase.number),
            date: purchase.date,
            total: roundAmount(purchaseTotals(purchase).total),
            createdAt: purchase.createdAt,
          }));
  return [...fromOpening, ...fromDocs]
    .sort(
      (a, b) =>
        dayOf(a.date) - dayOf(b.date) || a.createdAt.localeCompare(b.createdAt)
    )
    .map(({ createdAt, ...doc }) => ({
      ...doc,
      remaining: roundAmount(doc.total - allocatedTo(others, doc.ref)),
    }));
}

// Spreads `amount` over the documents that still owe something, oldest
// first, or `first` before the others (a receipt recorded from an invoice
// pays that invoice first). Whatever is left over stays on the person's
// account.
export function autoAllocate(
  amount: number,
  docs: SettleableDoc[],
  first?: SettledDocRef
): MoneyAllocation[] {
  const ordered = first
    ? [
        ...docs.filter((doc) => sameDocRef(doc.ref, first)),
        ...docs.filter((doc) => !sameDocRef(doc.ref, first)),
      ]
    : docs;
  let left = roundAmount(amount);
  const allocations: MoneyAllocation[] = [];
  for (const doc of ordered) {
    if (left <= 0) break;
    const share = Math.min(left, doc.remaining);
    if (share <= 0) continue;
    allocations.push({ ...doc.ref, amount: formatAmount(share) });
    left = roundAmount(left - share);
  }
  return allocations;
}

const MONEY_PLURAL: Record<MoneyDirection, string> = {
  receipt: 'دریافت‌های',
  payment: 'پرداخت‌های',
};

// What stops a document that receipts or payments settle from changing:
// its total dropping below what they settled, another person, or an
// invoice becoming a pre-invoice, which owes nothing. Its own linked
// receipt or payment doesn't count: saving the document rewrites it.
export function settledDocProblems(
  target: SettledDocRef,
  change: { title: string; total: number; personId: string; isDebt: boolean },
  moneyDocs: MoneyDoc[],
  direction: MoneyDirection
): string[] {
  const others = moneyDocs.filter((doc) => !isLinkedTo(doc, target));
  const settled = allocatedTo(others, target);
  if (settled <= 0) return [];
  const holders = others.filter((doc) =>
    doc.allocations.some(
      (allocation) =>
        sameDocRef(allocation, target) && parseAmount(allocation.amount) > 0
    )
  );
  const money = MONEY_PLURAL[direction];
  const problems: string[] = [];
  if (!change.isDebt) {
    problems.push(
      `${change.title} با ${money} ثبت‌شده تسویه شده و نمی‌تواند پیش‌فاکتور شود`
    );
  }
  if (holders.some((doc) => doc.personId !== change.personId)) {
    problems.push(
      `${change.title} با ${money} ثبت‌شده تسویه شده و طرف حساب آن تغییر نمی‌کند`
    );
  }
  if (roundAmount(change.total) < settled) {
    const amount = formatRialAmount(convertToPersianDigits(String(settled)));
    problems.push(
      `جمع ${change.title} از ${money} ثبت‌شده برای آن (${amount} ریال) کمتر می‌شود`
    );
  }
  return problems;
}
