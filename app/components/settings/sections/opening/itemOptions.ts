import {
  goodsOptions,
  stoneOptions,
  type StockOption,
} from '~/components/accounting/purchases/editor/lines/stockLink';
import { cleanTrailingZeros, convertToPersianDigits } from '~/lib/utils';
import { calcBlockVolume } from '~/store/warehouse/helpers';
import type { WarehouseId, WarehouseStore } from '~/store/warehouse/types';

// A warehouse item as an opening stock row offers it. A block also carries
// the volume its size gives, which a new row takes as its quantity.
export type ItemOption = StockOption & { volume?: string };

// The warehouses in the order the stock card lists them, with the short
// names its switch shows.
export const OPENING_WAREHOUSES: { id: WarehouseId; label: string }[] = [
  { id: 'main', label: 'اصلی' },
  { id: 'secondary', label: 'فرعی' },
  { id: 'block', label: 'کوپ' },
  { id: 'misc', label: 'متفرقه' },
  { id: 'raw', label: 'مواد اولیه' },
];

const BLOCK_UNIT = 'مترمکعب';

// The items of `warehouse` an opening row can pick.
export function itemOptions(
  state: Pick<WarehouseStore, 'stones' | 'blocks' | 'misc' | 'raw'>,
  warehouse: WarehouseId
): ItemOption[] {
  switch (warehouse) {
    case 'main':
    case 'secondary':
      return stoneOptions(state.stones[warehouse]);
    case 'misc':
    case 'raw':
      return goodsOptions(state[warehouse]);
    case 'block':
      return state.blocks.map((block) => ({
        id: block.id,
        code: block.code,
        name: block.name,
        unit: BLOCK_UNIT,
        stock: `${convertToPersianDigits(cleanTrailingZeros(block.volume || '0'))} ${BLOCK_UNIT}`,
        volume: calcBlockVolume(block),
      }));
  }
}
