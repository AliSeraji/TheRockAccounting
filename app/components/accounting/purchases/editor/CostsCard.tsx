import type { ReactNode } from 'react';
import PersianNumericInput from '~/components/invoice/PersianNumericInput';
import { Input } from '~/components/ui/input';
import {
  purchaseTotals,
  toNumber,
} from '~/store/accounting/helpers/purchaseLines';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import FormCard from '../../shared/FormCard';
import FormField from '../../shared/FormField';
import { formatRials } from '../../shared/format';

// هزینه‌های جانبی و مالیات: freight, and VAT as a percentage of the items.
// Both are part of the goods' cost. An expense or a حواله مصرف has neither.
export default function CostsCard(): ReactNode {
  const draft = useAccountingStore((state) => state.draft);
  const setDraftFields = useAccountingStore((state) => state.setDraftFields);
  if (!('freight' in draft)) return null;

  const { vat } = purchaseTotals(draft);

  return (
    <FormCard title="هزینه‌های جانبی و مالیات" className="min-w-0 flex-1">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="کرایه حمل (ریال)">
          <PersianNumericInput
            value={draft.freight}
            onChange={(freight) => setDraftFields({ freight })}
            isPrice
            readOnly={false}
            placeholder="۰"
          />
        </FormField>
        <FormField label="ارزش افزوده">
          <div className="flex gap-2">
            <div className="relative w-24 shrink-0">
              <PersianNumericInput
                value={draft.vatRate}
                // A keystroke past 100% is ignored, as on the invoices.
                onChange={(vatRate) => {
                  if (toNumber(vatRate) <= 100) setDraftFields({ vatRate });
                }}
                isPrice={false}
                readOnly={false}
                placeholder="۰"
                className="pl-7 text-center"
              />
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500">
                ٪
              </span>
            </div>
            <Input
              value={formatRials(vat)}
              readOnly
              tabIndex={-1}
              aria-label="مبلغ ارزش افزوده (ریال)"
              dir="ltr"
              className="cursor-default bg-slate-50 text-slate-700"
            />
          </div>
        </FormField>
      </div>
    </FormCard>
  );
}
