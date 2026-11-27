import type { ReactNode } from 'react';
import {
  BLOCK_MEASURE_UNIT,
  BLOCK_SIZE_FIELDS,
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
import StoneTypeInput from '~/components/invoice/StoneTypeInput';
import type { StoneSuggestion } from '~/components/invoice/types';
import { cn, convertToPersianDigits } from '~/lib/utils';
import { isFilledLine } from '~/store/accounting/helpers/purchaseLines';
import type { BlockPurchaseLine } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { blockLineSummary } from './summary';

// A block purchase's rows on a phone. `codeOf` gives each row's block code,
// or the one saving will give it ('' while the row is blank). With `edit`
// they are the editor's forms; without it they show a saved document's rows.
export default function BlockCards({
  lines,
  codeOf,
  edit,
  totals,
}: {
  lines: BlockPurchaseLine[];
  codeOf: (line: BlockPurchaseLine) => string;
  edit?: { types: StoneSuggestion[] };
  totals?: ReactNode;
}): ReactNode {
  const update = useAccountingStore((state) => state.updateDraftLine);
  const remove = useAccountingStore((state) => state.removeDraftLine);
  const add = useAccountingStore((state) => state.addDraftLine);

  return (
    <RowCardList
      items={lines}
      isFilled={(line) => isFilledLine('block', line)}
      summarize={(line) => blockLineSummary(line, codeOf(line))}
      onRemove={edit && remove}
      renderBody={(line, autoFocus) => (
        <>
          {edit && (
            <IdentityFrame
              typeLabel="نوع کوپ سنگ"
              codeLabel="کد کوپ"
              autoFocus={autoFocus ? 'type' : undefined}
              type={
                <StoneTypeInput
                  suggestions={edit.types}
                  value={convertToPersianDigits(line.name)}
                  onChange={(name) => update(line.id, { name })}
                  placeholder="نوع کوپ سنگ"
                  className={IDENTITY_TYPE_INPUT}
                />
              }
              // Given on save, so it is shown, never typed.
              code={
                <span
                  className={cn(
                    IDENTITY_CODE_INPUT,
                    'flex items-center justify-center text-xs'
                  )}
                >
                  {convertToPersianDigits(codeOf(line)) || 'خودکار'}
                </span>
              }
            />
          )}
          <div className="grid grid-cols-4 gap-2">
            {BLOCK_SIZE_FIELDS.map(({ label, field }) => (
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
            label="بهای هر مترمکعب (ریال)"
            price={line.price}
            onPriceChange={edit && ((price) => update(line.id, { price }))}
            addItem={edit && add}
            measure={formatMeasure(line.volume, BLOCK_MEASURE_UNIT)}
            total={formatAmount(line.total)}
          />
        </>
      )}
      totals={totals}
    />
  );
}
