import type { ReactNode } from 'react';
import RowCardTotals from '~/components/invoice/row-cards/RowCardTotals';
import DetailsTable from '~/components/invoices/details/DetailsTable';
import { useIsMobile } from '~/hooks/use-mobile';
import type { SavedPurchase } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import BlockCards from '../cards/BlockCards';
import ExpenseCards from '../cards/ExpenseCards';
import GoodsCards from '../cards/GoodsCards';
import StoneCards from '../cards/StoneCards';
import { purchaseTotalStats } from '../totals';
import {
  blockViewColumns,
  consumptionViewColumns,
  expenseViewColumns,
  goodsViewColumns,
  stoneViewColumns,
} from './columns';

// A saved document's rows with its totals: the read-only table on desktop,
// read-only cards on phones.
export default function ViewLines({
  purchase,
}: {
  purchase: SavedPurchase;
}): ReactNode {
  const categories = useAccountingStore((state) => state.expenseCategories);
  const isMobile = useIsMobile();
  const stats = purchaseTotalStats(purchase);
  const totals = (
    <RowCardTotals
      title="جمع سند"
      rowCount={purchase.lines.length}
      stats={stats}
    />
  );
  const table = { title: 'جمع سند', stats };

  switch (purchase.kind) {
    case 'stone':
      return isMobile ? (
        <StoneCards key={purchase.id} lines={purchase.lines} totals={totals} />
      ) : (
        <DetailsTable
          columns={stoneViewColumns}
          rows={purchase.lines}
          {...table}
        />
      );
    case 'block':
      return isMobile ? (
        <BlockCards
          key={purchase.id}
          lines={purchase.lines}
          codeOf={(line) => line.code}
          totals={totals}
        />
      ) : (
        <DetailsTable
          columns={blockViewColumns}
          rows={purchase.lines}
          {...table}
        />
      );
    case 'goods':
      return isMobile ? (
        <GoodsCards key={purchase.id} lines={purchase.lines} totals={totals} />
      ) : (
        <DetailsTable
          columns={goodsViewColumns}
          rows={purchase.lines}
          {...table}
        />
      );
    case 'expense':
      return isMobile ? (
        <ExpenseCards
          key={purchase.id}
          lines={purchase.lines}
          totals={totals}
        />
      ) : (
        <DetailsTable
          columns={expenseViewColumns(categories)}
          rows={purchase.lines}
          {...table}
        />
      );
    case 'consumption':
      return isMobile ? (
        <GoodsCards
          key={purchase.id}
          lines={purchase.lines}
          kind="consumption"
          totals={totals}
        />
      ) : (
        <DetailsTable
          columns={consumptionViewColumns}
          rows={purchase.lines}
          {...table}
        />
      );
  }
}
