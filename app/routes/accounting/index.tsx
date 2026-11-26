import type { ReactNode } from 'react';
import { Calculator } from 'lucide-react';
import PageHeader from '~/components/ui/PageHeader';
import { HOME } from '../constants';
import PageTabs from '~/components/page-tabs/PageTabs';
import AnimatedSections from '~/components/page-tabs/AnimatedSections';
import { ACCOUNTING_SECTIONS } from '~/components/accounting/common';
import OverviewSection from '~/components/accounting/overview/OverviewSection';
import PurchasesSection from '~/components/accounting/purchases/PurchasesSection';
import MoneySection from '~/components/accounting/money/MoneySection';
import ChequesSection from '~/components/accounting/cheques/ChequesSection';
import TreasurySection from '~/components/accounting/treasury/TreasurySection';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import type { AccountingTabId } from '~/store/accounting/types';

const SECTION_COMPONENTS: Record<AccountingTabId, () => ReactNode> = {
  overview: () => <OverviewSection />,
  purchases: () => <PurchasesSection />,
  money: () => <MoneySection />,
  cheques: () => <ChequesSection />,
  treasury: () => <TreasurySection />,
};

export default function Accounting(): ReactNode {
  const activeTab = useAccountingStore((state) => state.activeTab);
  const setActiveTab = useAccountingStore((state) => state.setActiveTab);

  return (
    <div className="flex flex-col h-full relative" dir="rtl">
      <PageHeader
        lastPage="داشبورد اصلی"
        currentPage="حسابداری"
        link={HOME}
        icon={<Calculator className="w-5 h-5 text-white" />}
      />
      <div className="flex-1 min-w-0 min-h-0 w-full overflow-y-auto overflow-x-hidden pt-16 md:pt-20 lg:pt-24">
        {/* The desktop track is centred and capped at 900px, as designed. */}
        <PageTabs
          tabs={ACCOUNTING_SECTIONS}
          value={activeTab}
          onChange={setActiveTab}
          className="mx-auto max-w-232 px-4"
        />
        <div className="mx-auto w-full max-w-305 px-4 pt-5 pb-8">
          <AnimatedSections
            tabs={ACCOUNTING_SECTIONS}
            activeId={activeTab}
            sections={SECTION_COMPONENTS}
          />
        </div>
      </div>
    </div>
  );
}
