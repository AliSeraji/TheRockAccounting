import { useState, type ReactNode } from 'react';
import { Trash2 } from 'lucide-react';
import FormField from '~/components/accounting/shared/FormField';
import { formatRials } from '~/components/accounting/shared/format';
import PersianNumericInput from '~/components/invoice/PersianNumericInput';
import SuggestInput from '~/components/invoice/SuggestInput';
import { Button } from '~/components/ui/button';
import { convertToPersianDigits, matchesQuery, searchKey } from '~/lib/utils';
import { parseAmount } from '~/store/accounting/helpers/ledger';
import type { OpeningStock } from '~/store/accounting/types';
import type { ItemOption } from './itemOptions';

const labelOf = (option: ItemOption): string =>
  convertToPersianDigits(`${option.code} · ${option.name}`);

// One item's opening stock: the item, picked by code or name from its
// warehouse (items other rows already hold are left out), how much it
// held, and optionally what one cost; the value follows. Typing unlinks the
// row until an item is picked, or the typed code is exactly one item's.
export default function StockLine({
  line,
  index,
  options,
  onChange,
  onRemove,
}: {
  line: OpeningStock;
  index: number;
  // The warehouse's items this row may pick.
  options: ItemOption[];
  onChange: (change: Partial<OpeningStock>) => void;
  onRemove: () => void;
}): ReactNode {
  // What is being typed; null shows the linked item.
  const [query, setQuery] = useState<string | null>(null);
  const linked = options.find((option) => option.id === line.itemId);
  const typed = query ?? '';
  const matches = options.filter(
    (option) =>
      matchesQuery(option.code, typed) || matchesQuery(option.name, typed)
  );
  const name = `کالای ردیف ${convertToPersianDigits(index + 1)}`;
  const value = parseAmount(line.quantity) * parseAmount(line.unitCost);

  const pick = (option: ItemOption) => {
    setQuery(null);
    const volume = option.volume && option.volume !== '0' && option.volume;
    onChange({
      itemId: option.id,
      // A block's stock is its volume: offer the one its size gives.
      ...(volume && !line.quantity && { quantity: volume }),
    });
  };
  const type = (text: string) => {
    setQuery(text);
    if (line.itemId) onChange({ itemId: '' });
  };
  // Leaving the field on exactly one item's code picks it.
  const linkByCode = () => {
    if (query === null || line.itemId) return;
    const exact = options.filter(
      (option) => searchKey(option.code) === searchKey(query)
    );
    if (exact.length === 1) pick(exact[0]);
  };

  return (
    <li className="grid grid-cols-2 items-end gap-2.5 rounded-xl border border-slate-200 bg-white p-3 md:grid-cols-[minmax(0,1fr)_8rem_11rem_9rem_auto]">
      <FormField label="کالا" className="col-span-2 md:col-span-1">
        <SuggestInput
          value={query ?? (linked ? labelOf(linked) : '')}
          onChange={type}
          onBlur={linkByCode}
          autoHighlight={false}
          options={matches}
          getKey={(option) => option.id}
          isSelected={(option) => option.id === line.itemId}
          onSelect={pick}
          renderOption={(option) => (
            <span className="flex items-center justify-between gap-3">
              <span className="truncate">
                <b className="font-bold">
                  {convertToPersianDigits(option.code)}
                </b>
                {' · '}
                {convertToPersianDigits(option.name)}
              </span>
              <span className="shrink-0 text-xs text-slate-500">
                موجودی {option.stock}
              </span>
            </span>
          )}
          placeholder="کد یا نام کالا"
        />
      </FormField>
      <FormField
        label={linked ? `مقدار (${linked.unit})` : 'مقدار'}
        className="col-span-2 md:col-span-1"
      >
        <PersianNumericInput
          value={line.quantity}
          onChange={(quantity) => onChange({ quantity })}
          isPrice={false}
          readOnly={false}
          placeholder="۰"
        />
      </FormField>
      <FormField
        label="بهای واحد (ریال)"
        optional
        className="col-span-2 md:col-span-1"
      >
        <PersianNumericInput
          value={line.unitCost}
          onChange={(unitCost) => onChange({ unitCost })}
          isPrice
          readOnly={false}
          placeholder="۰"
        />
      </FormField>
      <div className="flex h-9 items-center rounded-md bg-slate-50 px-3 text-sm text-slate-700">
        <span className="sr-only">ارزش </span>
        {formatRials(value)} ریال
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={onRemove}
        aria-label={`حذف ${name}`}
        className="size-9 justify-self-end text-slate-500 hover:cursor-pointer hover:text-red-700"
      >
        <Trash2 />
      </Button>
    </li>
  );
}
