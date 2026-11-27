import {
  cleanTrailingZeros,
  convertToPersianDigits,
  searchKey,
} from '~/lib/utils';
import type {
  GoodsPurchaseLine,
  PurchaseWarehouseId,
  StonePurchaseLine,
} from '~/store/accounting/types';
import type {
  MiscItem,
  RawItem,
  StoneStockItem,
  WarehouseStore,
} from '~/store/warehouse/types';

// How a stone or goods row links to the warehouse item it brings in.

export type StockLine = StonePurchaseLine | GoodsPurchaseLine;

// The fields linking can change, on either kind of row.
type LineChange = Partial<StonePurchaseLine & GoodsPurchaseLine>;

// A warehouse item as the row's pickers offer it.
export type StockOption = {
  id: string;
  code: string;
  name: string;
  unit: string;
  // What it has in stock, e.g. «۴۰ عدد».
  stock: string;
  // A stone's size, copied into the size fields a row leaves blank.
  size?: Pick<StonePurchaseLine, 'thickness' | 'width' | 'length'>;
};

const amount = (quantity: string, unit: string): string =>
  `${convertToPersianDigits(cleanTrailingZeros(quantity || '0'))} ${unit}`.trim();

export const stoneOptions = (stones: StoneStockItem[]): StockOption[] =>
  stones.map((stone) => ({
    id: stone.id,
    code: stone.code,
    name: stone.name,
    unit: 'عدد',
    stock: amount(stone.quantity, 'عدد'),
    size: {
      thickness: stone.thickness,
      width: stone.width,
      length: stone.length,
    },
  }));

export const goodsOptions = (items: (MiscItem | RawItem)[]): StockOption[] =>
  items.map((item) => ({
    id: item.id,
    code: item.code,
    name: item.description,
    unit: item.unit,
    stock: amount(item.quantity, item.unit),
  }));

// The items of `warehouse`, read outside render (after a new item is added).
export function stockOptions(
  state: WarehouseStore,
  warehouse: PurchaseWarehouseId
): StockOption[] {
  return warehouse === 'main' || warehouse === 'secondary'
    ? stoneOptions(state.stones[warehouse])
    : goodsOptions(state[warehouse]);
}

const SIZE_FIELDS = ['thickness', 'width', 'length'] as const;

// Linking `line` to `option`: its id, code and name, a goods row's unit, and
// a stone's size where the row has none yet.
export function linkChange(line: StockLine, option: StockOption): LineChange {
  const change: LineChange = {
    stockId: option.id,
    code: option.code,
    name: option.name,
  };
  if ('unit' in line) change.unit = option.unit;
  if ('thickness' in line && option.size) {
    for (const field of SIZE_FIELDS) {
      if (!line[field].trim()) change[field] = option.size[field];
    }
  }
  return change;
}

// Typing `value` into the row's code or name. A value that exactly one item
// has links the row to that item (several stones can share a name, so a
// name alone may not be enough). Anything else unlinks the row, clearing
// what the old item filled in.
export function typedChange(
  line: StockLine,
  field: 'code' | 'name',
  value: string,
  options: StockOption[]
): LineChange {
  const key = searchKey(value);
  const matches = key
    ? options.filter((option) => searchKey(option[field]) === key)
    : [];
  if (matches.length === 1) {
    const change = linkChange(line, matches[0]);
    change[field] = value;
    return change;
  }
  const change: LineChange = { stockId: '' };
  change[field] = value;
  if (line.stockId) {
    change[field === 'code' ? 'name' : 'code'] = '';
    if ('unit' in line) change.unit = '';
  }
  return change;
}
