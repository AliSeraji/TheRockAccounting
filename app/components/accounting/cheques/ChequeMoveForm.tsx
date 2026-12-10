import { useState, type ReactNode } from 'react';
import { Info } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import DateInput from '~/components/invoice/DateInput';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Alert } from '~/components/warehouse/Alert';
import { todayJalali } from '~/lib/jalali';
import { cn, convertToPersianDigits } from '~/lib/utils';
import { reopens, stepAccount } from '~/store/accounting/helpers/cheques';
import { DEFAULT_CASH_ID } from '~/store/accounting/helpers/treasury';
import type { Cheque, ChequeMove } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { defaultAccount } from '../money/dialog/useMoneyForm';
import AccountSelect from '../shared/AccountSelect';
import { STEP_TITLES } from '../shared/documents';
import FormField from '../shared/FormField';
import { moveEffect, movePicks } from './moves';

// The form of one move, opened from the cheque's actions in place of its
// buttons: the date, the account when the move picks one, a note, and what
// the move will do to the balances. Confirming it is the confirmation.
export default function ChequeMoveForm({
  cheque,
  move,
  onClose,
}: {
  cheque: Cheque;
  move: ChequeMove;
  // Called after the move is saved, and on «انصراف».
  onClose: () => void;
}): ReactNode {
  const moveCheque = useAccountingStore((state) => state.moveCheque);
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const picks = movePicks(cheque, move);
  const [date, setDate] = useState(todayJalali);
  const [accountId, setAccountId] = useState(() =>
    picks === 'bank' ? defaultAccount('transfer', accounts) : DEFAULT_CASH_ID
  );
  const [note, setNote] = useState('');
  const [problems, setProblems] = useState<string[]>([]);
  const draft = { move, date, accountId: picks ? accountId : '', note };
  const account =
    accounts.find((a) => a.id === stepAccount(cheque, draft))?.name ?? '';
  const title = STEP_TITLES[cheque.direction][move];

  const save = () => {
    const result = moveCheque(cheque.id, draft);
    if (!result.ok) {
      setProblems(result.problems);
      return;
    }
    toast.success(`${title} ${convertToPersianDigits(cheque.serial)} ثبت شد.`);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      role="group"
      aria-label={title}
      className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
    >
      <h3 className="text-sm font-extrabold text-slate-900">{title}</h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="تاریخ">
          <DateInput
            value={date}
            onChange={setDate}
            placeholder="انتخاب تاریخ"
            inDialog
          />
        </FormField>
        {picks && (
          <FormField
            label={picks === 'bank' ? 'به حساب بانکی' : 'به صندوق یا حساب'}
          >
            <AccountSelect
              value={accountId}
              onChange={setAccountId}
              kind={picks === 'bank' ? 'bank' : undefined}
              label={picks === 'bank' ? 'به حساب بانکی' : 'به صندوق یا حساب'}
            />
          </FormField>
        )}
        <FormField label="شرح" optional className="sm:col-span-2">
          <Input
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="مثلاً شماره پیگیری بانک"
          />
        </FormField>
      </div>
      <p
        className={cn(
          'flex items-start gap-2 rounded-lg px-3 py-2 text-xs leading-6',
          reopens(cheque, move)
            ? 'bg-red-50 text-red-800'
            : 'bg-slate-50 text-slate-600'
        )}
      >
        <Info className="mt-1 size-3.5 shrink-0" aria-hidden="true" />
        {moveEffect(cheque, move, account)}
      </p>
      <div className="flex justify-end gap-2">
        <Button
          variant="outline"
          onClick={onClose}
          className="hover:cursor-pointer"
        >
          انصراف
        </Button>
        <Button
          onClick={save}
          className="bg-brand-800 font-bold text-white hover:cursor-pointer hover:bg-brand-900"
        >
          ثبت {title}
        </Button>
      </div>

      <Alert
        open={problems.length > 0}
        set={() => setProblems([])}
        title={`ثبت ${title} ممکن نیست`}
        description={problems.join('؛ ')}
        variant="error"
      />
    </motion.div>
  );
}
