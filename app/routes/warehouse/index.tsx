import type { ReactNode } from 'react';
import { Home } from 'lucide-react';
import PageHeader from '~/components/ui/PageHeader';
import { HOME } from '../constants';
import PageTabs from '~/components/page-tabs/PageTabs';
import AnimatedSections from '~/components/page-tabs/AnimatedSections';
import type { PageTab } from '~/components/page-tabs/types';
import {
  ICONS_BY_NAME,
  WAREHOUSE_SECTIONS,
} from '~/components/warehouse/common';
import StoneWarehouseSection from '~/components/warehouse/StoneWarehouseSection';
import BlockWarehouseSection from '~/components/warehouse/BlockWarehouseSection';
import MiscWarehouseSection from '~/components/warehouse/MiscWarehouseSection';
import RawWarehouseSection from '~/components/warehouse/RawWarehouseSection';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import type { WarehouseId } from '~/store/warehouse/types';

const SECTION_COMPONENTS: Record<WarehouseId, () => ReactNode> = {
  main: () => <StoneWarehouseSection warehouse="main" />,
  secondary: () => <StoneWarehouseSection warehouse="secondary" />,
  block: () => <BlockWarehouseSection />,
  misc: () => <MiscWarehouseSection />,
  raw: () => <RawWarehouseSection />,
};

export default function Warehouse(): ReactNode {
  const activeId = useWarehouseStore((state) => state.activeWarehouse);
  const setActive = useWarehouseStore((state) => state.setActiveWarehouse);
  const enabled = useWarehouseStore((state) => state.enabled);

  // A disabled warehouse keeps its tab: a badge on desktop, faded on phones.
  const tabs: PageTab<WarehouseId>[] = WAREHOUSE_SECTIONS.map((s) => ({
    id: s.id,
    title: s.title,
    icon: ICONS_BY_NAME[s.iconName],
    badge: enabled[s.id] ? undefined : 'غیرفعال',
    muted: !enabled[s.id],
  }));

  return (
    <div className="flex flex-col h-full relative font-vazirmatn" dir="rtl">
      <PageHeader
        lastPage="داشبورد اصلی"
        currentPage="انبار"
        link={HOME}
        icon={<Home className="w-5 h-5 text-white" />}
      />
      <div className="flex-1 min-w-0 min-h-0 w-full overflow-y-auto overflow-x-hidden pt-16 md:pt-20 lg:pt-24">
        <PageTabs
          tabs={tabs}
          value={activeId}
          onChange={setActive}
          className="px-4"
        />
        <div className="px-4 pt-5">
          <AnimatedSections
            tabs={tabs}
            activeId={activeId}
            sections={SECTION_COMPONENTS}
          />
        </div>
      </div>
    </div>
  );
}
