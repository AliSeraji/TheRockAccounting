import type { StateCreator } from 'zustand';
import type { MiscItem, MiscSlice, WarehouseStore } from '../types';
import { newId } from '~/lib/id';

export const emptyMisc: MiscItem = {
  id: '',
  code: '',
  description: '',
  unit: '',
  quantity: '',
  price: '',
  partnerPrice: '',
  notes: '',
  date: '',
};

export const createMiscSlice: StateCreator<
  WarehouseStore,
  [],
  [],
  MiscSlice
> = (set) => ({
  misc: [],
  addMisc: (item) => {
    const id = newId();
    set((state) => ({
      misc: [...state.misc, { ...item, id, quantity: '0' }],
    }));
    return id;
  },
  updateMisc: (id, item) =>
    set((state) => ({
      misc: state.misc.map((i) =>
        i.id === id ? { ...item, quantity: i.quantity } : i
      ),
    })),
  removeMisc: (id) =>
    set((state) => ({ misc: state.misc.filter((i) => i.id !== id) })),
});
