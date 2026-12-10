import type { ReactNode } from 'react';
import DateInput from '~/components/invoice/DateInput';
import { Badge } from '~/components/ui/badge';
import { Input } from '~/components/ui/input';
import { convertToEnDigits, convertToPersianDigits } from '~/lib/utils';
import { numberSeries } from '~/store/accounting/helpers/purchases';
import type { SavedPurchase } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import FormCard from '../../shared/FormCard';
import FormField from '../../shared/FormField';
import PersonPicker from '../../shared/PersonPicker';
import { purchaseSeries } from '../common';
import ConsumptionFields from './ConsumptionFields';
import WarehouseField from './WarehouseField';

// مشخصات سند: who the document is with, their own bill number, its date and
// where the goods go. Numbers are automatic: a new document shows the one it
// will take. An expense's party and bill number are optional; a حواله مصرف
// has neither, but its expense category and what it was for.
export default function PurchaseHeaderCard({
  purchase,
}: {
  purchase?: SavedPurchase;
}): ReactNode {
  const kind = useAccountingStore((state) => state.draft.kind);
  const personName = useAccountingStore((state) => state.draft.personName);
  const personId = useAccountingStore((state) => state.draft.personId);
  const billNumber = useAccountingStore((state) => state.draft.billNumber);
  const date = useAccountingStore((state) => state.draft.date);
  const setDraftPerson = useAccountingStore((state) => state.setDraftPerson);
  const setDraftFields = useAccountingStore((state) => state.setDraftFields);
  const isExpense = kind === 'expense';
  const nextNumber = useAccountingStore(
    (state) => state.counters[numberSeries(kind)]
  );

  const series = purchaseSeries(kind);
  const number = purchase
    ? `${series} #${purchase.number}`
    : `${series} #${nextNumber} (خودکار)`;

  return (
    // Raised above the cards below it, as the invoice's InvoiceInfo is, so
    // the date field's calendar opens over them instead of under them.
    <FormCard
      title="مشخصات سند"
      className="relative z-9"
      aside={
        <Badge className="rounded-full border-slate-200 bg-slate-100 px-2.5 text-xs text-slate-700">
          شماره سند: {convertToPersianDigits(number)}
        </Badge>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kind === 'consumption' ? (
          <ConsumptionFields />
        ) : (
          <>
            <FormField
              label={isExpense ? 'طرف حساب' : 'تامین‌کننده'}
              optional={isExpense}
            >
              <PersonPicker
                name={personName}
                personId={personId}
                onChange={setDraftPerson}
                placeholder={
                  isExpense ? 'هزینه نقدی — بدون طرف حساب' : 'نام یا کد شخص'
                }
              />
            </FormField>
            <FormField
              label={isExpense ? 'شماره قبض / فاکتور' : 'شماره فاکتور فروشنده'}
              optional={isExpense}
            >
              <Input
                value={convertToPersianDigits(billNumber)}
                onChange={(e) =>
                  setDraftFields({
                    billNumber: convertToEnDigits(e.target.value),
                  })
                }
              />
            </FormField>
          </>
        )}
        <FormField label="تاریخ">
          <DateInput
            value={date}
            onChange={(next) => setDraftFields({ date: next })}
          />
        </FormField>
        <WarehouseField />
      </div>
    </FormCard>
  );
}
