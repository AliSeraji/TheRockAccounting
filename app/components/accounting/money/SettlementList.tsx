import type { ReactNode } from 'react';
import { cn, convertToPersianDigits } from '~/lib/utils';
import {
  isLinkedTo,
  settlingDocs,
} from '~/store/accounting/helpers/allocations';
import { MONEY_LABELS } from '~/store/accounting/helpers/money';
import type { MoneyDoc, SettledDocRef } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { formatRials } from '../shared/format';
import { methodText } from './useMoneyRows';

// What the document's own «دریافتی» or «پرداخت همین الان» is called.
const LINKED: Record<SettledDocRef['type'], string> = {
  invoice: 'دریافتیِ همین فاکتور',
  purchase: 'پرداختِ همراه همین سند',
};

const NONE: Record<SettledDocRef['type'], string> = {
  invoice: 'هنوز دریافتی برای این فاکتور ثبت نشده است.',
  purchase: 'هنوز پرداختی برای این سند ثبت نشده است.',
};

const ROW =
  'flex w-full items-center justify-between gap-3 rounded-lg border border-slate-200 px-3 py-2';

// The receipts that settle an invoice, or the payments that settle a
// purchase, oldest first, with what each paid of it. A row opens its form,
// except the document's own linked one: it changes only through the
// document on screen.
export default function SettlementList({
  target,
  onOpen,
}: {
  target: SettledDocRef;
  onOpen: (doc: MoneyDoc) => void;
}): ReactNode {
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const rows = settlingDocs(moneyDocs, target);

  if (rows.length === 0) {
    return <p className="text-sm text-slate-500">{NONE[target.type]}</p>;
  }

  return (
    <ul className="flex flex-col gap-1.5">
      {rows.map(({ doc, amount }) => {
        const linked = isLinkedTo(doc, target);
        const meta = [
          doc.date,
          methodText(doc, accounts),
          linked && LINKED[target.type],
        ].filter(Boolean);
        const content = (
          <>
            <span className="flex min-w-0 flex-col gap-0.5 text-start">
              <b className="text-sm text-slate-800">
                {`${MONEY_LABELS[doc.direction]} #${convertToPersianDigits(doc.number)}`}
              </b>
              <span className="truncate text-xs text-slate-500">
                {convertToPersianDigits(meta.join(' · '))}
              </span>
            </span>
            <span
              className={cn(
                'shrink-0 text-sm font-semibold',
                doc.direction === 'receipt' ? 'text-money-in' : 'text-money-out'
              )}
            >
              {formatRials(amount)} ریال
            </span>
          </>
        );
        return (
          <li key={doc.id}>
            {linked ? (
              <div className={ROW}>{content}</div>
            ) : (
              <button
                type="button"
                onClick={() => onOpen(doc)}
                className={cn(
                  ROW,
                  'hover:cursor-pointer hover:border-slate-300 hover:bg-slate-50'
                )}
              >
                {content}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
