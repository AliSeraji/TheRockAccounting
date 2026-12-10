import type { ReactNode } from 'react';
import { Badge } from '~/components/ui/badge';
import { cn, convertToPersianDigits } from '~/lib/utils';
import { accountStatement } from '~/store/accounting/helpers/statement';
import type { MoneyAccount } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { useInvoicesStore } from '~/store/invoices/useInvoicesStore';
import { documentTitle } from '../shared/documents';
import { formatRials } from '../shared/format';

const KIND = {
  cash: { label: 'صندوق', glyph: 'ص' },
  bank: { label: 'بانک', glyph: 'ب' },
};

// One money account on the treasury tab: its name and kind, what it holds
// and, from md up, its latest movement. Picking it opens its statement.
export default function AccountCard({
  account,
  selected,
  onSelect,
}: {
  account: MoneyAccount;
  selected: boolean;
  onSelect: () => void;
}): ReactNode {
  const entries = useAccountingStore((state) => state.entries);
  const purchases = useAccountingStore((state) => state.purchases);
  const transfers = useAccountingStore((state) => state.transfers);
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const cheques = useAccountingStore((state) => state.cheques);
  const invoices = useInvoicesStore((state) => state.invoices);
  const lookup = { invoices, purchases, transfers, moneyDocs, cheques };
  const last = accountStatement(entries, account.id).at(-1);
  const balance = last?.balance ?? 0;
  const kind = KIND[account.kind];

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        'flex flex-col gap-1.5 rounded-2xl border border-slate-200 bg-white p-3 text-start text-slate-900 transition-[border-color,box-shadow] duration-150 hover:cursor-pointer hover:border-brand-400 md:gap-2.5 md:p-4',
        selected &&
          'border-brand-500 shadow-[0_0_0_3px_rgb(198_164_105/0.22)] hover:border-brand-500',
        !account.isActive && 'bg-slate-50 text-slate-600'
      )}
    >
      <span className="flex w-full items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2 text-[13px] font-bold md:text-[15px]">
          <span
            aria-hidden="true"
            className="hidden size-8 shrink-0 items-center justify-center rounded-[10px] bg-brand-100 text-[13px] font-extrabold text-brand-900 md:flex"
          >
            {kind.glyph}
          </span>
          <span className="truncate">
            {convertToPersianDigits(account.name)}
          </span>
        </span>
        <Badge className="shrink-0 rounded-full border-0 bg-slate-100 px-2 text-[11px] font-bold text-slate-700 md:text-xs">
          {account.isActive ? kind.label : 'غیرفعال'}
        </Badge>
      </span>
      <span className="flex items-baseline gap-1">
        <span
          dir="ltr"
          className={cn(
            'text-[15px] font-extrabold md:text-[21px]',
            balance < 0 && 'text-red-700'
          )}
        >
          {formatRials(balance)}
        </span>
        <span className="hidden text-xs text-slate-600 md:inline">ریال</span>
      </span>
      <span className="hidden text-xs text-slate-600 md:block">
        {last
          ? `آخرین گردش: ${documentTitle(last.ref, lookup)} · ${convertToPersianDigits(last.date)}`
          : 'هنوز گردشی ندارد'}
      </span>
    </button>
  );
}
