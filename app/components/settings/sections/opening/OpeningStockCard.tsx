import { useState, type ReactNode } from 'react';
import { Warehouse } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';
import FormCard from '~/components/accounting/shared/FormCard';
import { formatRials } from '~/components/accounting/shared/format';
import { warehouseTitle } from '~/components/warehouse/common';
import { SegmentedControl } from '~/components/ui/segmented-control';
import { convertToPersianDigits } from '~/lib/utils';
import { openingStockValue } from '~/store/accounting/helpers/opening';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import type { WarehouseId } from '~/store/warehouse/types';
import { itemOptions, OPENING_WAREHOUSES } from './itemOptions';
import { AddLineButton } from './OpeningPeopleCard';
import StockLine from './StockLine';
import type { OpeningForm } from './useOpeningForm';

// موجودی انبار: what each item held on the opening day, one warehouse at a
// time. A switched-off warehouse is left out unless the opening already
// holds some of its stock. The value of stock with a unit cost goes to the
// warehouse's account; without one it only counts in the warehouse.
export default function OpeningStockCard({
  form,
}: {
  form: OpeningForm;
}): ReactNode {
  const items = useWarehouseStore(
    useShallow(({ stones, blocks, misc, raw }) => ({
      stones,
      blocks,
      misc,
      raw,
    }))
  );
  const enabled = useWarehouseStore((state) => state.enabled);
  const [active, setActive] = useState<WarehouseId>('main');
  const { stock } = form.draft;

  const shown = OPENING_WAREHOUSES.filter(
    ({ id }) => enabled[id] || stock.some((line) => line.warehouse === id)
  );
  const warehouse = shown.some(({ id }) => id === active) ? active : 'main';
  const lines = stock.filter((line) => line.warehouse === warehouse);
  const options = itemOptions(items, warehouse);
  const value = openingStockValue(lines).get(warehouse) ?? 0;

  return (
    <FormCard
      title="موجودی انبار"
      icon={Warehouse}
      aside={
        <span className="text-[13px] text-slate-600">
          ارزش کل:{' '}
          <b className="text-slate-800">
            {formatRials(form.totals.stock)} ریال
          </b>
        </span>
      }
    >
      <div className="flex flex-col gap-2.5">
        <SegmentedControl
          value={warehouse}
          onChange={(id) => setActive(id as WarehouseId)}
          options={shown.map(({ id, label }) => ({ value: id, label }))}
          label="انبار"
          fullWidth
          className="md:w-fit"
        />
        <p className="text-[13px] text-slate-600">
          {convertToPersianDigits(
            `${warehouseTitle(warehouse)} · ${lines.length} کالا · ارزش ${formatRials(value)} ریال`
          )}
        </p>
        {lines.length > 0 && (
          <ul className="flex flex-col gap-2">
            {lines.map((line, index) => (
              <StockLine
                key={line.id}
                line={line}
                index={index}
                options={options.filter(
                  (option) =>
                    option.id === line.itemId ||
                    !lines.some((other) => other.itemId === option.id)
                )}
                onChange={(change) => form.updateStock(line.id, change)}
                onRemove={() => form.removeStock(line.id)}
              />
            ))}
          </ul>
        )}
        <AddLineButton onClick={() => form.addStock(warehouse)}>
          افزودن کالا
        </AddLineButton>
      </div>
    </FormCard>
  );
}
