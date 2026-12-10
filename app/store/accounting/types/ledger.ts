import type { WarehouseId } from '../../warehouse/types';

// Where an amount sits.
export type LedgerAccount =
  // A cash box or bank account (MoneyAccount id).
  | { kind: 'money'; id: string }
  // A customer, supplier or employee (Customer id): + they owe us, − we owe
  // them.
  | { kind: 'person'; id: string }
  // An expense category.
  | { kind: 'expense'; id: string }
  // Goods bought into a warehouse, at cost.
  | { kind: 'inventory'; id: WarehouseId }
  // Customers' cheques the company holds, and its own not yet cashed.
  | { kind: 'chequesReceived' }
  | { kind: 'chequesIssued' }
  // What sales invoices charged.
  | { kind: 'sales' }
  // The other side of the opening balances.
  | { kind: 'opening' };

export type DocType =
  | 'invoice'
  | 'purchase'
  | 'receipt'
  | 'payment'
  | 'chequeStep'
  | 'transfer'
  | 'opening'
  | 'consumption';

// The document an entry belongs to.
export type DocRef = { type: DocType; id: string };

// One amount on one account. Entries are only ever appended, never edited or
// deleted. An account's balance is the sum of its entries' deltas, and each
// document's entries sum to zero.
export type LedgerEntry = {
  id: string;
  account: LedgerAccount;
  // Signed decimal string in rials: + debit, − credit.
  delta: string;
  ref: DocRef;
  // Cancels what an earlier version of the document wrote.
  reversal: boolean;
  note: string;
  // The document's date, Jalali y/m/d like `invoiceDate`. Reports go by it.
  date: string;
  // ISO timestamp of when the entry was written.
  postedAt: string;
};

// One line a document posts. A document's lines must sum to zero.
export type LedgerLine = {
  account: LedgerAccount;
  amount: number;
  note?: string;
};

export interface LedgerSlice {
  // Oldest first.
  entries: LedgerEntry[];
  // Makes document `ref` hold `lines`, dated `date`. Lines that don't sum to
  // zero are refused: false, and nothing is written. Nothing is written
  // either when the document already holds the same amounts on that date.
  // Otherwise everything it held is reversed and `lines` are appended.
  postDocument: (ref: DocRef, date: string, lines: LedgerLine[]) => boolean;
}
