import type { ReactNode } from 'react';
import { Home } from 'lucide-react';
import PageHeader from '~/components/ui/PageHeader';
import { HOME } from '../constants';
import PageTabs from '~/components/page-tabs/PageTabs';
import AnimatedSections from '~/components/page-tabs/AnimatedSections';
import type { PageTab } from '~/components/page-tabs/types';
import {
  ICONS_BY_NAME,
  RECEIPT_SECTIONS,
} from '~/components/receipt_issue/common';
import type { ReceiptSectionId } from '~/components/receipt_issue/types';
import { useReceiptIssueStore } from '~/store/receipt_issue/useReceiptIssueStore';
import InvoiceSection from '~/components/receipt_issue/sections/InvoiceSection';
import BlockInvoiceSection from '~/components/receipt_issue/sections/BlockInvoiceSection';
import InvoicesSection from '~/components/receipt_issue/sections/InvoicesSection';

const TABS: PageTab<ReceiptSectionId>[] = RECEIPT_SECTIONS.map((s) => ({
  id: s.id,
  title: s.title,
  icon: ICONS_BY_NAME[s.iconName],
}));

const SECTION_COMPONENTS: Partial<Record<ReceiptSectionId, () => ReactNode>> = {
  invoice: () => <InvoiceSection />,
  block: () => <BlockInvoiceSection />,
  list: () => <InvoicesSection />,
};

export const ReceiptIssue = (): ReactNode => {
  const activeId = useReceiptIssueStore((state) => state.activeSection.id);
  const setActive = useReceiptIssueStore((state) => state.setActiveSection);

  return (
    <div className="flex flex-col h-full relative" dir="rtl">
      <PageHeader
        lastPage={'داشبورد اصلی'}
        currentPage={'فاکتور فروش'}
        link={HOME}
        icon={<Home className="w-5 h-5 text-white" />}
      />
      <div className="flex-1 min-w-0 min-h-0 w-full overflow-y-auto overflow-x-hidden pt-16 md:pt-20 lg:pt-24">
        <PageTabs tabs={TABS} value={activeId} onChange={setActive} />
        <AnimatedSections
          tabs={TABS}
          activeId={activeId}
          sections={SECTION_COMPONENTS}
        />
      </div>
    </div>
  );
};

export default ReceiptIssue;
