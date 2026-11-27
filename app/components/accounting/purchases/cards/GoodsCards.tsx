import type { ReactNode } from 'react';
import IdentityFrame, {
  IDENTITY_CODE_INPUT,
  IDENTITY_TYPE_INPUT,
} from '~/components/invoice/row-cards/IdentityFrame';
import NumberField from '~/components/invoice/row-cards/NumberField';
import PriceStrip from '~/components/invoice/row-cards/PriceStrip';
import RowCardList from '~/components/invoice/row-cards/RowCardList';
import { CARD_LABEL, CARD_VALUE } from '~/components/invoice/row-cards/styles';
import { formatAmount } from '~/components/invoice/row-cards/summary';
import { cn } from '~/lib/utils';
import { isFilledLine } from '~/store/accounting/helpers/purchaseLines';
import type { GoodsPurchaseLine } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import StockPicker from '../editor/lines/StockPicker';
import type { StockOption } from '../editor/lines/stockLink';
import { goodsLineSummary } from './summary';

// A goods purchase's rows on a phone. The unit is read from the item. With
// `edit` they are the editor's forms; without it they show a saved
// document's rows.
export default function GoodsCards({
  lines,
  edit,
  totals,
}: {
  lines: GoodsPurchaseLine[];
  edit?: {
    options: StockOption[];
    onNewItem: (line: GoodsPurchaseLine) => void;
  };
  totals?: ReactNode;
}): ReactNode {
  const update = useAccountingStore((state) => state.updateDraftLine);
  const remove = useAccountingStore((state) => state.removeDraftLine);
  const add = useAccountingStore((state) => state.addDraftLine);

  return (
    <RowCardList
      items={lines}
      isFilled={(line) => isFilledLine('goods', line)}
      summarize={goodsLineSummary}
      onRemove={edit && remove}
      renderBody={(line, autoFocus) => (
        <>
          {edit && (
            <IdentityFrame
              typeLabel="شرح کالا"
              codeLabel="کد"
              autoFocus={autoFocus ? 'type' : undefined}
              type={
                <StockPicker
                  line={line}
                  field="name"
                  options={edit.options}
                  onNewItem={() => edit.onNewItem(line)}
                  placeholder="شرح کالا"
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
          <div className="grid grid-cols-2 gap-2">
            <div className="flex min-w-0 flex-col gap-1">
              <span className={cn('truncate text-center', CARD_LABEL)}>
                واحد
              </span>
              <span className={CARD_VALUE}>{line.unit || '—'}</span>
            </div>
            <NumberField
              label="مقدار"
              value={line.quantity}
              onChange={edit && ((quantity) => update(line.id, { quantity }))}
            />
          </div>
          <PriceStrip
            label="بهای واحد (ریال)"
            price={line.price}
            onPriceChange={edit && ((price) => update(line.id, { price }))}
            addItem={edit && add}
            total={formatAmount(line.total)}
          />
        </>
      )}
      totals={totals}
    />
  );
}
