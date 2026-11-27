import type { ReactNode } from 'react';
import FloatingTable from '~/components/floating-table/FloatingTable';
import { MIN_TABLE_WIDTH } from '~/components/floating-table/styles';
import { handleArrowNavigation } from '~/lib/utils';
import { lineSummaries } from '~/store/accounting/helpers/purchaseLines';
import { nextBlockCodes } from '~/store/accounting/helpers/purchasePosting';
import type { PurchaseDraft } from '~/store/accounting/types';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import BlockRow from './BlockRow';
import { BLOCK_TABLE } from './columns';

// A block purchase's rows. Each filled row whose block doesn't exist yet
// shows the code saving will give it, in order, as `savePurchase` does.
export default function BlockLines({
  draft,
}: {
  draft: Extract<PurchaseDraft, { kind: 'block' }>;
}): ReactNode {
  const blocks = useWarehouseStore((state) => state.blocks);
  const summaries = lineSummaries(draft);
  const exists = (stockId: string) =>
    blocks.some((block) => block.id === stockId);

  const fresh = draft.lines.filter(
    (line, index) => summaries[index].filled && !exists(line.stockId)
  );
  const codes = nextBlockCodes(blocks, fresh.length);
  // Many blocks share a stone type, so suggest each type once.
  const types = blocks.filter(
    (block, index) =>
      blocks.findIndex((other) => other.name === block.name) === index
  );

  return (
    <FloatingTable
      columns={BLOCK_TABLE}
      track
      className={MIN_TABLE_WIDTH}
      onKeyDown={handleArrowNavigation}
    >
      {draft.lines.map((line, index) => {
        const isNew = !exists(line.stockId);
        return (
          <BlockRow
            key={line.id}
            line={line}
            number={index + 1}
            blank={!summaries[index].filled}
            code={isNew ? (codes[fresh.indexOf(line)] ?? '') : line.code}
            isNew={isNew}
            types={types}
          />
        );
      })}
    </FloatingTable>
  );
}
