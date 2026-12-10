// The accounting page's store. Like the warehouse store, it is sliced: each
// sections/*.ts file adds one slice, and AccountingStore is their
// intersection. The design is in .claude/plans/accounting-page.md.
import type { ChequesSlice } from './cheques';
import type { LedgerSlice } from './ledger';
import type { MoneySlice } from './money';
import type { NavigationSlice } from './navigation';
import type { OpeningSlice } from './opening';
import type { PurchaseDraftSlice, PurchasesSlice } from './purchases';
import type { CategoriesSlice, TreasurySlice } from './treasury';

export type * from './cheques';
export type * from './ledger';
export type * from './money';
export type * from './navigation';
export type * from './opening';
export type * from './purchases';
export type * from './treasury';

// Each series numbers its documents from 1. Expenses are purchases, but keep
// their own series.
export type NumberSeries =
  | 'purchase'
  | 'expense'
  | 'receipt'
  | 'payment'
  | 'transfer'
  | 'consumption';

export interface NumberingSlice {
  // The next number each series gives out.
  counters: Record<NumberSeries, number>;
}

// What saving a document returns: its id and number, or why it was refused.
export type DocSaveResult =
  | { ok: true; id: string; number: string }
  | { ok: false; problems: string[] };

export type AccountingStore = LedgerSlice &
  TreasurySlice &
  CategoriesSlice &
  NumberingSlice &
  NavigationSlice &
  PurchasesSlice &
  PurchaseDraftSlice &
  MoneySlice &
  ChequesSlice &
  OpeningSlice;
