import type { InvoiceDateFilter } from '../../invoices/types';

export type AccountingTabId =
  | 'overview'
  | 'purchases'
  | 'money'
  | 'cheques'
  | 'treasury';

// The tabs whose list opens documents.
export type DocTabId = 'purchases' | 'money' | 'cheques';

// The tabs with a filtered, paged list. The treasury's is the statement.
export type ListTabId = DocTabId | 'treasury';

// What a document tab shows: its list, one document, a document being
// edited, or a new one.
export type DocView =
  | { mode: 'list' }
  | { mode: 'view'; id: string }
  | { mode: 'edit'; id: string }
  | { mode: 'create' };

// The filters every list has.
export interface ListFilters {
  search: string;
  // The tab's own segmented filter: a purchase kind on the purchases tab, a
  // direction on the receipts and cheques tabs. 'all' lets everything in.
  type: string;
  // A cheque status on the cheques tab; 'all' everywhere else.
  status: string;
  // A preset counted back from today, or the range dateFrom..dateTo, as on
  // the invoice list.
  date: InvoiceDateFilter;
  dateFrom: string;
  dateTo: string;
}

// Kept in the store, so a tab's view, filters and page survive switching
// tabs.
export interface NavigationSlice {
  activeTab: AccountingTabId;
  setActiveTab: (id: AccountingTabId) => void;
  views: Record<DocTabId, DocView>;
  setView: (tab: DocTabId, view: DocView) => void;
  filters: Record<ListTabId, ListFilters>;
  // Also goes back to the first page.
  setFilters: (tab: ListTabId, filters: Partial<ListFilters>) => void;
  pages: Record<ListTabId, number>;
  setPage: (tab: ListTabId, page: number) => void;
  // The money account whose statement the treasury tab shows. Opening
  // another one goes back to the statement's first page.
  statementAccountId: string;
  openStatement: (id: string) => void;
}
