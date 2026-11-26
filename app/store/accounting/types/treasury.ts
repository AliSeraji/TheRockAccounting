import type { DocSaveResult } from './index';

export type MoneyAccountKind = 'cash' | 'bank';

// A cash box, or one of the company's existing bank accounts. Its balance
// comes only from documents, never from a typed-in figure.
export type MoneyAccount = {
  id: string;
  // Fixed once the account is created.
  kind: MoneyAccountKind;
  // What pickers show, e.g. «صندوق اصلی» or «ملت جاری».
  name: string;
  // The rest describe a bank account and stay '' for a cash box. The branch,
  // card number and IBAN are optional.
  bank: string;
  branch: string;
  accountNumber: string;
  cardNumber: string;
  iban: string;
  // An account is never deleted, only deactivated.
  isActive: boolean;
};

// Money moved between two of the company's own accounts, e.g. cash taken to
// the bank.
export type MoneyTransfer = {
  id: string;
  number: string;
  fromId: string;
  toId: string;
  amount: string;
  // Jalali y/m/d
  date: string;
  note: string;
  // ISO timestamps
  createdAt: string;
  updatedAt: string;
};

// What the transfer form hands in. Saving adds the id, number and times.
export type TransferDraft = Pick<
  MoneyTransfer,
  'fromId' | 'toId' | 'amount' | 'date' | 'note'
>;

export interface TreasurySlice {
  moneyAccounts: MoneyAccount[];
  // Newest first
  transfers: MoneyTransfer[];
  // Returns the new account's id.
  addMoneyAccount: (account: MoneyAccount) => string;
  // Keeps the account's kind and active flag.
  updateMoneyAccount: (id: string, account: MoneyAccount) => void;
  // The default cash box always stays active.
  setMoneyAccountActive: (id: string, active: boolean) => void;
  // Adds a transfer, or replaces transfer `id` when editing, and posts it to
  // the ledger. A new transfer takes the next number of its series.
  saveTransfer: (draft: TransferDraft, id?: string) => DocSaveResult;
}

export type ExpenseCategory = { id: string; name: string; isActive: boolean };

export interface CategoriesSlice {
  expenseCategories: ExpenseCategory[];
  // Returns the new category's id, or null when the name is blank or taken.
  addExpenseCategory: (name: string) => string | null;
  // False when the name is blank or taken by another category.
  renameExpenseCategory: (id: string, name: string) => boolean;
  // A category is never deleted, only deactivated.
  setExpenseCategoryActive: (id: string, active: boolean) => void;
}
