// The accounting page's store. Like the warehouse store, it is sliced: each
// sections/*.ts file adds one slice, and AccountingStore is their
// intersection. Phase 2 of .claude/plans/accounting-page.md adds the ledger,
// treasury, categories, numbering and the per-tab views.

export type AccountingTabId =
  | 'overview'
  | 'purchases'
  | 'money'
  | 'cheques'
  | 'treasury';

export interface NavigationSlice {
  activeTab: AccountingTabId;
  setActiveTab: (id: AccountingTabId) => void;
}

export type AccountingStore = NavigationSlice;
