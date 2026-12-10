import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
import { formatDateTime } from '../warehouse/format';

// The top bar of a record opened from a list (a saved invoice, a purchase
// document): back, which record it is and when it was saved, and `children`
// as its actions. `tags` sit under the title, before the times.
export default function ViewHeader({
  title,
  tags,
  createdAt,
  updatedAt,
  onBack,
  backLabel = 'بازگشت',
  children,
}: {
  title: string;
  tags?: ReactNode;
  // ISO timestamps
  createdAt: string;
  updatedAt: string;
  onBack: () => void;
  backLabel?: string;
  children: ReactNode;
}): ReactNode {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/90 backdrop-blur px-4 py-3 shadow-sm">
      <div className="flex items-center gap-3 min-w-0">
        <Button
          variant="outline"
          size="sm"
          onClick={onBack}
          className="gap-1 shrink-0 hover:cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          {backLabel}
        </Button>
        <div className="flex flex-col gap-1 min-w-0">
          <h2 className="text-sm lg:text-lg font-bold text-slate-800">
            {title}
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            {tags}
            <span>· ثبت: {formatDateTime(createdAt)}</span>
            {updatedAt !== createdAt && (
              <span>· آخرین ویرایش: {formatDateTime(updatedAt)}</span>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}
