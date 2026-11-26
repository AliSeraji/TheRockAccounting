import type { StateCreator } from 'zustand';
import { restate } from '~/lib/ledger';
import { can } from '~/lib/permissions';
import type {
  MovementsSlice,
  StockChange,
  StockDocumentRef,
  StockDocumentType,
  StockMovement,
  StockMovementReason,
  WarehouseId,
  WarehouseStore,
} from '../types';
import {
  QUANTITY_DECIMALS,
  formatQuantity,
  makeMovement,
  parseQuantity,
  stockOf,
  withStoneQuantity,
} from '../helpers';

// The state change that sets one item's stock.
const withStock = (
  state: WarehouseStore,
  warehouse: WarehouseId,
  id: string,
  stock: string,
  date: string
): Partial<WarehouseStore> => {
  const update = <T extends { id: string }>(items: T[], change: (i: T) => T) =>
    items.map((i) => (i.id === id ? change(i) : i));
  switch (warehouse) {
    case 'main':
    case 'secondary':
      return {
        stones: {
          ...state.stones,
          [warehouse]: update(state.stones[warehouse], (i) =>
            withStoneQuantity(i, stock, date)
          ),
        },
      };
    case 'block':
      return {
        blocks: update(state.blocks, (i) => ({ ...i, volume: stock, date })),
      };
    case 'misc':
      return {
        misc: update(state.misc, (i) => ({ ...i, quantity: stock, date })),
      };
    case 'raw':
      return {
        raw: update(state.raw, (i) => ({ ...i, quantity: stock, date })),
      };
  }
};

// What each document's own movements are logged as.
const DOCUMENT_REASON: Record<StockDocumentType, StockMovementReason> = {
  invoice: 'sale',
  purchase: 'purchase',
  opening: 'opening',
  consumption: 'consumption',
};

// What a document's movements have changed, one entry per movement.
const heldBy = (
  movements: StockMovement[],
  { type, id }: StockDocumentRef
): StockChange[] =>
  movements
    .filter(({ ref }) => ref?.type === type && ref.id === id)
    .map(({ warehouse, itemId, delta }) => ({
      warehouse,
      itemId,
      delta: parseQuantity(delta),
    }));

// How `restate` compares a document's stock: per item, to stored precision.
const STOCK_LINES = {
  keyOf: ({ warehouse, itemId }: StockChange) => `${warehouse}/${itemId}`,
  amountOf: ({ delta }: StockChange) => delta,
  decimals: QUANTITY_DECIMALS,
};

// The stock log. Each action that changes stock appends its movements in the
// same `set()` that updates the stored stock.
export const createMovementsSlice: StateCreator<
  WarehouseStore,
  [],
  [],
  MovementsSlice
> = (set) => ({
  movements: [],
  adjustStock: (warehouse, id, stock, note) =>
    set((state) => {
      if (!can('adjustStock') || !state.enabled[warehouse]) return {};
      const current = stockOf(state, warehouse, id);
      if (current === undefined) return {};
      const delta = formatQuantity(stock - parseQuantity(current));
      if (delta === '0') return {};

      const date = new Date().toISOString();
      const movement = makeMovement(
        { itemId: id, warehouse, delta, reason: 'adjustment', ref: null, note },
        date
      );
      return {
        ...withStock(state, warehouse, id, formatQuantity(stock), date),
        movements: [...state.movements, movement],
      };
    }),
  setDocumentStock: (ref, changes) =>
    set((state) => {
      // A deleted item has no stock to return or take.
      const exists = ({ warehouse, itemId }: StockChange) =>
        stockOf(state, warehouse, itemId) !== undefined;
      const restated = restate(
        heldBy(state.movements, ref).filter(exists),
        changes.filter(exists),
        STOCK_LINES
      );
      if (!restated) return {};

      const date = new Date().toISOString();
      const logged = [
        ...restated.reversals.map(({ line, amount }) => ({
          ...line,
          delta: amount,
          reason: 'reversal' as const,
        })),
        ...restated.postings.map((change) => ({
          ...change,
          reason: DOCUMENT_REASON[ref.type],
        })),
      ].map(({ warehouse, itemId, delta, reason }) =>
        makeMovement(
          {
            itemId,
            warehouse,
            delta: formatQuantity(delta),
            reason,
            ref: { type: ref.type, id: ref.id },
            note: '',
          },
          date
        )
      );

      // Each change builds on the last, so an item on two rows loses both.
      let next = state;
      for (const { warehouse, itemId, delta } of logged) {
        const current = parseQuantity(stockOf(next, warehouse, itemId) ?? '');
        const stock = formatQuantity(current + parseQuantity(delta));
        next = { ...next, ...withStock(next, warehouse, itemId, stock, date) };
      }

      const { stones, blocks, misc, raw } = next;
      return {
        stones,
        blocks,
        misc,
        raw,
        movements: [...state.movements, ...logged],
      };
    }),
});
