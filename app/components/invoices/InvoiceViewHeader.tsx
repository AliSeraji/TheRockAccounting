import type { ReactNode } from 'react';
import ViewHeader from '../record-view/ViewHeader';
import type { SavedInvoice } from '~/store/invoices/types';
import { INVOICE_KIND_LABELS, InvoiceTypeBadge } from './common';

// Top bar of an opened invoice: back, which invoice it is, and `children`
// as its actions.
export default function InvoiceViewHeader({
  invoice,
  title,
  onBack,
  children,
}: {
  invoice: SavedInvoice;
  title: string;
  onBack: () => void;
  children: ReactNode;
}): ReactNode {
  return (
    <ViewHeader
      title={title}
      tags={
        <>
          <InvoiceTypeBadge type={invoice.data.invoiceType} />
          <span>{INVOICE_KIND_LABELS[invoice.kind]}</span>
        </>
      }
      createdAt={invoice.createdAt}
      updatedAt={invoice.updatedAt}
      onBack={onBack}
    >
      {children}
    </ViewHeader>
  );
}
