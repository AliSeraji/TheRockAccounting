import type { ReactNode } from 'react';
import PersianNumericInput from '~/components/invoice/PersianNumericInput';
import RowCardList from '~/components/invoice/row-cards/RowCardList';
import {
  CARD_FIELD_LABEL,
  CARD_INPUT,
  CARD_TEXT_SIZE,
} from '~/components/invoice/row-cards/styles';
import { Input } from '~/components/ui/input';
import { Label } from '~/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select';
import { cn, convertToPersianDigits } from '~/lib/utils';
import { isFilledLine } from '~/store/accounting/helpers/purchaseLines';
import type { ExpenseLine } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { expenseLineSummary } from './summary';

const TEXT_INPUT = cn(CARD_INPUT, 'px-3 text-right', CARD_TEXT_SIZE);

// An expense's rows on a phone: a category, a description and an amount
// each. `editable` makes them the editor's forms; otherwise an open card
// shows the row's full description.
export default function ExpenseCards({
  lines,
  editable = false,
  totals,
}: {
  lines: ExpenseLine[];
  editable?: boolean;
  totals?: ReactNode;
}): ReactNode {
  const categories = useAccountingStore((state) => state.expenseCategories);
  const update = useAccountingStore((state) => state.updateDraftLine);
  const remove = useAccountingStore((state) => state.removeDraftLine);
  const add = useAccountingStore((state) => state.addDraftLine);
  const shownFor = (line: ExpenseLine) =>
    categories.filter((c) => c.isActive || c.id === line.categoryId);

  return (
    <RowCardList
      items={lines}
      isFilled={(line) => isFilledLine('expense', line)}
      summarize={(line) => expenseLineSummary(line, categories)}
      onRemove={editable ? remove : undefined}
      renderBody={(line) =>
        editable ? (
          <>
            <Label className="flex flex-col gap-1 font-normal">
              <span className={CARD_FIELD_LABEL}>دسته هزینه</span>
              <Select
                value={line.categoryId}
                onValueChange={(categoryId) => update(line.id, { categoryId })}
              >
                <SelectTrigger dir="rtl" className={cn(TEXT_INPUT, 'h-11')}>
                  <SelectValue placeholder="انتخاب دسته" />
                </SelectTrigger>
                <SelectContent dir="rtl">
                  {shownFor(line).map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {convertToPersianDigits(category.name)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Label>
            <Label className="flex flex-col gap-1 font-normal">
              <span className={CARD_FIELD_LABEL}>شرح</span>
              <Input
                value={convertToPersianDigits(line.description)}
                onChange={(e) =>
                  update(line.id, { description: e.target.value })
                }
                className={TEXT_INPUT}
              />
            </Label>
            <Label className="flex flex-col gap-1 font-normal">
              <span className={CARD_FIELD_LABEL}>مبلغ (ریال)</span>
              <PersianNumericInput
                value={line.amount}
                onChange={(amount) => update(line.id, { amount })}
                readOnly={false}
                isPrice
                addItem={add}
                className={CARD_INPUT}
              />
            </Label>
          </>
        ) : (
          <p className="m-0 min-h-11 rounded-[10px] bg-slate-50 px-3 py-2.5 text-sm text-slate-900 wrap-break-word">
            {convertToPersianDigits(line.description.trim()) || '—'}
          </p>
        )
      }
      totals={totals}
    />
  );
}
