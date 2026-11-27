import type { ReactNode } from 'react';
import { convertToPersianDigits } from '~/lib/utils';
import { normalizeName } from '~/store/customers/helpers';
import type { Customer } from '~/store/customers/types';
import { useCustomersStore } from '~/store/customers/useCustomers';

// Shared by the fields that suggest customers (BuyerInput, NationalIdInput,
// and the accounting PersonPicker).

export const buyerInputClass = 'placeholder:text-xs md:placeholder:text-sm';

// Whether a customer's name, code or phone numbers contain `query`, which is
// already normalised (normalizeName). A blank query matches everyone.
export const matchesCustomer = (customer: Customer, query: string): boolean =>
  !query ||
  [
    customer.businessName,
    `${customer.firstName} ${customer.lastName}`,
    customer.code,
    customer.mobile,
    customer.phone,
  ].some((text) => normalizeName(text).includes(query));

// The customers an invoice can be written for; inactive ones are hidden.
export function useActiveCustomers(): Customer[] {
  const customers = useCustomersStore((state) => state.customers);
  return customers.filter((customer) => customer.isActive);
}

// One dropdown row: the customer's name, then their code and `detail` (the
// mobile in the name field, the ID in the national ID field).
export function CustomerOption({
  customer,
  detail,
}: {
  customer: Customer;
  detail: string;
}): ReactNode {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="truncate">
        {convertToPersianDigits(customer.businessName)}
      </span>
      <span className="text-xs text-slate-400 whitespace-nowrap">
        {convertToPersianDigits(
          [customer.code, detail].filter(Boolean).join(' · ')
        )}
      </span>
    </div>
  );
}
