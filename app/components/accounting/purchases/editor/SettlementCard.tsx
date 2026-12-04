import type { ReactNode } from 'react';
import { Info } from 'lucide-react';
import PersianNumericInput from '~/components/invoice/PersianNumericInput';
import { cn, convertToPersianDigits } from '~/lib/utils';
import {
  allocatedTo,
  isLinkedTo,
} from '~/store/accounting/helpers/allocations';
import {
  isPaidInFull,
  settledDraft,
} from '~/store/accounting/helpers/purchaseDraft';
import { purchaseTotals } from '~/store/accounting/helpers/purchaseLines';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import AccountSelect from '../../shared/AccountSelect';
import FormCard from '../../shared/FormCard';
import FormField from '../../shared/FormField';
import { formatRials } from '../../shared/format';

const BOX =
  'flex items-center gap-2.5 rounded-xl border border-brand-200 bg-brand-100 px-3.5 py-3 text-sm text-brand-950 sm:col-span-2';

// تسویه: what is paid now and from which account; the rest is owed to the
// party, less what other payments have settled of a saved document. An
// expense without a party is paid in full, so its payment follows the total
// and can't be typed.
export default function SettlementCard(): ReactNode {
  const draft = useAccountingStore((state) => state.draft);
  const setDraftFields = useAccountingStore((state) => state.setDraftFields);
  const view = useAccountingStore((state) => state.views.purchases);
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const locked = isPaidInFull(draft);
  const { paid, remaining } = purchaseTotals(settledDraft(draft));
  const party = draft.personName.trim();

  const target =
    view.mode === 'edit' ? ({ type: 'purchase', id: view.id } as const) : null;
  const paidByOthers = target
    ? allocatedTo(
        moneyDocs.filter((doc) => !isLinkedTo(doc, target)),
        target
      )
    : 0;

  return (
    <FormCard title="تسویه" className="min-w-0 flex-1">
      <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2">
        <FormField label="پرداخت همین الان (ریال)">
          <PersianNumericInput
            value={locked ? String(paid) : draft.paid}
            onChange={(next) => setDraftFields({ paid: next })}
            isPrice
            readOnly={locked}
            placeholder="۰"
            className={cn(locked && 'cursor-default bg-slate-50')}
          />
        </FormField>
        <FormField label="از">
          <AccountSelect
            value={paid > 0 ? draft.paidFrom : ''}
            onChange={(paidFrom) => setDraftFields({ paidFrom })}
            disabled={paid <= 0}
            placeholder="—"
          />
        </FormField>
        {locked ? (
          <p className={cn(BOX, 'leading-7')}>
            <Info className="size-4.5 shrink-0" aria-hidden="true" />
            بدون طرف حساب، هزینه باید همین الان کامل پرداخت شود. با انتخاب طرف
            حساب، می‌توان بخشی را بعداً پرداخت کرد.
          </p>
        ) : remaining < 0 ? (
          <p className={cn(BOX, 'border-red-200 bg-red-50 text-red-800')}>
            مبلغ پرداخت از جمع سند بیشتر است.
          </p>
        ) : (
          <p className={cn(BOX, 'justify-between')}>
            <span>
              مانده بدهی به {party ? convertToPersianDigits(party) : 'طرف حساب'}
              {paidByOthers > 0 && (
                <span className="block text-xs text-brand-800">
                  پس از {formatRials(paidByOthers)} ریال پرداخت‌های دیگر
                </span>
              )}
            </span>
            <b className="text-base">
              {formatRials(Math.max(0, remaining - paidByOthers))} ریال
            </b>
          </p>
        )}
      </div>
    </FormCard>
  );
}
