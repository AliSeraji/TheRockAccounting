import type { ReactNode } from 'react';
import type { RawItem } from '~/store/warehouse/types';
import { emptyRaw, useWarehouseStore } from '~/store/warehouse/useWarehouse';
import { rawFormFields } from './constants';
import ItemDialog, { type NewItemProps } from './ItemDialog';

// The raw materials warehouse's item dialog, on its own tab or opened from
// a purchase row to create an item.
export default function RawItemDialog({
  prefill,
  onCreated,
}: NewItemProps<RawItem>): ReactNode {
  const items = useWarehouseStore((state) => state.raw);
  const addRaw = useWarehouseStore((state) => state.addRaw);
  const updateRaw = useWarehouseStore((state) => state.updateRaw);
  const removeRaw = useWarehouseStore((state) => state.removeRaw);

  return (
    <ItemDialog
      warehouse="raw"
      noun="ماده اولیه"
      items={items}
      fields={rawFormFields}
      emptyItem={{ ...emptyRaw, ...prefill }}
      nameOf={(item) => item.description}
      onAdd={addRaw}
      onUpdate={updateRaw}
      onRemove={removeRaw}
      onCreated={onCreated}
    />
  );
}
