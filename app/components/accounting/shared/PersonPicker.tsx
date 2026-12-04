import type { ReactNode } from 'react';
import { roleColors } from '~/components/customers/constants';
import {
  buyerInputClass,
  CustomerOption,
  matchesCustomer,
  useActiveCustomers,
} from '~/components/invoice/customerPicker';
import SuggestInput from '~/components/invoice/SuggestInput';
import { Badge } from '~/components/ui/badge';
import { cn, convertToPersianDigits } from '~/lib/utils';
import {
  findCustomerByName,
  findCustomerForBuyer,
  normalizeName,
} from '~/store/customers/helpers';
import type { Customer } from '~/store/customers/types';
import { useCustomersStore } from '~/store/customers/useCustomers';

// The party of an accounting document: a person from the customer list, or
// a new name. Typing unlinks the person; picking one from the dropdown, or
// leaving the field on the exact name of one active person, links them.
// The end of the field shows the linked person's role, or «جدید» for a name
// nobody has: saving the document adds them. Without `allowNew` (receipts
// and payments) the person must already be in the list, so there is no
// «جدید».
export default function PersonPicker({
  name,
  personId,
  onChange,
  placeholder,
  allowNew = true,
}: {
  name: string;
  personId: string;
  // The typed name without an id, or a picked person's name and id.
  onChange: (name: string, personId?: string) => void;
  placeholder?: string;
  allowNew?: boolean;
}): ReactNode {
  const everyone = useCustomersStore((state) => state.customers);
  const customers = useActiveCustomers();
  const query = normalizeName(name);
  const options = customers.filter((customer) =>
    matchesCustomer(customer, query)
  );

  const linked = everyone.find((customer) => customer.id === personId);
  // The same lookup saving does, so «جدید» means a new person is added.
  const isNew =
    allowNew &&
    !linked &&
    query !== '' &&
    findCustomerForBuyer(everyone, { buyer: name, nationalId: '' }).kind ===
      'none';

  const pick = (customer: Customer) =>
    onChange(customer.businessName, customer.id);

  // Checked on leaving the field, as in BuyerInput.
  const linkByName = () => {
    if (personId) return;
    const match = findCustomerByName(customers, name);
    if (match) pick(match);
  };

  return (
    <div className="relative">
      <SuggestInput
        value={convertToPersianDigits(name)}
        onChange={(typed) => onChange(typed)}
        onBlur={linkByName}
        autoHighlight={false}
        options={options}
        getKey={(customer) => customer.id}
        isSelected={(customer) => customer.id === personId}
        onSelect={pick}
        renderOption={(customer) => (
          <CustomerOption customer={customer} detail={customer.accountRole} />
        )}
        placeholder={placeholder}
        className={cn(buyerInputClass, linked ? 'pe-36' : isNew && 'pe-16')}
      />
      {(linked || isNew) && (
        <Badge
          className={cn(
            'pointer-events-none absolute end-2 top-1/2 -translate-y-1/2 rounded-full border-0 text-[11px]',
            linked
              ? roleColors[linked.accountRole]
              : 'bg-slate-100 text-slate-700'
          )}
        >
          {linked ? linked.accountRole : 'جدید'}
        </Badge>
      )}
    </div>
  );
}
