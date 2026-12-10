import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { cn } from '~/lib/utils';

// A titled card of an accounting form or the overview, with the cream title
// bar of the invoice cards. `icon` leads the title, as on the settings
// cards; `aside` sits at the other end of the bar; `bodyClassName` restyles
// the body, e.g. the overview's cream lists.
export default function FormCard({
  title,
  icon: Icon,
  aside,
  className,
  bodyClassName,
  children,
}: {
  title: string;
  icon?: LucideIcon;
  aside?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}): ReactNode {
  return (
    <Card
      className={cn('border-slate-200 bg-white/90 backdrop-blur', className)}
    >
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 space-y-0 rounded-t-lg border-b border-slate-200 bg-linear-to-l from-slate-100 to-slate-50 px-5 py-3.5">
        <CardTitle className="flex items-center gap-2 text-sm font-bold text-slate-800 lg:text-base">
          {Icon && (
            <Icon aria-hidden="true" className="size-5 text-brand-600" />
          )}
          {title}
        </CardTitle>
        {aside}
      </CardHeader>
      <CardContent className={cn('p-5', bodyClassName)}>{children}</CardContent>
    </Card>
  );
}
