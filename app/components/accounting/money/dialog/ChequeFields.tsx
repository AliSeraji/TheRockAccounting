import type { ReactNode } from 'react';
import { DigitsInput } from '~/components/customers/fields';
import DateInput from '~/components/invoice/DateInput';
import PersianNumericInput from '~/components/invoice/PersianNumericInput';
import { Input } from '~/components/ui/input';
import type { ChequeDetails, MoneyInstrument } from '~/store/accounting/types';
import AccountSelect from '../../shared/AccountSelect';
import BankInput from '../../shared/BankInput';
import FormField from '../../shared/FormField';
import { EMPTY_CHEQUE } from './useMoneyForm';

// What is written on a cheque the line takes or writes. A received cheque
// (receipt artboard): amount, due date and Sayad ID, then its bank, serial
// and drawer, who is the person unless typed. An issued cheque (payment
// artboard): amount, the bank account it is drawn on and due date, then its
// serial and Sayad ID.
export default function ChequeFields({
  instrument,
  personName,
  accountLabel,
  onChange,
}: {
  instrument: MoneyInstrument;
  personName: string;
  // The bank account field's label: «از دسته‌چک».
  accountLabel: string;
  onChange: (change: Partial<MoneyInstrument>) => void;
}): ReactNode {
  const cheque = instrument.cheque ?? EMPTY_CHEQUE;
  const write = (change: Partial<ChequeDetails>) =>
    onChange({ cheque: { ...cheque, ...change } });
  const issued = instrument.method === 'issuedCheque';

  const dueDate = (
    <FormField label="تاریخ سررسید">
      <DateInput
        value={cheque.dueDate}
        onChange={(date) => write({ dueDate: date })}
        placeholder="انتخاب تاریخ"
        inDialog
      />
    </FormField>
  );
  const sayadId = (className?: string) => (
    <FormField label="شناسه صیادی" className={className}>
      <DigitsInput
        value={cheque.sayadId}
        onChange={(digits) => write({ sayadId: digits })}
        maxLength={16}
        placeholder="۱۶ رقم"
        className="tracking-wide"
      />
    </FormField>
  );
  const serial = (
    <FormField label="سریال">
      <DigitsInput
        value={cheque.serial}
        onChange={(digits) => write({ serial: digits })}
      />
    </FormField>
  );

  return (
    <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3">
      <FormField label="مبلغ (ریال)" className="col-span-2 md:col-span-1">
        <PersianNumericInput
          value={instrument.amount}
          onChange={(value) => onChange({ amount: value })}
          isPrice
          readOnly={false}
          placeholder="۰"
        />
      </FormField>
      {issued ? (
        <>
          <FormField label={accountLabel} className="col-span-2 md:col-span-1">
            <AccountSelect
              kind="bank"
              value={instrument.accountId}
              onChange={(accountId) => onChange({ accountId })}
              label={accountLabel}
            />
          </FormField>
          {dueDate}
          {serial}
          {sayadId('col-span-2')}
        </>
      ) : (
        <>
          {dueDate}
          {sayadId()}
          <FormField label="بانک">
            <BankInput
              value={cheque.bank}
              onChange={(bank) => write({ bank })}
            />
          </FormField>
          {serial}
          <FormField
            label="صادرکننده"
            optional
            className="col-span-2 md:col-span-1"
          >
            <Input
              value={cheque.drawer}
              onChange={(e) => write({ drawer: e.target.value })}
              placeholder={personName || 'نام صادرکننده'}
            />
          </FormField>
        </>
      )}
    </div>
  );
}
