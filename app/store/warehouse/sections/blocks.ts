import type { StateCreator } from 'zustand';
import type { BlockItem, BlocksSlice, WarehouseStore } from '../types';
import { newId } from '~/lib/id';

export const emptyBlock: BlockItem = {
  id: '',
  code: '',
  name: '',
  length: '',
  width: '',
  height: '',
  weight: '',
  volume: '',
  price: '',
  partnerPrice: '',
  notes: '',
  date: '',
};

export const createBlocksSlice: StateCreator<
  WarehouseStore,
  [],
  [],
  BlocksSlice
> = (set) => ({
  blocks: [],
  addBlock: (item) => {
    const id = newId();
    set((state) => ({
      blocks: [...state.blocks, { ...item, id, volume: '0' }],
    }));
    return id;
  },
  updateBlock: (id, item) =>
    set((state) => ({
      blocks: state.blocks.map((i) =>
        i.id === id ? { ...item, volume: i.volume } : i
      ),
    })),
  removeBlock: (id) =>
    set((state) => ({ blocks: state.blocks.filter((i) => i.id !== id) })),
});
