import { newId } from '~/lib/id';
import {
  customerTimestamp,
  findCustomerForBuyer,
} from '~/store/customers/helpers';
import type { Customer } from '~/store/customers/types';
import {
  emptyCustomer,
  nextCustomerCode,
} from '~/store/customers/useCustomers';
import { formatErrors, requiredErrors } from '~/store/customers/validate';
import type { PurchaseDraft } from '../types';

export type SupplierResolution =
  | { ok: true; personId: string; newSupplier?: Customer }
  | { ok: false; problems: string[] };

// A new supplier for a name typed on a purchase. A supplier needs no ID.
const supplierFromName = (name: string, customers: Customer[]): Customer => ({
  ...emptyCustomer,
  id: newId(),
  code: nextCustomerCode(customers),
  accountRole: 'تامین‌کننده',
  businessName: name,
  date: customerTimestamp(),
});

// Who a purchase's party is, so saving it doesn't create them twice: the
// linked person, else the one person with that exact name (inactive ones
// too), else a new supplier. An expense may have no party at all.
export function resolveSupplier(
  { personId, personName }: Pick<PurchaseDraft, 'personId' | 'personName'>,
  customers: Customer[]
): SupplierResolution {
  if (personId && customers.some((customer) => customer.id === personId)) {
    return { ok: true, personId };
  }
  const name = personName.trim();
  if (!name) return { ok: true, personId: '' };

  const match = findCustomerForBuyer(customers, {
    buyer: name,
    nationalId: '',
  });
  if (match.kind === 'found') return { ok: true, personId: match.customer.id };
  if (match.kind === 'ambiguous') {
    return {
      ok: false,
      problems: [
        `چند شخص با نام «${name}» ثبت شده است؛ تامین‌کننده را از لیست انتخاب کنید`,
      ],
    };
  }

  const supplier = supplierFromName(name, customers);
  const errors = { ...requiredErrors(supplier), ...formatErrors(supplier) };
  const problems = Object.values(errors).map(
    (message) => `تامین‌کننده: ${message}`
  );
  if (problems.length > 0) return { ok: false, problems };
  return { ok: true, personId: supplier.id, newSupplier: supplier };
}
