import { create } from 'zustand';
import type { AccountingStore } from './types';
import { createNavigationSlice } from './sections/navigation';

export const useAccountingStore = create<AccountingStore>()((...state) => ({
  ...createNavigationSlice(...state),
}));
