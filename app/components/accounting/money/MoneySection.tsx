import type { ReactNode } from 'react';
import MoneyList from './MoneyList';
import MoneyTiles from './MoneyTiles';
import NewDocButtons from './NewDocButtons';
import { useMoneyDialog } from './useMoneyDialog';

// دریافت و پرداخت: this month's figures, the list of receipts and
// payments, and their form. The new-document buttons sit under the tiles on
// phones and in the list's header from md up.
export default function MoneySection(): ReactNode {
  const { openNew, openDoc, dialog } = useMoneyDialog();

  return (
    <div className="flex w-full flex-col gap-4">
      <MoneyTiles
        buttons={
          <NewDocButtons
            onNew={(direction) => openNew(direction)}
            className="min-h-12 md:hidden"
          />
        }
      />
      <MoneyList
        actions={<NewDocButtons onNew={(direction) => openNew(direction)} />}
        onOpen={openDoc}
      />
      {dialog}
    </div>
  );
}
