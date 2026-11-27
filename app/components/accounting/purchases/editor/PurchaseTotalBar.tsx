import type { ReactNode } from 'react';
import TotalBar from '~/components/floating-table/TotalBar';
import RowCardTotals from '~/components/invoice/row-cards/RowCardTotals';
import { useIsMobile } from '~/hooks/use-mobile';
import { withoutBlankLines } from '~/store/accounting/helpers/purchaseLines';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { purchaseTotalStats } from '../totals';

// The draft's totals: the dark bar under the invoice tables on desktop, the
// row cards' totals box on phones.
export default function PurchaseTotalBar(): ReactNode {
  const draft = useAccountingStore((state) => state.draft);
  const isMobile = useIsMobile();
  const stats = purchaseTotalStats(draft);

  return isMobile ? (
    <RowCardTotals
      title="جمع سند"
      rowCount={withoutBlankLines(draft).lines.length}
      stats={stats}
    />
  ) : (
    <TotalBar title="جمع سند" stats={stats} />
  );
}
