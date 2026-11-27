import type { ReactNode } from 'react';
import DeleteCell from '~/components/floating-table/DeleteCell';
import FloatingRow from '~/components/floating-table/FloatingRow';
import NumberCell from '~/components/floating-table/NumberCell';
import { CELL, TEXT_INPUT } from '~/components/floating-table/styles';
import { Input } from '~/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select';
import { TableCell } from '~/components/ui/table';
import { cn, convertToPersianDigits } from '~/lib/utils';
import type { ExpenseLine } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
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
  const categories = useAccountingStore((state) => state.expenseCategories);
  const update = useAccountingStore((state) => state.updateDraftLine);
  const remove = useAccountingStore((state) => state.removeDraftLine);
  const add = useAccountingStore((state) => state.addDraftLine);

  // Inactive categories are hidden, except the one a saved row already has.
  const shown = categories.filter(
    (category) => category.isActive || category.id === line.categoryId
  );
  const removeRow = () => remove(line.id);

  return (
    <FloatingRow number={number} blank={blank} className="min-h-13.5">
      <TableCell className={cn(CELL, EXPENSE_COLUMNS.category.width)}>
        <Select
          value={line.categoryId}
          onValueChange={(categoryId) => update(line.id, { categoryId })}
        >
          <SelectTrigger
            dir="rtl"
            aria-label="دسته هزینه"
            className="h-8.5 rounded-lg border-slate-300 px-2.5 text-sm"
          >
            <SelectValue placeholder="انتخاب دسته" />
          </SelectTrigger>
          <SelectContent dir="rtl">
            {shown.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {convertToPersianDigits(category.name)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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
