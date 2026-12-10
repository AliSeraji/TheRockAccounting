import type { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { cn } from '~/lib/utils';

// A titled card of an accounting form or the overview, with the cream title
// bar of the invoice cards. `aside` sits at the other end of the bar;
// `bodyClassName` restyles the body, e.g. the overview's cream lists.
export default function FormCard({
  title,
  aside,
  className,
  bodyClassName,
  children,
}: {
  title: string;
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
        <CardTitle className="text-sm font-bold text-slate-800 lg:text-base">
          {title}
        </CardTitle>
        {aside}
      </CardHeader>
      <CardContent className={cn('p-5', bodyClassName)}>{children}</CardContent>
    </Card>
  );
}
