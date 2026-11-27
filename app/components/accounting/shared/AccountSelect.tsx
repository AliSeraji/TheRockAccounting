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

// Picks one of the company's cash boxes or bank accounts. Inactive accounts
// are hidden, except the one already picked on a saved document.
export default function AccountSelect({
  value,
  onChange,
  label,
  disabled = false,
  placeholder = 'انتخاب حساب',
}: {
  value: string;
  onChange: (id: string) => void;
  // For screen readers, when no visible label names the field.
  label?: string;
  disabled?: boolean;
  placeholder?: string;
}): ReactNode {
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const shown = accounts.filter(
    (account) => account.isActive || account.id === value
  );

  return (
    <Select value={value} onValueChange={onChange} disabled={disabled}>
      <SelectTrigger dir="rtl" aria-label={label}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent dir="rtl">
        {shown.map((account) => (
          <SelectItem key={account.id} value={account.id}>
            {convertToPersianDigits(account.name)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
