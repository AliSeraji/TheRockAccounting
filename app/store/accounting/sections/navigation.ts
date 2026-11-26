import type { StateCreator } from 'zustand';
import type { AccountingStore, NavigationSlice } from '../types';

export const createNavigationSlice: StateCreator<
  AccountingStore,
  [],
  [],
  NavigationSlice
> = (set) => ({
  activeTab: 'overview',
  setActiveTab: (id) => set({ activeTab: id }),
});
