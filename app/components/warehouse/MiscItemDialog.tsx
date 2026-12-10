import type { ReactNode } from 'react';
import type { MiscItem } from '~/store/warehouse/types';
import { emptyMisc, useWarehouseStore } from '~/store/warehouse/useWarehouse';
import { miscFormFields } from './constants';
import ItemDialog, { type NewItemProps } from './ItemDialog';

// The misc warehouse's item dialog, on its own tab or opened from a
// purchase row to create an item.
export default function MiscItemDialog({
  prefill,
  onCreated,
}: NewItemProps<MiscItem>): ReactNode {
  const items = useWarehouseStore((state) => state.misc);
  const addMisc = useWarehouseStore((state) => state.addMisc);
  const updateMisc = useWarehouseStore((state) => state.updateMisc);
  const removeMisc = useWarehouseStore((state) => state.removeMisc);

  return (
    <ItemDialog
      warehouse="misc"
      noun="کالا"
      items={items}
      fields={miscFormFields}
      emptyItem={{ ...emptyMisc, ...prefill }}
      nameOf={(item) => item.description}
      onAdd={addMisc}
      onUpdate={updateMisc}
      onRemove={removeMisc}
      onCreated={onCreated}
    />
  );
}
