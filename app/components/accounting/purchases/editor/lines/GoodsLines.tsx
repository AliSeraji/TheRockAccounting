import type { ReactNode } from 'react';
import FloatingTable from '~/components/floating-table/FloatingTable';
import { MIN_TABLE_WIDTH } from '~/components/floating-table/styles';
import { useIsMobile } from '~/hooks/use-mobile';
import { handleArrowNavigation } from '~/lib/utils';
import { lineSummaries } from '~/store/accounting/helpers/purchaseLines';
import type { PurchaseDraft } from '~/store/accounting/types';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import GoodsCards from '../../cards/GoodsCards';
import { GOODS_TABLE } from './columns';
import GoodsRow from './GoodsRow';
import { goodsOptions } from './stockLink';
import { useNewStockItem } from './useNewStockItem';

// A goods purchase's rows, picked from the items of its warehouse (misc or
// raw). Phones get one card per row instead of the table.
export default function GoodsLines({
  draft,
}: {
  draft: Extract<PurchaseDraft, { kind: 'goods' }>;
}): ReactNode {
  const items = useWarehouseStore((state) => state[draft.warehouse]);
  const { open, dialog } = useNewStockItem(draft.warehouse);
  const isMobile = useIsMobile();
  const options = goodsOptions(items);
  const summaries = lineSummaries(draft);

  if (isMobile) {
    return (
      <>
        <GoodsCards lines={draft.lines} edit={{ options, onNewItem: open }} />
        {dialog}
      </>
    );
  }

  return (
    <>
      <FloatingTable
        columns={GOODS_TABLE}
        track
        className={MIN_TABLE_WIDTH}
        onKeyDown={handleArrowNavigation}
      >
        {draft.lines.map((line, index) => (
          <GoodsRow
            key={line.id}
            line={line}
            number={index + 1}
            blank={!summaries[index].filled}
            options={options}
            onNewItem={() => open(line)}
          />
        ))}
      </FloatingTable>
      {dialog}
    </>
  );
}
