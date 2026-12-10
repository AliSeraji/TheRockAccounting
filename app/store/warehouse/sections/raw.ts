import type { StateCreator } from 'zustand';
import type { RawItem, RawSlice, WarehouseStore } from '../types';
import { newId } from '~/lib/id';

export const emptyRaw: RawItem = {
  id: '',
  code: '',
  description: '',
  unit: '',
  quantity: '',
  purchasePrice: '',
  notes: '',
  date: '',
};

export const createRawSlice: StateCreator<WarehouseStore, [], [], RawSlice> = (
  set
) => ({
  raw: [],
  addRaw: (item) => {
    const id = newId();
    set((state) => ({ raw: [...state.raw, { ...item, id, quantity: '0' }] }));
    return id;
  },
  updateRaw: (id, item) =>
    set((state) => ({
      raw: state.raw.map((i) =>
        i.id === id ? { ...item, quantity: i.quantity } : i
      ),
    })),
  removeRaw: (id) =>
    set((state) => ({ raw: state.raw.filter((i) => i.id !== id) })),
});
