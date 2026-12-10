import { useState, type ReactNode } from 'react';
import { ArrowRightLeft } from 'lucide-react';
import { toast } from 'sonner';
import DateInput from '~/components/invoice/DateInput';
import PersianNumericInput from '~/components/invoice/PersianNumericInput';
import { FieldDescription } from '~/components/ui/field';
import { Input } from '~/components/ui/input';
import { Alert } from '~/components/warehouse/Alert';
import { todayJalali } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';
import { balanceOf } from '~/store/accounting/helpers/balances';
import { DEFAULT_CASH_ID } from '~/store/accounting/helpers/treasury';
import type { MoneyTransfer, TransferDraft } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import AccountSelect from '../shared/AccountSelect';
import FormDialog from '../shared/FormDialog';
import FormField from '../shared/FormField';
import { formatRials } from '../shared/format';

const draftOf = ({
  fromId,
  toId,
  amount,
  date,
  note,
}: MoneyTransfer): TransferDraft => ({ fromId, toId, amount, date, note });

// انتقال بین حساب‌ها: money moved between two of the company's own
// accounts, e.g. the day's cash taken to the bank. A new transfer starts
// from the account whose statement is open; `transfer` is one opened from a
// statement to edit. It is neither income nor spending.
export default function TransferDialog({
  open,
  transfer,
  onClose,
}: {
  open: boolean;
  transfer?: MoneyTransfer;
  onClose: () => void;
}): ReactNode {
  const saveTransfer = useAccountingStore((state) => state.saveTransfer);
  const entries = useAccountingStore((state) => state.entries);
  const [draft, setDraft] = useState<TransferDraft>(() => {
    if (transfer) return draftOf(transfer);
    const { moneyAccounts, statementAccountId } = useAccountingStore.getState();
    const shown = moneyAccounts.find(
      (account) => account.id === statementAccountId && account.isActive
    );
    return {
      fromId: shown?.id ?? DEFAULT_CASH_ID,
      toId: '',
      amount: '',
      date: todayJalali(),
      note: '',
    };
  });
  const [problems, setProblems] = useState<string[]>([]);
  const fromBalance = balanceOf(entries, { kind: 'money', id: draft.fromId });

  const update = (change: Partial<TransferDraft>) =>
    setDraft((current) => ({ ...current, ...change }));

  const save = () => {
    const result = saveTransfer(draft, transfer?.id);
    if (!result.ok) {
      setProblems(result.problems);
      return;
    }
    toast.success(
      `انتقال #${convertToPersianDigits(result.number)} ${transfer ? 'ویرایش' : 'ثبت'} شد.`
    );
    onClose();
  };

  return (
    <>
      <FormDialog
        open={open}
        onClose={onClose}
        icon={ArrowRightLeft}
        title={
          transfer
            ? `ویرایش انتقال #${convertToPersianDigits(transfer.number)}`
            : 'انتقال بین حساب‌ها'
        }
        description="جابه‌جایی پول میان حساب‌های خود شرکت، که درآمد یا هزینه نیست."
        submitLabel={transfer ? 'ذخیره تغییرات' : 'ثبت انتقال'}
        onSubmit={save}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="از حساب">
            <AccountSelect
              value={draft.fromId}
              onChange={(fromId) => update({ fromId })}
              label="از حساب"
            />
            {draft.fromId && (
              <FieldDescription className="pr-1 text-xs text-slate-500">
                موجودی: <span dir="ltr">{formatRials(fromBalance)}</span> ریال
              </FieldDescription>
            )}
          </FormField>
          <FormField label="به حساب">
            <AccountSelect
              value={draft.toId}
              onChange={(toId) => update({ toId })}
              label="به حساب"
            />
          </FormField>
          <FormField label="مبلغ (ریال)">
            <PersianNumericInput
              value={draft.amount}
              onChange={(amount) => update({ amount })}
              isPrice
              readOnly={false}
              placeholder="۰"
            />
          </FormField>
          <FormField label="تاریخ">
            <DateInput
              value={draft.date}
              onChange={(date) => update({ date })}
              placeholder="انتخاب تاریخ"
              inDialog
            />
          </FormField>
          <FormField label="شرح" optional className="sm:col-span-2">
            <Input
              value={draft.note}
              onChange={(e) => update({ note: e.target.value })}
              placeholder="مثلاً واریز نقدی فروش روز به بانک"
            />
          </FormField>
        </div>
      </FormDialog>

      <Alert
        open={problems.length > 0}
        set={() => setProblems([])}
        title="ثبت انتقال ممکن نیست"
        description={problems.join('؛ ')}
        variant="error"
      />
    </>
  );
}
