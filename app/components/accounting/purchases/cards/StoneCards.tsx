import type { ReactNode } from 'react';
import {
  STONE_MEASURE_UNIT,
  STONE_SIZE_FIELDS,
} from '~/components/invoice/row-cards/fields';
import IdentityFrame, {
  IDENTITY_CODE_INPUT,
  IDENTITY_TYPE_INPUT,
} from '~/components/invoice/row-cards/IdentityFrame';
import NumberField from '~/components/invoice/row-cards/NumberField';
import PriceStrip from '~/components/invoice/row-cards/PriceStrip';
import RowCardList from '~/components/invoice/row-cards/RowCardList';
import {
  formatAmount,
  formatMeasure,
} from '~/components/invoice/row-cards/summary';
import { isFilledLine } from '~/store/accounting/helpers/purchaseLines';
import type { StonePurchaseLine } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import StockPicker from '../editor/lines/StockPicker';
import type { StockOption } from '../editor/lines/stockLink';
import { stoneLineSummary } from './summary';

// A stone purchase's rows on a phone, one card each. With `edit` they are
// the editor's forms; without it they show a saved document's rows.
export default function StoneCards({
  lines,
  edit,
  totals,
}: {
  lines: StonePurchaseLine[];
  edit?: {
    options: StockOption[];
    onNewItem: (line: StonePurchaseLine) => void;
  };
  totals?: ReactNode;
}): ReactNode {
  const update = useAccountingStore((state) => state.updateDraftLine);
  const remove = useAccountingStore((state) => state.removeDraftLine);
  const add = useAccountingStore((state) => state.addDraftLine);

  return (
    <RowCardList
      items={lines}
      isFilled={(line) => isFilledLine('stone', line)}
      summarize={stoneLineSummary}
      onRemove={edit && remove}
      renderBody={(line, autoFocus) => (
        <>
          {edit && (
            <IdentityFrame
              typeLabel="نوع سنگ"
              codeLabel="کد"
              autoFocus={autoFocus ? 'type' : undefined}
              type={
                <StockPicker
                  line={line}
                  field="name"
                  options={edit.options}
                  onNewItem={() => edit.onNewItem(line)}
                  placeholder="نوع سنگ"
                  className={IDENTITY_TYPE_INPUT}
                />
              }
              code={
                <StockPicker
                  line={line}
                  field="code"
                  options={edit.options}
                  onNewItem={() => edit.onNewItem(line)}
                  placeholder="کد"
                  className={IDENTITY_CODE_INPUT}
                />
              }
            />
          )}
          <div className="grid grid-cols-4 gap-2">
            {STONE_SIZE_FIELDS.map(({ label, field }) => (
              <NumberField
                key={field}
                label={label}
                value={line[field]}
                onChange={
                  edit && ((value) => update(line.id, { [field]: value }))
                }
              />
            ))}
          </div>
          <PriceStrip
            label="بهای خرید (ریال)"
            price={line.price}
            onPriceChange={edit && ((price) => update(line.id, { price }))}
            addItem={edit && add}
            measure={formatMeasure(line.area, STONE_MEASURE_UNIT)}
            total={formatAmount(line.total)}
          />
        </>
      )}
      totals={totals}
    />
  );
}
