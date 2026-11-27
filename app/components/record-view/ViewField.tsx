import type { ReactNode } from 'react';
import { EMPTY } from '../data-table/constants';
import { cn, convertToPersianDigits } from '~/lib/utils';

// One labelled value of an opened record, read-only.
export default function ViewField({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}): ReactNode {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <span className="text-xs text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-800 wrap-break-word">
        {value ? convertToPersianDigits(value) : EMPTY}
      </span>
    </div>
  );
}
