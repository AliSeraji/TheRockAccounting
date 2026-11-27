import type { ReactNode } from 'react';
import FloatingTable from '~/components/floating-table/FloatingTable';
import { MIN_TABLE_WIDTH } from '~/components/floating-table/styles';
import { handleArrowNavigation } from '~/lib/utils';
import { lineSummaries } from '~/store/accounting/helpers/purchaseLines';
import type { PurchaseDraft } from '~/store/accounting/types';
import { EXPENSE_TABLE } from './columns';
import ExpenseRow from './ExpenseRow';

// An expense's rows: a category, a description and an amount each.
export default function ExpenseLines({
  draft,
}: {
  draft: Extract<PurchaseDraft, { kind: 'expense' }>;
}): ReactNode {
  const summaries = lineSummaries(draft);

  return (
    <FloatingTable
      columns={EXPENSE_TABLE}
      track
      className={MIN_TABLE_WIDTH}
      onKeyDown={handleArrowNavigation}
    >
      {draft.lines.map((line, index) => (
        <ExpenseRow
          key={line.id}
          line={line}
          number={index + 1}
          blank={!summaries[index].filled}
        />
      ))}
    </FloatingTable>
  );
}
