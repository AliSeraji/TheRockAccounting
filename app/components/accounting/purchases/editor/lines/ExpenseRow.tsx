import type { ReactNode } from 'react';
import DeleteCell from '~/components/floating-table/DeleteCell';
import FloatingRow from '~/components/floating-table/FloatingRow';
import NumberCell from '~/components/floating-table/NumberCell';
import { CELL, TEXT_INPUT } from '~/components/floating-table/styles';
import { Input } from '~/components/ui/input';
import { TableCell } from '~/components/ui/table';
import { cn, convertToPersianDigits } from '~/lib/utils';
import type { ExpenseLine } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import CategorySelect from '../CategorySelect';
import { EXPENSE_COLUMNS } from './columns';

// One row of an expense: its category, what it was for, and the amount.
// Enter adds a row, as on the invoice tables.
export default function ExpenseRow({
  line,
  number,
  blank,
}: {
  line: ExpenseLine;
  number: number;
  blank: boolean;
}): ReactNode {
  const update = useAccountingStore((state) => state.updateDraftLine);
  const remove = useAccountingStore((state) => state.removeDraftLine);
  const add = useAccountingStore((state) => state.addDraftLine);
  const removeRow = () => remove(line.id);

  return (
    <FloatingRow number={number} blank={blank} className="min-h-13.5">
      <TableCell className={cn(CELL, EXPENSE_COLUMNS.category.width)}>
        <CategorySelect
          value={line.categoryId}
          onChange={(categoryId) => update(line.id, { categoryId })}
          className="h-8.5 rounded-lg border-slate-300 px-2.5 text-sm"
        />
      </TableCell>
      <TableCell className={cn(CELL, EXPENSE_COLUMNS.description.width)}>
        <Input
          value={convertToPersianDigits(line.description)}
          onChange={(e) => update(line.id, { description: e.target.value })}
          onKeyDown={(e) => {
            if (e.key === 'Enter') add();
          }}
          aria-label="شرح"
          className={cn(TEXT_INPUT, 'cursor-text font-normal')}
        />
      </TableCell>
      <NumberCell
        column={EXPENSE_COLUMNS.amount}
        value={line.amount}
        onChange={(amount) => update(line.id, { amount })}
        isPrice
        addItem={add}
        removeItem={removeRow}
        placeholder={blank ? '۰' : undefined}
      />
      <DeleteCell onRemove={removeRow} />
    </FloatingRow>
  );
}
