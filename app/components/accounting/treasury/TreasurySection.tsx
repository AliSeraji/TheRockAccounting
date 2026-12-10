import { useState, type ReactNode } from 'react';
import { DEFAULT_CASH_ID } from '~/store/accounting/helpers/treasury';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import AccountDialog from './AccountDialog';
import AccountStatement from './AccountStatement';
import AccountsPanel from './AccountsPanel';
import TransferDialog from './TransferDialog';

// The dialog on screen: a new account or transfer, or the one `id` names.
// `key` grows with each opening, so a dialog starts from a fresh form.
type OpenDialog = { kind: 'account' | 'transfer'; id?: string; key: number };

// صندوق و بانک: a card per cash box and bank account, the statement of the
// one picked, and the new-account and transfer dialogs.
export default function TreasurySection(): ReactNode {
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const transfers = useAccountingStore((state) => state.transfers);
  const statementId = useAccountingStore((state) => state.statementAccountId);
  const [dialog, setDialog] = useState<OpenDialog | null>(null);
  // Kept apart from `dialog`, so a closing dialog can fade out.
  const [open, setOpen] = useState(false);

  const show = (kind: OpenDialog['kind'], id?: string) => {
    setDialog((current) => ({ kind, id, key: (current?.key ?? 0) + 1 }));
    setOpen(true);
  };
  const close = () => setOpen(false);

  const byId = (id: string) => accounts.find((account) => account.id === id);
  const account = byId(statementId) ?? byId(DEFAULT_CASH_ID) ?? accounts[0];

  return (
    <div className="flex w-full flex-col gap-4">
      <AccountsPanel
        onAdd={() => show('account')}
        onTransfer={() => show('transfer')}
      />
      <AccountStatement
        account={account}
        onEdit={() => show('account', account.id)}
        onOpenTransfer={(id) => show('transfer', id)}
      />

      {dialog?.kind === 'account' && (
        <AccountDialog
          key={dialog.key}
          open={open}
          account={dialog.id ? byId(dialog.id) : undefined}
          onClose={close}
        />
      )}
      {dialog?.kind === 'transfer' && (
        <TransferDialog
          key={dialog.key}
          open={open}
          transfer={transfers.find((transfer) => transfer.id === dialog.id)}
          onClose={close}
        />
      )}
    </div>
  );
}
