import type { ReactNode } from 'react';
import { Badge } from '~/components/ui/badge';
import { cn } from '~/lib/utils';
import type { PurchaseKind } from '~/store/accounting/types';

// How the list and the editor name each kind of document.
export const PURCHASE_KIND_LABELS: Record<PurchaseKind, string> = {
  stone: 'خرید سنگ',
  block: 'خرید کوپ',
  goods: 'خرید کالا',
  expense: 'هزینه',
  consumption: 'حواله مصرف',
};

// The list's kind filter. The first option shows every document.
export const PURCHASE_KIND_OPTIONS: { value: string; label: string }[] = [
  { value: 'all', label: 'همه اسناد' },
  { value: 'stone', label: 'سنگ' },
  { value: 'block', label: 'کوپ' },
  { value: 'goods', label: 'کالا و مواد' },
  { value: 'expense', label: 'هزینه' },
  { value: 'consumption', label: 'مصرف' },
];

// The editor's kind switch: the same kinds, without "all".
export const PURCHASE_KIND_SWITCH = PURCHASE_KIND_OPTIONS.slice(1);

// The title of each kind's rows card.
export const PURCHASE_LINES_TITLE: Record<PurchaseKind, string> = {
  stone: 'اقلام خریداری‌شده',
  block: 'کوپ‌های خریداری‌شده',
  goods: 'کالاهای خریداری‌شده',
  expense: 'ردیف‌های هزینه',
  consumption: 'کالاهای مصرف‌شده',
};

// «خرید», «هزینه» or «حواله مصرف», the series a document's number comes
// from.
export { purchaseSeries } from '~/store/accounting/helpers/purchases';

// What a document is called with its number: «سند خرید», «سند هزینه» or
// «حواله مصرف», after the series its number comes from.
export const documentName = (kind: PurchaseKind): string =>
  kind === 'expense'
    ? 'سند هزینه'
    : kind === 'consumption'
      ? 'حواله مصرف'
      : 'سند خرید';

// A document's kind as a chip. Purchases are cream; expenses, which never
// reach a warehouse, are violet, and حواله مصرف, which takes goods out of
// one, teal, so both stand apart in the list.
const KIND_CHIP: Partial<Record<PurchaseKind, string>> = {
  expense: 'bg-violet-100 text-violet-900',
  consumption: 'bg-teal-100 text-teal-900',
};

export function PurchaseKindBadge({ kind }: { kind: PurchaseKind }): ReactNode {
  return (
    <Badge
      className={cn(
        'rounded-full border-0 font-medium whitespace-nowrap',
        KIND_CHIP[kind] ?? 'bg-slate-100 text-slate-800'
      )}
    >
      {PURCHASE_KIND_LABELS[kind]}
    </Badge>
  );
}
