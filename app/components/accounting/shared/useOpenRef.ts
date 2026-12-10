import { useNavigate } from 'react-router';
import { SETTINGS } from '~/routes/constants';
import { findChequeStep } from '~/store/accounting/helpers/cheques';
import type { DocRef, MoneyDoc } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { useSettingsStore } from '~/store/settings/useSettingStore';
import { useOpenDocument } from './useOpenDocument';

// Opens the document a ledger line or list row names: an invoice or
// purchase where it lives (a حواله مصرف is kept with the purchases), a
// linked receipt or payment the invoice or purchase it came from, another
// receipt or payment through `openMoneyDoc` (its form), a transfer through
// `openTransfer`, a cheque's move the cheque on the cheques tab, and the
// opening balances their settings tab.
export function useOpenRef({
  openMoneyDoc,
  openTransfer,
}: {
  openMoneyDoc: (doc: MoneyDoc) => void;
  openTransfer: (id: string) => void;
}): (ref: DocRef) => void {
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const cheques = useAccountingStore((state) => state.cheques);
  const setView = useAccountingStore((state) => state.setView);
  const setActiveTab = useAccountingStore((state) => state.setActiveTab);
  const openDocument = useOpenDocument();
  const navigate = useNavigate();

  return (ref) => {
    switch (ref.type) {
      case 'invoice':
      case 'purchase':
        openDocument({ type: ref.type, id: ref.id });
        return;
      case 'consumption':
        openDocument({ type: 'purchase', id: ref.id });
        return;
      case 'receipt':
      case 'payment': {
        const doc = moneyDocs.find((other) => other.id === ref.id);
        if (doc?.source) openDocument(doc.source);
        else if (doc) openMoneyDoc(doc);
        return;
      }
      case 'transfer':
        openTransfer(ref.id);
        return;
      case 'chequeStep': {
        const found = findChequeStep(cheques, ref.id);
        if (!found) return;
        setView('cheques', { mode: 'view', id: found.cheque.id });
        setActiveTab('cheques');
        return;
      }
      case 'opening':
        useSettingsStore.getState().setActiveSection('opening');
        navigate(SETTINGS);
        return;
    }
  };
}
