import type { ReactNode } from 'react';
import { Trash2 } from 'lucide-react';
import { DigitsInput } from '~/components/customers/fields';
import PersianNumericInput from '~/components/invoice/PersianNumericInput';
import { Button } from '~/components/ui/button';
import { SegmentedControl } from '~/components/ui/segmented-control';
import { cn, convertToPersianDigits } from '~/lib/utils';
import { parseAmount } from '~/store/accounting/helpers/ledger';
import { DIRECTION_METHODS } from '~/store/accounting/helpers/money';
import type {
  Cheque,
  MoneyDirection,
  MoneyInstrument,
  MoneyMethod,
} from '~/store/accounting/types';
import AccountSelect from '../../shared/AccountSelect';
import FormField from '../../shared/FormField';
import { formatRials } from '../../shared/format';
import { METHOD_LABELS } from '../common';
import ChequeFields from './ChequeFields';
import ChequePicker from './ChequePicker';
import ChequeSummary from './ChequeSummary';
import { FORM_TEXT } from './texts';

const AMOUNT_CLASS: Record<MoneyDirection, string> = {
  receipt: 'text-money-in',
  payment: 'text-money-out',
};

// The cheque lines are tinted as in the artboards: a customer's cheque in
// cream, one the company issues in a pale blue.
const CARD_CLASS: Record<MoneyMethod, string> = {
  cash: 'border-slate-200 bg-white',
  transfer: 'border-slate-200 bg-white',
  cheque: 'border-brand-300 bg-brand-50',
  endorsedCheque: 'border-brand-300 bg-brand-50',
  issuedCheque: 'border-money-out/25 bg-money-out/[0.03]',
};

// One way the money moved: cash through a cash box, a transfer through a
// bank account with its tracking number, or a cheque: one received, one
// issued, or a customer's cheque passed on. A cheque that has moved on
// since the document was saved shows as a box and doesn't change. On
// phones the card is headed «روش n · amount» with the method switch under
// it; from md up the switch leads the card and the amount sits at its end.
export default function InstrumentCard({
  instrument,
  index,
  direction,
  personName,
  cheque,
  locked,
  passable,
  onChange,
  onPick,
  onRemove,
}: {
  instrument: MoneyInstrument;
  index: number;
  direction: MoneyDirection;
  // The document's person: a received cheque's drawer unless typed.
  personName: string;
  // The cheque the line holds, once saved or picked.
  cheque?: Cheque;
  locked: boolean;
  // The cheques a passed-on line can pick.
  passable: Cheque[];
  onChange: (change: Partial<MoneyInstrument>) => void;
  onPick: (cheque: Cheque) => void;
  // Left out for the only instrument, and for a cheque that stays.
  onRemove?: () => void;
}): ReactNode {
  const text = FORM_TEXT[direction];
  const name = `روش ${convertToPersianDigits(index + 1)}`;
  const amount = formatRials(parseAmount(instrument.amount) || 0);
  const { method } = instrument;
  const accountLabel = text.account[method] ?? '';
  const options = DIRECTION_METHODS[direction].map((value) => ({
    value,
    label: METHOD_LABELS[value],
  }));

  const body = () => {
    if (locked && cheque) {
      return (
        <>
          <ChequeSummary cheque={cheque} />
          <p className="pr-1 text-xs text-slate-600">
            این چک پس از ثبت گردش داشته؛ مبلغ و مشخصات آن تغییر نمی‌کند.
          </p>
        </>
      );
    }
    if (method === 'cheque' || method === 'issuedCheque') {
      return (
        <ChequeFields
          instrument={instrument}
          personName={personName}
          accountLabel={accountLabel}
          onChange={onChange}
        />
      );
    }
    if (method === 'endorsedCheque') {
      return (
        <ChequePicker
          value={instrument.chequeId ?? ''}
          options={passable}
          onPick={onPick}
        />
      );
    }
    const isTransfer = method === 'transfer';
    return (
      <div
        className={cn(
          'grid grid-cols-2 gap-2.5',
          isTransfer ? 'md:grid-cols-3' : 'md:grid-cols-2'
        )}
      >
        <FormField label="مبلغ (ریال)" className="col-span-2 md:col-span-1">
          <PersianNumericInput
            value={instrument.amount}
            onChange={(value) => onChange({ amount: value })}
            isPrice
            readOnly={false}
            placeholder="۰"
          />
        </FormField>
        <FormField
          label={accountLabel}
          className={cn(!isTransfer && 'col-span-2 md:col-span-1')}
        >
          <AccountSelect
            kind={isTransfer ? 'bank' : 'cash'}
            value={instrument.accountId}
            onChange={(accountId) => onChange({ accountId })}
            label={accountLabel}
          />
        </FormField>
        {isTransfer && (
          <FormField label="شماره پیگیری" optional>
            <DigitsInput
              value={instrument.reference}
              onChange={(reference) => onChange({ reference })}
            />
          </FormField>
        )}
      </div>
    );
  };

  return (
    <div
      className={cn(
        'flex flex-col gap-2.5 rounded-xl border p-3',
        CARD_CLASS[method]
      )}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 md:grid-cols-[auto_minmax(0,1fr)_auto]">
        <span className="text-xs text-slate-600 md:hidden">
          {name} ·{' '}
          <b className={cn('text-sm', AMOUNT_CLASS[direction])}>{amount}</b>
        </span>
        {locked ? (
          <span className="col-span-2 row-start-2 text-sm font-bold text-slate-800 md:col-span-1 md:row-start-1">
            {METHOD_LABELS[method]}
          </span>
        ) : (
          <SegmentedControl
            value={method}
            onChange={(value) => onChange({ method: value as MoneyMethod })}
            options={options}
            label={name}
            fullWidth
            className="col-span-2 row-start-2 md:col-span-1 md:row-start-1 md:w-fit"
          />
        )}
        <span
          className={cn(
            'hidden text-end text-[13px] font-bold md:block',
            AMOUNT_CLASS[direction]
          )}
        >
          {amount} ریال
        </span>
        {onRemove && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onRemove}
            aria-label={`حذف ${name}`}
            className="size-9 text-slate-500 hover:cursor-pointer hover:text-red-700"
          >
            <Trash2 />
          </Button>
        )}
      </div>

      {body()}
    </div>
  );
}
