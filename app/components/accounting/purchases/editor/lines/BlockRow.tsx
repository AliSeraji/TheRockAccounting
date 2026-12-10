import type { ReactNode } from 'react';
import DeleteCell from '~/components/floating-table/DeleteCell';
import FloatingRow from '~/components/floating-table/FloatingRow';
import NumberCell from '~/components/floating-table/NumberCell';
import {
  CELL,
  CODE_CHIP,
  TEXT_INPUT,
} from '~/components/floating-table/styles';
import StoneTypeInput from '~/components/invoice/StoneTypeInput';
import type { StoneSuggestion } from '~/components/invoice/types';
import { TableCell } from '~/components/ui/table';
import { cn, convertToPersianDigits } from '~/lib/utils';
import type { BlockPurchaseLine } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { BLOCK_LINE_COLUMNS as COLUMNS } from './columns';

type NumberField = Exclude<
  keyof BlockPurchaseLine,
  'id' | 'stockId' | 'code' | 'name'
>;

// One row of a block purchase. Every row is a block of its own, made when
// the document is saved: `code` is the one it has or will get ('' while the
// row is blank), and `isNew` marks a block saving will create.
export default function BlockRow({
  line,
  number,
  blank,
  code,
  isNew,
  types,
}: {
  line: BlockPurchaseLine;
  number: number;
  blank: boolean;
  code: string;
  isNew: boolean;
  // The block types already in the warehouse, suggested for the name.
  types: StoneSuggestion[];
}): ReactNode {
  const update = useAccountingStore((state) => state.updateDraftLine);
  const remove = useAccountingStore((state) => state.removeDraftLine);
  const add = useAccountingStore((state) => state.addDraftLine);
  const removeRow = () => remove(line.id);

  const field = (name: NumberField) => ({
    value: line[name],
    onChange: (value: string) => update(line.id, { [name]: value }),
    placeholder: blank ? '۰' : undefined,
  });

  return (
    <FloatingRow number={number} blank={blank} className="min-h-13.5">
      <TableCell className={cn(CELL, COLUMNS.code.width)}>
        {code ? (
          <div className="flex flex-col items-center gap-0.5">
            <span className={cn(CODE_CHIP, 'py-0.5')}>
              {convertToPersianDigits(code)}
            </span>
            {isNew && (
              <span className="text-[10.5px] font-bold text-brand-900">
                کوپ جدید
              </span>
            )}
          </div>
        ) : (
          <span className="block text-center text-xs text-slate-500">
            خودکار
          </span>
        )}
      </TableCell>
      <TableCell className={cn(CELL, COLUMNS.type.width)}>
        <StoneTypeInput
          suggestions={types}
          value={convertToPersianDigits(line.name)}
          onChange={(name) => update(line.id, { name })}
          className={TEXT_INPUT}
        />
      </TableCell>
      <NumberCell column={COLUMNS.length} {...field('length')} />
      <NumberCell column={COLUMNS.width} {...field('width')} />
      <NumberCell column={COLUMNS.height} {...field('height')} />
      <NumberCell column={COLUMNS.weight} {...field('weight')} />
      <NumberCell column={COLUMNS.volume} look="result" {...field('volume')} />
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
