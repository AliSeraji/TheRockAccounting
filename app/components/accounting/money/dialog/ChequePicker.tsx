import type { ReactNode } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from '~/components/ui/select';
import { cn } from '~/lib/utils';
import type { Cheque } from '~/store/accounting/types';
import ChequeSummary from './ChequeSummary';

// «خرج چک»: picks one of the customers' cheques the company holds, to pass
// on to the person paid. Once picked, the field is the cheque's box with
// «تغییر چک»; its amount is the cheque's own.
export default function ChequePicker({
  value,
  options,
  onPick,
}: {
  value: string;
  // The cheques that can be picked, the picked one included.
  options: Cheque[];
  onPick: (cheque: Cheque) => void;
}): ReactNode {
  const picked = options.find((cheque) => cheque.id === value);
  const none = options.length === 0;

  return (
    <div className="flex flex-col gap-1.5">
      <Select
        value={value}
        onValueChange={(id) => {
          const cheque = options.find((option) => option.id === id);
          if (cheque) onPick(cheque);
        }}
        disabled={none}
      >
        <SelectTrigger
          dir="rtl"
          aria-label="چک نزد ما"
          // Once picked, the trigger is the cheque's box. The trigger clamps
          // its span to one line, which would undo the box's own flex row.
          className={cn(
            picked &&
              'h-auto border-0 bg-transparent p-0 hover:border-0 data-[state=open]:ring-0 [&>span]:flex! [&>svg]:hidden'
          )}
        >
          {picked ? (
            <ChequeSummary
              cheque={picked}
              trailing={
                <span className="shrink-0 rounded-[10px] border border-slate-300 bg-white px-3 py-1.5 text-[13px] text-brand-800">
                  تغییر چک
                </span>
              }
            />
          ) : (
            <span className="text-slate-500">
              {none ? 'چکی نزد ما نیست' : 'یک چک نزد ما را انتخاب کنید'}
            </span>
          )}
        </SelectTrigger>
        <SelectContent dir="rtl">
          {options.map((cheque) => (
            <SelectItem key={cheque.id} value={cheque.id}>
              <ChequeSummary
                cheque={cheque}
                className="border-0 bg-transparent p-0"
              />
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="pr-1 text-xs text-slate-600">
        فقط چک‌های «نزد ما» قابل انتخاب‌اند؛ مبلغ همان مبلغ چک است و وضعیت آن
        «خرج شد» می‌شود.
      </p>
    </div>
  );
}
