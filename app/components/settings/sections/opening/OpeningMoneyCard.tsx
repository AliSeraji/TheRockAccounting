import type { ReactNode } from 'react';
import { Landmark, Wallet } from 'lucide-react';
import { Link } from 'react-router';
import FormCard from '~/components/accounting/shared/FormCard';
import { formatRials } from '~/components/accounting/shared/format';
import PersianNumericInput from '~/components/invoice/PersianNumericInput';
import { ACCOUNTING } from '~/routes/constants';
import { convertToPersianDigits } from '~/lib/utils';
import { parseAmount } from '~/store/accounting/helpers/ledger';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import type { OpeningForm } from './useOpeningForm';

// صندوق و بانک: what each cash box and bank account held, one amount each.
// Inactive accounts show only if the opening gave them an amount.
export default function OpeningMoneyCard({
  form,
}: {
  form: OpeningForm;
}): ReactNode {
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const setActiveTab = useAccountingStore((state) => state.setActiveTab);
  const amountOf = (accountId: string) =>
    form.draft.money.find((line) => line.accountId === accountId)?.amount ?? '';
  const shown = accounts.filter(
    (account) => account.isActive || parseAmount(amountOf(account.id)) !== 0
  );
  const hasBank = shown.some((account) => account.kind === 'bank');

  return (
    <FormCard
      title="صندوق و بانک"
      icon={Landmark}
      aside={
        <span className="text-[13px] text-slate-600">
          جمع:{' '}
          <b className="text-slate-800">
            {formatRials(form.totals.money)} ریال
          </b>
        </span>
      }
    >
      <ul className="grid gap-2.5 md:grid-cols-2">
        {shown.map((account) => {
          const Icon = account.kind === 'cash' ? Wallet : Landmark;
          return (
            <li
              key={account.id}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 rounded-xl border border-slate-200 bg-white p-3 sm:grid-cols-[auto_minmax(0,1fr)_14rem]"
            >
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-[10px] bg-brand-100 text-brand-700"
              >
                <Icon className="size-4.5" />
              </span>
              <span className="flex min-w-0 flex-col">
                <b
                  id={`opening-money-${account.id}`}
                  className="truncate text-sm text-slate-800"
                >
                  {convertToPersianDigits(account.name)}
                </b>
                <span className="text-xs text-slate-500">
                  {account.kind === 'cash' ? 'صندوق' : `بانک ${account.bank}`}
                </span>
              </span>
              <div
                role="group"
                aria-labelledby={`opening-money-${account.id}`}
                className="col-span-2 sm:col-span-1"
              >
                <PersianNumericInput
                  value={amountOf(account.id)}
                  onChange={(amount) => form.setMoney(account.id, amount)}
                  isPrice
                  readOnly={false}
                  placeholder="۰ ریال"
                />
              </div>
            </li>
          );
        })}
      </ul>
      {!hasBank && (
        <p className="mt-3 text-[13px] text-slate-600">
          حساب بانکی هنوز تعریف نشده است. حساب‌ها را در{' '}
          <Link
            to={ACCOUNTING}
            onClick={() => setActiveTab('treasury')}
            className="font-bold text-brand-800 underline-offset-4 hover:underline"
          >
            حسابداری › صندوق و بانک
          </Link>{' '}
          اضافه کنید.
        </p>
      )}
    </FormCard>
  );
}
