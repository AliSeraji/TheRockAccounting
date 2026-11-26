import type { ComponentType } from 'react';

// One tab of a tabbed page (receipt issue, warehouse, accounting).
// - `badge`: a short note beside the title on desktop (a disabled warehouse).
// - `muted`: the phone chip fades, for the same reason.
export interface PageTab<Id extends string = string> {
  id: Id;
  title: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  badge?: string;
  muted?: boolean;
}

export interface PageTabsProps<Id extends string = string> {
  tabs: PageTab<Id>[];
  value: Id;
  onChange: (id: Id) => void;
  // The desktop track's box, e.g. side padding or a centred max width.
  className?: string;
}
