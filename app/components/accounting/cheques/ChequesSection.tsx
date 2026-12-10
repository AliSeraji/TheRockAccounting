import { useState, type ReactNode } from 'react';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import ChequeDialog from './ChequeDialog';
import ChequesList from './ChequesList';

// چک‌ها: the received or issued cheques, and the one open in its dialog.
// The open cheque is the tab's view in the store, so another tab can open
// one; the dialog keeps the last one while it closes.
export default function ChequesSection(): ReactNode {
  const cheques = useAccountingStore((state) => state.cheques);
  const view = useAccountingStore((state) => state.views.cheques);
  const setView = useAccountingStore((state) => state.setView);

  const openId = view.mode === 'view' ? view.id : undefined;
  const [shownId, setShownId] = useState(openId);
  if (openId && openId !== shownId) setShownId(openId);
  const shown = cheques.find((cheque) => cheque.id === shownId);

  return (
    <div className="flex w-full flex-col gap-4">
      <ChequesList
        onOpen={(cheque) => setView('cheques', { mode: 'view', id: cheque.id })}
        openId={openId}
      />
      {shown && (
        <ChequeDialog
          cheque={shown}
          open={openId === shown.id}
          onClose={() => setView('cheques', { mode: 'list' })}
        />
      )}
    </div>
  );
}
