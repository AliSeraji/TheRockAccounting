import type { StateCreator } from 'zustand';
import type {
  AccountingStore,
  PurchaseDraft,
  PurchaseDraftSlice,
} from '../types';
import {
  draftFromSaved,
  newDraft,
  withFields,
  withKind,
  withLineChange,
  withNewLine,
  withoutLine,
  withWarehouse,
} from '../helpers/purchaseDraft';

export const createPurchaseDraftSlice: StateCreator<
  AccountingStore,
  [],
  [],
  PurchaseDraftSlice
> = (set) => {
  const edit = (change: (draft: PurchaseDraft) => PurchaseDraft) =>
    set((state) => ({ draft: change(state.draft), draftTouched: true }));

  return {
    // Undated until startDraft, so the server and the browser agree.
    draft: newDraft(''),
    draftTouched: false,
    startDraft: (kind) =>
      set({
        draft: kind ? withKind(newDraft(), kind) : newDraft(),
        draftTouched: false,
      }),
    loadDraft: (saved) =>
      set({ draft: draftFromSaved(saved), draftTouched: false }),
    setDraftKind: (kind) => edit((draft) => withKind(draft, kind)),
    setDraftWarehouse: (warehouse) =>
      edit((draft) => withWarehouse(draft, warehouse)),
    setDraftFields: (fields) => edit((draft) => withFields(draft, fields)),
    setDraftPerson: (personName, personId = '') =>
      edit((draft) => ({ ...draft, personName, personId })),
    addDraftLine: () => edit(withNewLine),
    updateDraftLine: (id, change) =>
      edit((draft) => withLineChange(draft, id, change)),
    removeDraftLine: (id) => edit((draft) => withoutLine(draft, id)),
  };
};
