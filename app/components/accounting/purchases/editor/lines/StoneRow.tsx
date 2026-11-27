import type { ReactNode } from 'react';
import DeleteCell from '~/components/floating-table/DeleteCell';
import FloatingRow from '~/components/floating-table/FloatingRow';
import NumberCell from '~/components/floating-table/NumberCell';
import {
  CELL,
  CODE_INPUT,
  TEXT_INPUT,
} from '~/components/floating-table/styles';
import { TableCell } from '~/components/ui/table';
import { cn } from '~/lib/utils';
import type { StonePurchaseLine } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { STONE_LINE_COLUMNS as COLUMNS } from './columns';
import StockPicker from './StockPicker';
import type { StockOption } from './stockLink';

type NumberField = Exclude<
  keyof StonePurchaseLine,
  'id' | 'stockId' | 'code' | 'name'
>;

// One row of a stone purchase, laid out like the invoice's stone rows. The
// area and total follow the size, count and price.
export default function StoneRow({
  line,
  number,
  blank,
  options,
  onNewItem,
}: {
  line: StonePurchaseLine;
  number: number;
  blank: boolean;
  options: StockOption[];
  onNewItem: () => void;
}): ReactNode {
  const update = useAccountingStore((state) => state.updateDraftLine);
  const remove = useAccountingStore((state) => state.removeDraftLine);
  const add = useAccountingStore((state) => state.addDraftLine);
  const removeRow = () => remove(line.id);

  // A blank row hints at what each number field takes.
  const field = (name: NumberField) => ({
    value: line[name],
    onChange: (value: string) => update(line.id, { [name]: value }),
    placeholder: blank ? '۰' : undefined,
  });

  return (
    <FloatingRow number={number} blank={blank} className="min-h-13.5">
      <TableCell className={cn(CELL, COLUMNS.code.width)}>
        <StockPicker
          line={line}
          field="code"
          options={options}
          onNewItem={onNewItem}
          className={CODE_INPUT}
        />
      </TableCell>
      <TableCell className={cn(CELL, COLUMNS.type.width)}>
        <StockPicker
          line={line}
          field="name"
          options={options}
          onNewItem={onNewItem}
          className={TEXT_INPUT}
        />
      </TableCell>
      <NumberCell column={COLUMNS.thickness} {...field('thickness')} />
      <NumberCell column={COLUMNS.quantity} {...field('quantity')} />
      <NumberCell column={COLUMNS.width} {...field('width')} />
      <NumberCell column={COLUMNS.length} {...field('length')} />
      <NumberCell column={COLUMNS.area} look="result" {...field('area')} />
      <NumberCell
        column={COLUMNS.price}
        isPrice
        addItem={add}
        removeItem={removeRow}
        {...field('price')}
      />
      <NumberCell
        column={COLUMNS.total}
        look="total"
        isPrice
        {...field('total')}
      />
      <DeleteCell onRemove={removeRow} />
    </FloatingRow>
  );
}
