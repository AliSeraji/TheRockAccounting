import type { StateCreator } from 'zustand';
import type { AccountingStore, ListFilters, NavigationSlice } from '../types';
import { DEFAULT_CASH_ID } from '../helpers/treasury';

const NO_FILTERS: ListFilters = {
  search: '',
  type: 'all',
  status: 'all',
  date: 'all',
  dateFrom: '',
  dateTo: '',
};

export const createNavigationSlice: StateCreator<
  AccountingStore,
  [],
  [],
  NavigationSlice
> = (set) => ({
  activeTab: 'overview',
  setActiveTab: (id) => set({ activeTab: id }),

  views: {
    purchases: { mode: 'list' },
    money: { mode: 'list' },
    cheques: { mode: 'list' },
  },
  setView: (tab, view) =>
    set((state) => ({ views: { ...state.views, [tab]: view } })),

  filters: {
    purchases: NO_FILTERS,
    money: NO_FILTERS,
    // The cheques tab shows one direction at a time, received first.
    cheques: { ...NO_FILTERS, type: 'received' },
    treasury: NO_FILTERS,
  },
  setFilters: (tab, filters) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [tab]: { ...state.filters[tab], ...filters },
      },
      pages: { ...state.pages, [tab]: 1 },
    })),

  pages: { purchases: 1, money: 1, cheques: 1, treasury: 1 },
  setPage: (tab, page) =>
    set((state) => ({ pages: { ...state.pages, [tab]: page } })),

  statementAccountId: DEFAULT_CASH_ID,
  openStatement: (id) =>
    set((state) => ({
      statementAccountId: id,
      pages: { ...state.pages, treasury: 1 },
    })),
});
