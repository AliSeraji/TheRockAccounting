import type { ReactNode } from 'react';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import { isNegativeStock } from '~/store/warehouse/helpers';
import { miscColumns } from './columns';
import ItemsCard from './ItemsCard';
import MiscItemDialog from './MiscItemDialog';
import WarehouseGate from './WarehouseGate';

export default function MiscWarehouseSection(): ReactNode {
  const items = useWarehouseStore((state) => state.misc);

  return (
    <WarehouseGate warehouse="misc" itemCount={items.length}>
      <ItemsCard
        title="لیست کالاهای انبار متفرقه"
        noun="کالا"
        items={items}
        columns={miscColumns}
        nameOf={(item) => item.description}
        isFlagged={isNegativeStock}
        flagLabel="موجودی منفی"
      />
      <MiscItemDialog />
    </WarehouseGate>
  );
}
