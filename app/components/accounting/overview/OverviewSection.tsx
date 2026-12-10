import type { ReactNode } from 'react';
import { useMoneyDialog } from '../money/useMoneyDialog';
import DueCheques from './DueCheques';
import KpiTiles from './KpiTiles';
import MoneyFlow from './MoneyFlow';
import QuickActions from './QuickActions';
import RecentDocs from './RecentDocs';

// خلاصه: the balances, the new-document buttons, the cheques due soon
// beside the money in and out, and the latest documents. Receipts and
// payments open their form here.
export default function OverviewSection(): ReactNode {
  const { openNew, openDoc, dialog } = useMoneyDialog();

  return (
    <div className="flex w-full flex-col gap-3.5 md:gap-5">
      <KpiTiles />
      <QuickActions onMoney={(direction) => openNew(direction)} />
      <div className="flex flex-wrap items-start gap-3.5 md:gap-4">
        <DueCheques className="min-w-0 grow basis-105" />
        <MoneyFlow className="min-w-0 grow basis-105" />
      </div>
      <RecentDocs onOpenMoneyDoc={openDoc} />
      {dialog}
    </div>
  );
}
