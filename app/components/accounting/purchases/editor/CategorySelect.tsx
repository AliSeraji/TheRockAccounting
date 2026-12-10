import type { ReactNode } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select';
import { convertToPersianDigits } from '~/lib/utils';
import { useAccountingStore } from '~/store/accounting/useAccounting';

// An expense category, for an expense row or a whole حواله مصرف. Inactive
// categories are hidden, except the one already picked.
export default function CategorySelect({
  value,
  onChange,
  className,
}: {
  value: string;
  onChange: (categoryId: string) => void;
  className?: string;
}): ReactNode {
  const categories = useAccountingStore((state) => state.expenseCategories);
  const shown = categories.filter(
    (category) => category.isActive || category.id === value
  );

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger dir="rtl" aria-label="دسته هزینه" className={className}>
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
  );
}
