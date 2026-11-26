import type { ReactNode } from 'react';
import { cn } from '~/lib/utils';
import { Tabs, TabsList, TabsTrigger } from '~/components/ui/tabs';
import { useIsMobile } from '~/hooks/use-mobile';
import MobilePageTabs from './MobilePageTabs';
import type { PageTabsProps } from './types';

// A tabbed page's tab bar. On desktop: a cream track of equal tabs, the active
// one a raised white segment. Phones get MobilePageTabs.
export default function PageTabs<Id extends string>({
  tabs,
  value,
  onChange,
  className,
}: PageTabsProps<Id>): ReactNode {
  const isMobile = useIsMobile();

  if (isMobile) {
    return <MobilePageTabs tabs={tabs} value={value} onChange={onChange} />;
  }

  return (
    <Tabs
      value={value}
      onValueChange={(id) => onChange(id as Id)}
      orientation="horizontal"
      dir="rtl"
      className={cn('w-full', className)}
    >
      <TabsList
        className={cn(
          'flex h-auto w-full flex-row gap-1 rounded-[14px] bg-[#f6f1e7] p-1',
          'overflow-x-auto overscroll-x-contain'
        )}
      >
        {tabs.map(({ id, title, icon: Icon, badge }) => (
          <TabsTrigger
            key={id}
            value={id}
            className={cn(
              'flex flex-1 min-w-fit flex-row items-center justify-center gap-2 whitespace-nowrap rounded-[10px] px-2.5 py-3',
              'text-[13.5px] font-medium text-[#6b6459] transition-[background-color,color,box-shadow] duration-200',
              'data-[state=inactive]:hover:text-[#1f2937]',
              'data-[state=active]:bg-white data-[state=active]:font-bold data-[state=active]:text-[#a4854a]',
              'data-[state=active]:shadow-[0_1px_2px_rgba(31,41,55,0.08),0_4px_12px_rgba(164,133,74,0.12)]'
            )}
          >
            <Icon className="size-4" strokeWidth={1.7} />
            <span>{title}</span>
            {badge && (
              <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                {badge}
              </span>
            )}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
