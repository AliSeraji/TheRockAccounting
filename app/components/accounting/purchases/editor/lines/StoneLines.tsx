import type { ReactNode } from 'react';
import FloatingTable from '~/components/floating-table/FloatingTable';
import { MIN_TABLE_WIDTH } from '~/components/floating-table/styles';
import { useIsMobile } from '~/hooks/use-mobile';
import { handleArrowNavigation } from '~/lib/utils';
import { lineSummaries } from '~/store/accounting/helpers/purchaseLines';
import type { PurchaseDraft } from '~/store/accounting/types';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import StoneCards from '../../cards/StoneCards';
import { STONE_TABLE } from './columns';
import StoneRow from './StoneRow';
import { stoneOptions } from './stockLink';
import { useNewStockItem } from './useNewStockItem';

// A stone purchase's rows, picked from the stones of its warehouse (main or
// secondary). Phones get one card per row instead of the table.
export default function StoneLines({
  draft,
}: {
  draft: Extract<PurchaseDraft, { kind: 'stone' }>;
}): ReactNode {
  const stones = useWarehouseStore((state) => state.stones[draft.warehouse]);
  const { open, dialog } = useNewStockItem(draft.warehouse);
  const isMobile = useIsMobile();
  const options = stoneOptions(stones);
  const summaries = lineSummaries(draft);

  if (isMobile) {
    return (
      <>
        <StoneCards lines={draft.lines} edit={{ options, onNewItem: open }} />
        {dialog}
      </>
    );
  }

  return (
    <>
      <FloatingTable
        columns={STONE_TABLE}
        track
        className={MIN_TABLE_WIDTH}
        onKeyDown={handleArrowNavigation}
      >
        {draft.lines.map((line, index) => (
          <StoneRow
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
