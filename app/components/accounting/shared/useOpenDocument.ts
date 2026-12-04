import { useNavigate } from 'react-router';
import { RECEIPT_ISSUE } from '~/routes/constants';
import type { SettledDocRef } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { useInvoicesStore } from '~/store/invoices/useInvoicesStore';
import { useReceiptIssueStore } from '~/store/receipt_issue/useReceiptIssueStore';

// Opens an invoice or purchase where it lives: a purchase in the purchases
// tab, an invoice in the invoice list of the receipt-issue page.
export function useOpenDocument(): (ref: SettledDocRef) => void {
  const navigate = useNavigate();
  const setActiveTab = useAccountingStore((state) => state.setActiveTab);
  const setView = useAccountingStore((state) => state.setView);

  return (ref) => {
    if (ref.type === 'purchase') {
      setView('purchases', { mode: 'view', id: ref.id });
      setActiveTab('purchases');
      return;
    }
    useReceiptIssueStore.getState().setActiveSection('list');
    useInvoicesStore.getState().openInvoice(ref.id);
    navigate(RECEIPT_ISSUE);
  };
}
