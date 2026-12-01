import type { ReactNode } from 'react';
import { DigitsInput } from '~/components/customers/fields';
import SuggestInput from '~/components/invoice/SuggestInput';
import { FieldDescription } from '~/components/ui/field';
import { Input } from '~/components/ui/input';
import { convertToPersianDigits } from '~/lib/utils';
import type { MoneyAccountDraft } from '~/store/accounting/types';
import { normalizeName } from '~/store/customers/helpers';
import FormField from '../shared/FormField';
import { IRAN_BANKS } from './banks';

// The account form's fields, laid out as in the design: a bank account's
// bank and branch, its name, then its numbers; a cash box only its name.
export default function AccountFields({
  draft,
  name,
  onChange,
  onNameChange,
}: {
  draft: MoneyAccountDraft;
  // What the name field shows, which may be the suggested name.
  name: string;
  onChange: (change: Partial<MoneyAccountDraft>) => void;
  onNameChange: (name: string) => void;
}): ReactNode {
  const isBank = draft.kind === 'bank';
  const query = normalizeName(draft.bank);
  const banks = IRAN_BANKS.filter((bank) =>
    normalizeName(bank).includes(query)
  );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {isBank && (
        <>
          <FormField label="بانک">
            <SuggestInput
              value={draft.bank}
              onChange={(bank) => onChange({ bank })}
              options={banks}
              getKey={(bank) => bank}
              renderOption={(bank) => bank}
              isSelected={(bank) => bank === draft.bank}
              onSelect={(bank) => onChange({ bank })}
              placeholder="نام بانک"
            />
          </FormField>
          <FormField label="شعبه" optional>
            <Input
              value={draft.branch}
              onChange={(e) => onChange({ branch: e.target.value })}
              placeholder="مثلاً میدان ونک"
            />
          </FormField>
        </>
      )}

      <FormField label="نام نمایشی" className="sm:col-span-2">
        <Input
          value={convertToPersianDigits(name)}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder={isBank ? 'مثلاً ملت · ۴۵۱۲' : 'مثلاً صندوق کارگاه'}
        />
        <FieldDescription className="pr-1 text-xs text-slate-500">
          در فهرست‌ها و انتخاب حساب همین نام دیده می‌شود.
        </FieldDescription>
      </FormField>

      {isBank && (
        <>
          <FormField label="شماره حساب">
            <DigitsInput
              value={draft.accountNumber}
              onChange={(accountNumber) => onChange({ accountNumber })}
              maxLength={20}
              placeholder="شماره حساب"
            />
          </FormField>
          <FormField label="شماره کارت" optional>
            <DigitsInput
              value={draft.cardNumber}
              onChange={(cardNumber) => onChange({ cardNumber })}
              maxLength={16}
              grouped
              placeholder="۱۶ رقم"
            />
          </FormField>
          <FormField label="شماره شبا" optional className="sm:col-span-2">
            <DigitsInput
              value={draft.iban}
              onChange={(iban) => onChange({ iban })}
              maxLength={24}
              prefix="IR"
              placeholder="۲۴ رقم"
            />
          </FormField>
        </>
      )}
    </div>
  );
}
