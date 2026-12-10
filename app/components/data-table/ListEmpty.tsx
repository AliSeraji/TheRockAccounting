import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface ListEmptyProps {
  icon: LucideIcon;
  title: string;
  // A second, smaller line, e.g. where the rows will come from.
  hint?: string;
}

// What a list card shows in place of its table when no row is left.
export default function ListEmpty({
  icon: Icon,
  title,
  hint,
}: ListEmptyProps): ReactNode {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center text-slate-400">
      <Icon className="h-12 w-12 opacity-30" />
      <p className="text-sm">{title}</p>
      {hint && <p className="text-xs">{hint}</p>}
    </div>
  );
}
