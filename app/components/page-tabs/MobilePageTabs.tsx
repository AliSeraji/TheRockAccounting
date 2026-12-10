import type { ReactNode } from 'react';
import { cn } from '~/lib/utils';
import { Tabs, TabsList, TabsTrigger } from '~/components/ui/tabs';
import type { PageTabsProps } from './types';

// The phone tab bar: a white strip of icon chips that scrolls sideways. The
// active chip turns bronze and gets a bar under it.
export default function MobilePageTabs<Id extends string>({
  tabs,
  value,
  onChange,
}: PageTabsProps<Id>): ReactNode {
  return (
    <div className="w-full min-w-0 px-3">
      <Tabs
        value={value}
        onValueChange={(id) => onChange(id as Id)}
        orientation="horizontal"
        className="w-[unset] min-w-0 rounded-lg border border-slate-200/70 bg-white/85 backdrop-blur-md inset-0"
      >
        <TabsList
          className={cn(
            'flex flex-row-reverse items-stretch justify-start gap-1.5 h-auto w-[unset] max-w-full',
            'bg-transparent rounded-lg py-0',
            'overflow-x-auto overscroll-x-contain touch-pan-x scroll-px-2'
          )}
        >
          {tabs.map(({ id, title, icon: Icon, muted }) => {
            const isActive = id === value;
            return (
              <TabsTrigger
                key={id}
                value={id}
                className={cn(
                  'group relative flex flex-col items-center justify-center gap-1.5',
                  'px-4 py-2 rounded-xl h-full whitespace-nowrap transition',
                  'data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-0',
                  'data-[state=inactive]:hover:bg-transparent',
                  muted && 'opacity-50'
                )}
              >
                <div
                  className={cn(
                    'w-8 h-8 rounded-sm flex items-center justify-center transition',
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                      : 'bg-[#f2ede4] text-[#6b6257]'
                  )}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="text-[11px] font-semibold leading-tight text-center text-slate-800">
                  {title}
                </div>
                {isActive && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-10 rounded-t-full bg-sidebar-primary" />
                )}
              </TabsTrigger>
            );
          })}
        </TabsList>
      </Tabs>
    </div>
  );
}
