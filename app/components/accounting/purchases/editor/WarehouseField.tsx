import type { ReactNode } from 'react';
import { Input } from '~/components/ui/input';
import { SegmentedControl } from '~/components/ui/segmented-control';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select';
import { warehouseTitle } from '~/components/warehouse/common';
import { purchaseWarehouse } from '~/store/accounting/helpers/purchases';
import type { PurchaseWarehouseId } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import FormField from '../../shared/FormField';
import { useLineReset } from './useLineReset';

const GOODS_OPTIONS = [
  { value: 'misc', label: 'متفرقه' },
  { value: 'raw', label: 'تولید (مواد اولیه)' },
];

// A box in the field's place when the kind decides the warehouse.
function FixedWarehouse({
  text,
  hint,
}: {
  text: string;
  hint?: string;
}): ReactNode {
  return (
    <div className="relative">
      <Input
        value={text}
        readOnly
        tabIndex={-1}
        className="cursor-default bg-slate-50 text-slate-700"
      />
      {hint && (
        <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-[11px] text-slate-500">
          {hint}
        </span>
      )}
    </div>
  );
}

// Where the document's goods go: main or secondary for stone, misc or raw
// for goods. A block purchase always goes to the block warehouse, and an
// expense to none. A حواله مصرف takes its goods out of misc or raw.
export default function WarehouseField(): ReactNode {
  const kind = useAccountingStore((state) => state.draft.kind);
  const warehouse = useAccountingStore((state) =>
    purchaseWarehouse(state.draft)
  );
  const setDraftWarehouse = useAccountingStore(
    (state) => state.setDraftWarehouse
  );
  const secondaryOn = useWarehouseStore((state) => state.enabled.secondary);
  const { confirm, dialog } = useLineReset();

  const change = (next: string) =>
    confirm(() => setDraftWarehouse(next as PurchaseWarehouseId));
  const label =
    kind === 'expense'
      ? 'انبار'
      : kind === 'consumption'
        ? 'انبار مبدأ'
        : 'انبار مقصد';

  return (
    <FormField label={label}>
      {kind === 'stone' && (
        <Select value={warehouse ?? ''} onValueChange={change}>
          <SelectTrigger dir="rtl">
            <SelectValue />
          </SelectTrigger>
          <SelectContent dir="rtl">
            <SelectItem value="main">{warehouseTitle('main')}</SelectItem>
            <SelectItem value="secondary" disabled={!secondaryOn}>
              {warehouseTitle('secondary')}
              {!secondaryOn && ' (غیرفعال)'}
            </SelectItem>
          </SelectContent>
        </Select>
      )}
      {(kind === 'goods' || kind === 'consumption') && (
        <SegmentedControl
          value={warehouse ?? ''}
          onChange={change}
          options={GOODS_OPTIONS}
          label={label}
          fullWidth
        />
      )}
      {kind === 'block' && (
        <FixedWarehouse text={warehouseTitle('block')} hint="ثابت برای کوپ" />
      )}
      {kind === 'expense' && <FixedWarehouse text="هزینه به انبار نمی‌رود" />}
      {dialog}
    </FormField>
  );
}
