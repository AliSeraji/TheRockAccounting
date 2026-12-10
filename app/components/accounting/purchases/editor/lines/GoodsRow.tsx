import type { ReactNode } from 'react';
import { EMPTY } from '~/components/data-table/constants';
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
import type { GoodsPurchaseLine } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { GOODS_COLUMNS as COLUMNS } from './columns';
import StockPicker from './StockPicker';
import type { StockOption } from './stockLink';

// One row of a goods purchase: the item by code or description, its unit
// (read from the item), the amount and the unit price. On a حواله مصرف the
// price comes with the item (`fixedPrice`), so Enter in the amount adds a
// row.
export default function GoodsRow({
  line,
  number,
  blank,
  options,
  onNewItem,
  fixedPrice = false,
}: {
  line: GoodsPurchaseLine;
  number: number;
  blank: boolean;
  options: StockOption[];
  onNewItem?: () => void;
  fixedPrice?: boolean;
}): ReactNode {
  const update = useAccountingStore((state) => state.updateDraftLine);
  const remove = useAccountingStore((state) => state.removeDraftLine);
  const add = useAccountingStore((state) => state.addDraftLine);
  const removeRow = () => remove(line.id);
  const placeholder = blank ? '۰' : undefined;
  const rowKeys = { addItem: add, removeItem: removeRow };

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
      <TableCell className={cn(CELL, COLUMNS.name.width)}>
        <StockPicker
          line={line}
          field="name"
          options={options}
          onNewItem={onNewItem}
          className={TEXT_INPUT}
        />
      </TableCell>
      <TableCell
        className={cn(
          CELL,
          COLUMNS.unit.width,
          'text-center text-sm text-slate-700'
        )}
      >
        {line.unit || EMPTY}
      </TableCell>
      <NumberCell
        column={COLUMNS.quantity}
        value={line.quantity}
        onChange={(quantity) => update(line.id, { quantity })}
        placeholder={placeholder}
        {...(fixedPrice ? rowKeys : {})}
      />
      <NumberCell
        column={COLUMNS.price}
        look={fixedPrice ? 'result' : 'field'}
        value={line.price}
        onChange={(price) => update(line.id, { price })}
        isPrice
        placeholder={placeholder}
        {...(fixedPrice ? {} : rowKeys)}
      />
      <NumberCell
        column={COLUMNS.total}
        look="total"
        value={line.total}
        onChange={() => {}}
        isPrice
      />
      <DeleteCell onRemove={removeRow} />
    </FloatingRow>
  );
}
