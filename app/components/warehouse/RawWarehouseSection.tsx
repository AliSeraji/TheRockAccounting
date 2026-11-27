import type { ReactNode } from 'react';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import { isNegativeStock } from '~/store/warehouse/helpers';
import { rawColumns } from './columns';
import ItemsCard from './ItemsCard';
import RawItemDialog from './RawItemDialog';
import WarehouseGate from './WarehouseGate';

export default function RawWarehouseSection(): ReactNode {
  const items = useWarehouseStore((state) => state.raw);

  return (
    <WarehouseGate warehouse="raw" itemCount={items.length}>
      <ItemsCard
        title="لیست مواد اولیه انبار تولید"
        noun="ماده اولیه"
        items={items}
        columns={rawColumns}
        nameOf={(item) => item.description}
        isFlagged={isNegativeStock}
        flagLabel="موجودی منفی"
      />
      <RawItemDialog />
    </WarehouseGate>
  );
}
