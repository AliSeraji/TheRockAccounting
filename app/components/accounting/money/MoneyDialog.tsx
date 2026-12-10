import { useState, type ReactNode } from 'react';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner';
import DateInput from '~/components/invoice/DateInput';
import { Badge } from '~/components/ui/badge';
import { Input } from '~/components/ui/input';
import { Alert } from '~/components/warehouse/Alert';
import { convertToPersianDigits } from '~/lib/utils';
import { MONEY_LABELS } from '~/store/accounting/helpers/money';
import type { MoneyDirection, MoneyDoc } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import FormDialog from '../shared/FormDialog';
import FormField from '../shared/FormField';
import PersonPicker from '../shared/PersonPicker';
import AllocationList from './dialog/AllocationList';
import InstrumentList from './dialog/InstrumentList';
import MoneySummary from './dialog/MoneySummary';
import PersonBalance from './dialog/PersonBalance';
import { FORM_TEXT } from './dialog/texts';
import { useMoneyForm, type MoneyPrefill } from './dialog/useMoneyForm';

// دریافت / پرداخت: a new receipt or payment in `direction` (started from
// `prefill` when it comes from an invoice or purchase), or `doc` opened to
// edit. The person, the date, how the money moved, what it settles (filled
// oldest first until a share is typed), and the summary. Full screen on
// phones. Open it through `useMoneyDialog`.
export default function MoneyDialog({
  open,
  direction,
  doc,
  prefill,
  onClose,
}: {
  open: boolean;
  direction: MoneyDirection;
  doc?: MoneyDoc;
  prefill?: MoneyPrefill;
  onClose: () => void;
}): ReactNode {
  const saveMoneyDoc = useAccountingStore((state) => state.saveMoneyDoc);
  const form = useMoneyForm(direction, doc, prefill);
  const [problems, setProblems] = useState<string[]>([]);
  const text = FORM_TEXT[direction];
  const noun = MONEY_LABELS[direction];

  const save = () => {
    const result = saveMoneyDoc(form.draft, doc?.id);
    if (!result.ok) {
      setProblems(result.problems);
      return;
    }
    toast.success(
      `${noun} #${convertToPersianDigits(result.number)} ${doc ? 'ویرایش' : 'ثبت'} شد.`
    );
    onClose();
  };

  return (
    <>
      <FormDialog
        open={open}
        onClose={onClose}
        icon={direction === 'receipt' ? ArrowDownLeft : ArrowUpRight}
        title={doc ? text.editTitle : text.title}
        badge={
          <Badge className="rounded-full border border-slate-200 bg-white px-2 text-xs font-bold text-slate-700">
            #{convertToPersianDigits(form.number)}
          </Badge>
        }
        submitLabel={doc ? 'ذخیره تغییرات' : text.submit}
        onSubmit={save}
        summary={<MoneySummary form={form} />}
        fullScreenOnPhone
        // The person is already there when editing or when started from an
        // invoice or purchase.
        focusFields={!doc && !prefill}
        className="md:max-w-3xl"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <FormField label={text.person}>
            {form.personLocked ? (
              <>
                <Input value={form.personName} readOnly />
                <p className="pr-1 text-xs text-slate-600">
                  چک این سند گردش داشته و شخص آن تغییر نمی‌کند.
                </p>
              </>
            ) : (
              <PersonPicker
                name={form.personName}
                personId={form.draft.personId}
                onChange={form.setPerson}
                placeholder={text.personPlaceholder}
                allowNew={false}
              />
            )}
            {form.draft.personId && (
              <PersonBalance direction={direction} balance={form.balance} />
            )}
          </FormField>
          <FormField label="تاریخ">
            <DateInput
              value={form.draft.date}
              onChange={form.setDate}
              placeholder="انتخاب تاریخ"
              inDialog
            />
          </FormField>
        </div>

        <InstrumentList form={form} />
        <AllocationList form={form} />

        <FormField label="شرح" optional>
          <Input
            value={form.draft.notes}
            onChange={(e) => form.setNotes(e.target.value)}
            placeholder={
              direction === 'receipt'
                ? 'مثلاً تسویه فاکتورهای ماه قبل'
                : 'مثلاً بابت کرایه حمل'
            }
          />
        </FormField>
      </FormDialog>

      <Alert
        open={problems.length > 0}
        set={() => setProblems([])}
        title={`ثبت ${noun} ممکن نیست`}
        description={problems.join('؛ ')}
        variant="error"
      />
    </>
  );
}
