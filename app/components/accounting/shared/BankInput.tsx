import type { ReactNode } from 'react';
import SuggestInput from '~/components/invoice/SuggestInput';
import { normalizeName } from '~/store/customers/helpers';
import { IRAN_BANKS } from '../treasury/banks';

// A bank's name, typed freely with suggestions from the Iranian banks: a
// bank account's bank, or the bank a cheque is drawn on.
export default function BankInput({
  value,
  onChange,
  placeholder = 'نام بانک',
}: {
  value: string;
  onChange: (bank: string) => void;
  placeholder?: string;
}): ReactNode {
  const query = normalizeName(value);
  const banks = IRAN_BANKS.filter((bank) =>
    normalizeName(bank).includes(query)
  );

  return (
    <SuggestInput
      value={value}
      onChange={onChange}
      options={banks}
      getKey={(bank) => bank}
      renderOption={(bank) => bank}
      isSelected={(bank) => bank === value}
      onSelect={onChange}
      placeholder={placeholder}
    />
  );
}
