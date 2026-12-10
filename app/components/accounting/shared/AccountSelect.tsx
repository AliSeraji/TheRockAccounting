import type { ReactNode } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select';
import { convertToPersianDigits } from '~/lib/utils';
import type { MoneyAccount } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';

// What the field says when there is no account of the kind to pick.
const NONE: Record<MoneyAccount['kind'] | 'any', string> = {
  cash: 'صندوقی ثبت نشده است',
  bank: 'حساب بانکی ثبت نشده است',
  any: 'حسابی ثبت نشده است',
};

// Picks one of the company's cash boxes or bank accounts, or only those of
// `kind`. Inactive accounts are hidden, except the one already picked on a
// saved document.
export default function AccountSelect({
  value,
  onChange,
  kind,
  label,
  disabled = false,
  placeholder = 'انتخاب حساب',
}: {
  value: string;
  onChange: (id: string) => void;
  kind?: MoneyAccount['kind'];
  // For screen readers, when no visible label names the field.
  label?: string;
  disabled?: boolean;
  placeholder?: string;
}): ReactNode {
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const shown = accounts.filter(
    (account) =>
      (!kind || account.kind === kind) &&
      (account.isActive || account.id === value)
  );
  const none = shown.length === 0;

  return (
    <Select value={value} onValueChange={onChange} disabled={disabled || none}>
      <SelectTrigger dir="rtl" aria-label={label}>
        <SelectValue placeholder={none ? NONE[kind ?? 'any'] : placeholder} />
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
