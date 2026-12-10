import type { ReactNode } from 'react';
import { Plus } from 'lucide-react';
import SuggestInput from '~/components/invoice/SuggestInput';
import { convertToPersianDigits, matchesQuery } from '~/lib/utils';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import {
  linkChange,
  typedChange,
  type StockLine,
  type StockOption,
} from './stockLink';

const NEW_ITEM = 'new';
type Choice = StockOption | typeof NEW_ITEM;

// A stone or goods row's code or name, with the warehouse's items to pick
// from (their code, name and stock), and with `onNewItem` «کالای جدید…»
// last, which opens the warehouse form to create one. A حواله مصرف has no
// use for a new item, which holds nothing yet.
export default function StockPicker({
  line,
  field,
  options,
  onNewItem,
  placeholder,
  className,
}: {
  line: StockLine;
  field: 'code' | 'name';
  options: StockOption[];
  onNewItem?: () => void;
  placeholder?: string;
  className?: string;
}): ReactNode {
  const update = useAccountingStore((state) => state.updateDraftLine);
  const value = line[field];
  const matching = options.filter((option) =>
    matchesQuery(option[field], value)
  );
  const choices: Choice[] = onNewItem ? [...matching, NEW_ITEM] : matching;

  return (
    <SuggestInput<Choice>
      value={convertToPersianDigits(value)}
      onChange={(typed) =>
        update(line.id, typedChange(line, field, typed, options))
      }
      // Nothing is picked by Enter alone, so it can't open the new-item form
      // by accident.
      autoHighlight={false}
      options={choices}
      getKey={(choice) => (choice === NEW_ITEM ? NEW_ITEM : choice.id)}
      isSelected={(choice) => choice !== NEW_ITEM && choice.id === line.stockId}
      onSelect={(choice) =>
        choice === NEW_ITEM
          ? onNewItem?.()
          : update(line.id, linkChange(line, choice))
      }
      renderOption={(choice) =>
        choice === NEW_ITEM ? (
          <span className="flex items-center gap-1.5 font-bold text-brand-900">
            <Plus className="size-4" aria-hidden="true" />
            کالای جدید… (فرم انبار)
          </span>
        ) : (
          <span className="flex items-center justify-between gap-3">
            <span className="truncate">
              <b className="font-bold">{convertToPersianDigits(choice.code)}</b>
              {' · '}
              {convertToPersianDigits(choice.name)}
            </span>
            <span className="shrink-0 text-xs text-slate-500">
              موجودی {choice.stock}
            </span>
          </span>
        )
      }
      placeholder={placeholder}
      className={className}
      popoverClassName="w-76"
    />
  );
}
