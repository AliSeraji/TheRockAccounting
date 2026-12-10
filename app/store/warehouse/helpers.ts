import { newId } from '~/lib/id';
import { convertToPersianDigits } from '~/lib/utils';
import type {
  BlockItem,
  StockDocumentRef,
  StockMovement,
  StoneStockItem,
  StoneWarehouseId,
  WarehouseId,
  WarehouseStore,
} from './types';

// Invoices depend on the main warehouse, so it can never be switched off.
export const canBeDisabled = (id: WarehouseId): boolean => id !== 'main';

// Stock can only move between the main and secondary warehouses.
export const TRANSFER_TARGET: Record<StoneWarehouseId, StoneWarehouseId> = {
  main: 'secondary',
  secondary: 'main',
};

export const calcStoneArea = ({
  length,
  width,
  quantity,
}: Pick<StoneStockItem, 'length' | 'width' | 'quantity'>): string => {
  const area =
    parseFloat(length || '0') *
    parseFloat(width || '0') *
    parseFloat(quantity || '0');
  // A negative quantity gives a negative area, showing the shortfall.
  return Number.isFinite(area) && area !== 0 ? area.toFixed(2) : '0';
};

// A stone with a new quantity and the area to match.
export const withStoneQuantity = (
  item: StoneStockItem,
  quantity: string,
  date: string
): StoneStockItem => {
  const next = { ...item, quantity, date };
  return { ...next, area: calcStoneArea(next) };
};

const AREA_INPUTS: (keyof StoneStockItem)[] = ['length', 'width', 'quantity'];

// Keeps the area in sync while a stone is being edited.
export const deriveStone = (
  item: StoneStockItem,
  field: keyof StoneStockItem
): StoneStockItem =>
  AREA_INPUTS.includes(field) ? { ...item, area: calcStoneArea(item) } : item;

export const calcBlockVolume = ({
  length,
  width,
  height,
}: Pick<BlockItem, 'length' | 'width' | 'height'>): string => {
  const volume =
    parseFloat(length || '0') *
    parseFloat(width || '0') *
    parseFloat(height || '0');
  return Number.isFinite(volume) && volume !== 0 ? volume.toFixed(2) : '0';
};

const VOLUME_INPUTS: (keyof BlockItem)[] = ['length', 'width', 'height'];

// Keeps the volume in sync while a block is being edited.
export const deriveBlock = (
  item: BlockItem,
  field: keyof BlockItem
): BlockItem =>
  VOLUME_INPUTS.includes(field)
    ? { ...item, volume: calcBlockVolume(item) }
    : item;

export const parseQuantity = (quantity: string): number =>
  parseFloat(quantity) || 0;

export const isNegativeStock = (item: { quantity: string }): boolean =>
  parseQuantity(item.quantity) < 0;

// Blocks are stocked by volume, so a negative volume is their shortfall.
export const isNegativeVolume = (item: { volume: string }): boolean =>
  parseQuantity(item.volume) < 0;

// Stock is kept to this many decimals.
export const QUANTITY_DECIMALS = 4;

// Round away float noise (0.1 + 0.2) before storing as a string.
export const formatQuantity = (quantity: number): string =>
  String(parseFloat(quantity.toFixed(QUANTITY_DECIMALS)));

export const normalizeCode = (code: string): string =>
  code.trim().toLowerCase();

// The stored stock of one item (a block's volume), if the item exists.
export const stockOf = (
  state: WarehouseStore,
  warehouse: WarehouseId,
  id: string
): string | undefined => {
  switch (warehouse) {
    case 'main':
    case 'secondary':
      return state.stones[warehouse].find((i) => i.id === id)?.quantity;
    case 'block':
      return state.blocks.find((i) => i.id === id)?.volume;
    case 'misc':
      return state.misc.find((i) => i.id === id)?.quantity;
    case 'raw':
      return state.raw.find((i) => i.id === id)?.quantity;
  }
};

// What a document's movements have changed one item's stock by, reversals
// included: what it holds of the item now (− for what it took).
export const heldByDocument = (
  movements: StockMovement[],
  ref: StockDocumentRef,
  warehouse: WarehouseId,
  itemId: string
): number =>
  movements
    .filter(
      (movement) =>
        movement.ref?.type === ref.type &&
        movement.ref?.id === ref.id &&
        movement.warehouse === warehouse &&
        movement.itemId === itemId
    )
    .reduce((sum, movement) => sum + parseQuantity(movement.delta), 0);

// What to call an item in a message: its code and name («۱۰۴ مرمریت»).
// Undefined when the warehouse no longer has it.
export const itemNameOf = (
  state: WarehouseStore,
  warehouse: WarehouseId,
  id: string
): string | undefined => {
  const name = (...parts: string[]) =>
    convertToPersianDigits(parts.filter(Boolean).join(' '));
  switch (warehouse) {
    case 'main':
    case 'secondary': {
      const item = state.stones[warehouse].find((i) => i.id === id);
      return item && name(item.code, item.name);
    }
    case 'block': {
      const item = state.blocks.find((i) => i.id === id);
      return item && name(item.code, item.name);
    }
    case 'misc':
    case 'raw': {
      const item = state[warehouse].find((i) => i.id === id);
      return item && name(item.code, item.description);
    }
  }
};

// A new log entry. Pass the same `date` to movements that belong together,
// such as the two halves of a transfer.
export const makeMovement = (
  movement: Omit<StockMovement, 'id' | 'date'>,
  date: string = new Date().toISOString()
): StockMovement => ({ ...movement, id: newId(), date });
