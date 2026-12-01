import { useState, type ReactNode } from 'react';
import { Info, Landmark, Pencil } from 'lucide-react';
import { toast } from 'sonner';
import { ToggleField } from '~/components/customers/fields';
import { SegmentedControl } from '~/components/ui/segmented-control';
import { Alert } from '~/components/warehouse/Alert';
import { convertToPersianDigits } from '~/lib/utils';
import {
  DEFAULT_CASH_ID,
  emptyMoneyAccount,
} from '~/store/accounting/helpers/treasury';
import type {
  MoneyAccount,
  MoneyAccountDraft,
  MoneyAccountKind,
} from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import FormDialog from '../shared/FormDialog';
import FormField from '../shared/FormField';
import AccountFields from './AccountFields';

const KIND_OPTIONS = [
  { value: 'cash', label: 'صندوق' },
  { value: 'bank', label: 'حساب بانکی' },
];

const draftOf = ({ id, ...draft }: MoneyAccount): MoneyAccountDraft => draft;

// What a bank account is called until a name is typed: its bank and the
// last four digits of its number, «ملت · ۴۵۱۲».
const suggestedName = ({
  kind,
  bank,
  accountNumber,
}: MoneyAccountDraft): string =>
  kind === 'bank'
    ? [bank.trim(), convertToPersianDigits(accountNumber.slice(-4))]
        .filter(Boolean)
        .join(' · ')
    : '';

// حساب جدید, or editing `account`: a cash box or one of the company's bank
// accounts. It never takes a balance; only documents move money. An edit
// keeps the kind, and can deactivate any account but the main cash box.
export default function AccountDialog({
  open,
  account,
  onClose,
}: {
  open: boolean;
  account?: MoneyAccount;
  onClose: () => void;
}): ReactNode {
  const saveMoneyAccount = useAccountingStore(
    (state) => state.saveMoneyAccount
  );
  const openStatement = useAccountingStore((state) => state.openStatement);
  const [draft, setDraft] = useState<MoneyAccountDraft>(() =>
    account ? draftOf(account) : { ...draftOf(emptyMoneyAccount), kind: 'bank' }
  );
  // A new bank account's name follows its bank and number until typed.
  const [nameTyped, setNameTyped] = useState(account !== undefined);
  const [problems, setProblems] = useState<string[]>([]);
  const name = nameTyped ? draft.name : suggestedName(draft);
  const kindLabel = draft.kind === 'cash' ? 'صندوق' : 'حساب بانکی';

  const update = (change: Partial<MoneyAccountDraft>) =>
    setDraft((current) => ({ ...current, ...change }));

  const save = () => {
    const result = saveMoneyAccount({ ...draft, name }, account?.id);
    if (!result.ok) {
      setProblems(result.problems);
      return;
    }
    const shown = convertToPersianDigits(name.trim());
    toast.success(
      account ? `تغییرات حساب «${shown}» ذخیره شد.` : `حساب «${shown}» ثبت شد.`
    );
    if (!account) openStatement(result.id);
    onClose();
  };

  return (
    <>
      <FormDialog
        open={open}
        onClose={onClose}
        icon={account ? Pencil : Landmark}
        title={account ? 'ویرایش حساب' : 'حساب جدید'}
        description={
          account
            ? `${kindLabel} · ${convertToPersianDigits(account.name)}`
            : undefined
        }
        submitLabel={account ? 'ذخیره تغییرات' : 'ثبت حساب'}
        onSubmit={save}
      >
        {!account && (
          <FormField label="نوع حساب">
            <SegmentedControl
              value={draft.kind}
              onChange={(kind) => update({ kind: kind as MoneyAccountKind })}
              options={KIND_OPTIONS}
              label="نوع حساب"
              fullWidth
            />
          </FormField>
        )}

        <AccountFields
          draft={draft}
          name={name}
          onChange={update}
          onNameChange={(typed) => {
            setNameTyped(true);
            update({ name: typed });
          }}
        />

        {account && account.id !== DEFAULT_CASH_ID && (
          <ToggleField
            label="حساب فعال است"
            description="حساب غیرفعال در انتخاب حساب اسناد تازه دیده نمی‌شود، ولی گردش آن باقی می‌ماند."
            checked={draft.isActive}
            onChange={(isActive) => update({ isActive })}
          />
        )}

        {!account && (
          <p className="flex gap-2.5 rounded-xl border border-brand-200 bg-brand-100 px-3.5 py-3 text-[13px] leading-7 text-brand-950">
            <Info className="mt-1.5 size-4 shrink-0" aria-hidden="true" />
            این فرم فقط حساب موجود شرکت را معرفی می‌کند و مانده فعلی آن این‌جا
            وارد نمی‌شود. مانده روز شروع در فرم «افتتاحیه» ثبت می‌شود و از آن به
            بعد فقط اسناد (خرید، هزینه، دریافت، پرداخت و انتقال) آن را تغییر
            می‌دهند.
          </p>
        )}
      </FormDialog>

      <Alert
        open={problems.length > 0}
        set={() => setProblems([])}
        title="ثبت حساب ممکن نیست"
        description={problems.join('؛ ')}
        variant="error"
      />
    </>
  );
}
