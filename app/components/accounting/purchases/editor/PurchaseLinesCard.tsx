import type { ReactNode } from 'react';
import InvoiceTableCard from '~/components/floating-table/InvoiceTableCard';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { PURCHASE_LINES_TITLE } from '../common';
import BlockLines from './lines/BlockLines';
import ExpenseLines from './lines/ExpenseLines';
import GoodsLines from './lines/GoodsLines';
import StoneLines from './lines/StoneLines';

// The document's rows, in the invoice tables' card, with the table of its
// kind.
export default function PurchaseLinesCard(): ReactNode {
  const draft = useAccountingStore((state) => state.draft);
  const addDraftLine = useAccountingStore((state) => state.addDraftLine);
  const card = {
    title: PURCHASE_LINES_TITLE[draft.kind],
    count: draft.lines.length,
    onAdd: addDraftLine,
  };

  switch (draft.kind) {
    case 'stone':
      return (
        <InvoiceTableCard {...card}>
          <StoneLines draft={draft} />
        </InvoiceTableCard>
      );
    case 'block':
      return (
        <InvoiceTableCard
          {...card}
          addLabel="افزودن کوپ"
          hint="هر کوپ با ثبت سند، یک قلم تازه در انبار کوپ می‌شود."
        >
          <BlockLines draft={draft} />
        </InvoiceTableCard>
      );
    case 'goods':
      return (
        <InvoiceTableCard
          {...card}
          hint="واحد از کالای انبار خوانده می‌شود؛ کالای تازه با «کالای جدید…» در فرم انبار ساخته می‌شود."
        >
          <GoodsLines draft={draft} />
        </InvoiceTableCard>
      );
    case 'expense':
      return (
        <InvoiceTableCard {...card}>
          <ExpenseLines draft={draft} />
        </InvoiceTableCard>
      );
    case 'consumption':
      return (
        <InvoiceTableCard
          {...card}
          hint="بهای هر کالا آخرین بهای خرید آن تا تاریخ حواله است و با انتخاب کالا خوانده می‌شود."
        >
          <GoodsLines draft={draft} />
        </InvoiceTableCard>
      );
  }
}
