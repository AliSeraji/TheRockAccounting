import type { StateCreator } from 'zustand';
import type { AccountingStore, LedgerSlice } from '../types';
import { entriesToPost } from '../helpers/ledger';

// The money ledger. Documents saved by this store post their entries in the
// same set() that saves them (with `entriesToPost`). `postDocument` is for
// documents kept elsewhere, such as invoices.
export const createLedgerSlice: StateCreator<
  AccountingStore,
  [],
  [],
  LedgerSlice
> = (set, get) => ({
  entries: [],
  postDocument: (ref, date, lines) => {
    const added = entriesToPost(get().entries, ref, date, lines);
    if (added === null) return false;
    if (added.length > 0) {
      set((state) => ({ entries: [...state.entries, ...added] }));
    }
    return true;
  },
});
