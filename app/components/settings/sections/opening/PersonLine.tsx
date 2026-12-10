import type { ReactNode } from 'react';
import { Trash2 } from 'lucide-react';
import FormField from '~/components/accounting/shared/FormField';
import PersonPicker from '~/components/accounting/shared/PersonPicker';
import { formatRials } from '~/components/accounting/shared/format';
import PersianNumericInput from '~/components/invoice/PersianNumericInput';
import { Button } from '~/components/ui/button';
import { SegmentedControl } from '~/components/ui/segmented-control';
import { convertToPersianDigits } from '~/lib/utils';
import type { MoneyDirection, OpeningPerson } from '~/store/accounting/types';

const SIDES = [
  { value: 'owes', label: 'بدهکار' },
  { value: 'owed', label: 'بستانکار' },
];

// What receipts or payments settled of a saved opening balance.
export type Settled = { amount: number; direction: MoneyDirection };

// One person's opening balance: who, which side, how much. The amount is
// kept signed (− when the company owed them), so the side is its sign; a
// lone «-» keeps «بستانکار» before any digit is typed. A balance that
// receipts or payments settled (`settled`) stays, and says so.
export default function PersonLine({
  line,
  index,
  settled,
  onChange,
  onRemove,
}: {
  line: OpeningPerson;
  index: number;
  settled: Settled | null;
  onChange: (change: Partial<OpeningPerson>) => void;
  onRemove: () => void;
}): ReactNode {
  const owed = line.amount.startsWith('-');
  const digits = line.amount.replace(/^-/, '');
  const sign = (side: string) => (side === 'owed' ? '-' : '');
  const name = `مانده ردیف ${convertToPersianDigits(index + 1)}`;

  return (
    <li className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-3">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2.5 md:grid-cols-[minmax(0,1fr)_auto_13rem_auto]">
        <FormField label="شخص" className="col-span-2 md:col-span-1">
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
        <FormField label="وضعیت">
          <SegmentedControl
            value={owed ? 'owed' : 'owes'}
            onChange={(side) => onChange({ amount: sign(side) + digits })}
            options={SIDES}
            label={`وضعیت ${name}`}
            className="max-w-fit"
          />
        </FormField>
        <FormField label="مبلغ (ریال)" className="col-span-2 md:col-span-1">
          <PersianNumericInput
            value={digits}
            onChange={(value) =>
              onChange({ amount: sign(owed ? 'owed' : 'owes') + value })
            }
            isPrice
            readOnly={false}
            placeholder="۰"
          />
        </FormField>
        <Button
          variant="ghost"
          size="icon"
          onClick={onRemove}
          disabled={settled !== null}
          aria-label={`حذف ${name}`}
          className="col-start-2 row-start-2 size-9 text-slate-500 hover:cursor-pointer hover:text-red-700 md:col-start-4 md:row-start-1"
        >
          <Trash2 />
        </Button>
      </div>
      {settled && (
        <p className="pr-1 text-xs text-slate-600">
          {formatRials(settled.amount)} ریال از این مانده با{' '}
          {settled.direction === 'receipt' ? 'دریافت‌ها' : 'پرداخت‌ها'} تسویه
          شده است؛ مانده کمتر از آن نمی‌شود و ردیف حذف نمی‌شود.
        </p>
      )}
    </li>
  );
}
