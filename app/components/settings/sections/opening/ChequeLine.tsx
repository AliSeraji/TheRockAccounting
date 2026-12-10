import type { ReactNode } from 'react';
import { Trash2 } from 'lucide-react';
import ChequeFields from '~/components/accounting/money/dialog/ChequeFields';
import ChequeSummary from '~/components/accounting/money/dialog/ChequeSummary';
import FormField from '~/components/accounting/shared/FormField';
import PersonPicker from '~/components/accounting/shared/PersonPicker';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { SegmentedControl } from '~/components/ui/segmented-control';
import { cn, convertToPersianDigits } from '~/lib/utils';
import type {
  Cheque,
  ChequeDirection,
  MoneyInstrument,
  OpeningCheque,
} from '~/store/accounting/types';

const DIRECTIONS = [
  { value: 'received', label: 'دریافتی، نزد ما' },
  { value: 'issued', label: 'صادره، پاس‌نشده' },
];

// The line as the receipt and payment forms' cheque fields take it: a
// received cheque, or one issued from a bank account.
const asInstrument = (line: OpeningCheque): MoneyInstrument => ({
  id: line.id,
  method: line.direction === 'received' ? 'cheque' : 'issuedCheque',
  amount: line.amount,
  accountId: line.accountId,
  reference: '',
  cheque: {
    sayadId: line.sayadId,
    serial: line.serial,
    bank: line.bank,
    drawer: line.drawer,
    dueDate: line.dueDate,
  },
});

const fromInstrument = ({
  amount,
  accountId,
  cheque,
}: Partial<MoneyInstrument>): Partial<OpeningCheque> => ({
  ...(amount !== undefined && { amount }),
  ...(accountId !== undefined && { accountId }),
  ...cheque,
});

// One cheque in the opening: a customer's cheque in our hands, or one of
// ours not yet cleared, with who it came from or was written to and what
// is written on it (the receipt and payment forms' fields). Once saved, a
// cheque that has moved on shows as a box and doesn't change, and one with
// any history can't be removed (no `onRemove`).
export default function ChequeLine({
  line,
  index,
  cheque,
  onChange,
  onRemove,
}: {
  line: OpeningCheque;
  index: number;
  // The cheque record the saved line became, once it has moved on.
  cheque?: Cheque;
  onChange: (change: Partial<OpeningCheque>) => void;
  onRemove?: () => void;
}): ReactNode {
  const received = line.direction === 'received';
  const locked = cheque !== undefined;
  const name = `چک ردیف ${convertToPersianDigits(index + 1)}`;
  const personLabel = received ? 'دریافت‌شده از' : 'در وجه';

  return (
    <li
      className={cn(
        'flex flex-col gap-2.5 rounded-xl border p-3',
        received
          ? 'border-brand-300 bg-brand-50'
          : 'border-money-out/25 bg-money-out/3'
      )}
    >
      <div className="flex items-center justify-between gap-2">
        {locked ? (
          <b className="text-sm text-slate-800">
            {received ? 'چک دریافتی' : 'چک صادره'}
          </b>
        ) : (
          <SegmentedControl
            value={line.direction}
            onChange={(direction) =>
              onChange({ direction: direction as ChequeDirection })
            }
            options={DIRECTIONS}
            label={`نوع ${name}`}
          />
        )}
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

      {cheque ? (
        <>
          <FormField label={personLabel}>
            <Input value={convertToPersianDigits(line.personName)} readOnly />
          </FormField>
          <ChequeSummary cheque={cheque} />
          <p className="pr-1 text-xs text-slate-600">
            این چک پس از افتتاحیه گردش داشته؛ مبلغ، مشخصات و شخص آن تغییر
            نمی‌کند.
          </p>
        </>
      ) : (
        <>
          <FormField label={personLabel}>
            <PersonPicker
              name={line.personName}
              personId={line.personId}
              onChange={(personName, personId = '') =>
                onChange({ personName, personId })
              }
              allowNew={false}
              placeholder="از فهرست اشخاص"
            />
          </FormField>
          <ChequeFields
            instrument={asInstrument(line)}
            personName={line.personName}
            accountLabel="از دسته‌چک"
            onChange={(change) => onChange(fromInstrument(change))}
          />
        </>
      )}
    </li>
  );
}
