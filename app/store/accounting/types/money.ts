import type { SavedInvoice } from '../../invoices/types';
import type { InvoiceSnapshot } from '../../types';
import type { ChequeDetails } from './cheques';
import type { DocSaveResult } from './index';

// A receipt brings money in from a person; a payment pays a person.
export type MoneyDirection = 'receipt' | 'payment';

// How the money moved: cash into or out of a cash box, or a bank transfer;
// a receipt can also take a cheque («چک»), and a payment can write one of
// the company's own («چک صادره») or pass on a customer's cheque it holds
// («خرج چک»).
export type MoneyMethod =
  | 'cash'
  | 'transfer'
  | 'cheque'
  | 'issuedCheque'
  | 'endorsedCheque';

// One way part of the money moved. A document can mix several, e.g. some
// cash and a transfer.
export type MoneyInstrument = {
  id: number;
  method: MoneyMethod;
  // Rials, Latin digits. A passed-on cheque's is the cheque's own.
  amount: string;
  // The cash box (cash) or bank account (transfer) the money went into or
  // came out of, or the bank account an issued cheque is drawn on; '' for a
  // received or passed-on cheque.
  accountId: string;
  // A transfer's tracking number (شماره پیگیری); '' for the others.
  reference: string;
  // What is written on a received or issued cheque.
  cheque?: ChequeDetails;
  // The cheque this line holds (`cheques`): a received or issued one once
  // the document is saved, or the received cheque a payment passes on.
  chequeId?: string;
};

// A document that writes a receipt or payment of its own: a sales invoice
// («دریافتی») or a purchase or expense («پرداخت همین الان»).
export type SourceRef = { type: 'invoice' | 'purchase'; id: string };

// What money can settle: a sales invoice (by a receipt), a purchase or
// expense (by a payment), or a person's opening balance, whose `id` is the
// person's: what they owed (by a receipt) or were owed (by a payment).
export type SettledDocRef = SourceRef | { type: 'opening'; id: string };

// How much of a receipt or payment goes to one document.
export type MoneyAllocation = SettledDocRef & { amount: string };

export type MoneyDoc = {
  id: string;
  direction: MoneyDirection;
  // From the receipt or payment series, always automatic.
  number: string;
  personId: string;
  // The person's name when the document was saved.
  personName: string;
  // Jalali y/m/d
  date: string;
  instruments: MoneyInstrument[];
  // What the money settles. Whatever the allocations leave of the total
  // stays علی‌الحساب, on the person's account.
  allocations: MoneyAllocation[];
  notes: string;
  // A document another one writes: an invoice's «دریافتی» or a purchase's
  // «پرداخت همین الان». It changes only through that document, and holds
  // nothing once its amount is cleared (documents are never deleted). null
  // for one entered on the receipts and payments tab.
  source: SourceRef | null;
  // ISO timestamps
  createdAt: string;
  updatedAt: string;
};

// What the receipt and payment form hands in. Saving adds the id, number,
// the person's name and the times.
export type MoneyDraft = Pick<
  MoneyDoc,
  'direction' | 'personId' | 'date' | 'instruments' | 'allocations' | 'notes'
>;

export interface MoneySlice {
  // Newest first
  moneyDocs: MoneyDoc[];
  // Adds a receipt or payment, or replaces `id` when editing, and posts it
  // to the ledger. Checks everything first (`moneyDocProblems`). A linked
  // document is refused: it changes through its source.
  saveMoneyDoc: (draft: MoneyDraft, id?: string) => DocSaveResult;
  // What stops `invoice` (saved over `id` when editing) as far as money is
  // concerned: the account its «دریافتی» goes to, and the receipts that
  // settle it. The invoice store asks before writing anything.
  invoiceMoneyProblems: (invoice: InvoiceSnapshot, id?: string) => string[];
  // Posts a saved invoice: a sales invoice charges its customer, and its
  // «دریافتی» becomes, or updates, its linked receipt.
  postInvoice: (invoice: SavedInvoice) => void;
}
