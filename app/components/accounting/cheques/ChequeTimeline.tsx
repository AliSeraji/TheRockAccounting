import type { ReactNode } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { cn, convertToPersianDigits } from '~/lib/utils';
import type { Cheque, ChequeStatus } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { chequeTimeline } from './timeline';

// Each dot in the colour of the status its step led to, as the status
// chips: gold in our hands, blue at the bank or issued, and so on.
const DOT_CLASS: Record<ChequeStatus, string> = {
  inHand: 'bg-money-in',
  deposited: 'bg-money-out',
  issued: 'bg-money-out',
  cleared: 'bg-green-600',
  bounced: 'bg-red-600',
  spent: 'bg-violet-600',
  returned: 'bg-slate-400',
};

// مراحل: what has happened to a cheque, oldest first, then what it waits
// on, drawn as a dashed dot. An undone move keeps its place, crossed out.
// The lines fade in one after another.
export default function ChequeTimeline({
  cheque,
}: {
  cheque: Cheque;
}): ReactNode {
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const opening = useAccountingStore((state) => state.opening);
  const { events, waiting } = chequeTimeline(cheque, {
    moneyDocs,
    accounts,
    opening,
  });

  const items: { key: string; content: ReactNode }[] = events.map((event) => ({
    key: event.key,
    content: (
      <>
        <span
          className={cn(
            'mt-1 size-3 shrink-0 rounded-full',
            event.undoneOn
              ? 'border-2 border-slate-300 bg-white'
              : DOT_CLASS[event.tone]
          )}
        />
        <div className="flex flex-col gap-0.5 pb-3">
          <span
            className={cn(
              'text-sm font-medium text-slate-900',
              event.undoneOn && 'text-slate-500 line-through'
            )}
          >
            {event.title}
          </span>
          {event.detail && (
            <span className="text-xs text-slate-600">{event.detail}</span>
          )}
          {event.undoneOn && (
            <span className="text-xs font-medium text-red-800">
              لغو شد · {convertToPersianDigits(event.undoneOn)}
            </span>
          )}
        </div>
      </>
    ),
  }));
  if (waiting) {
    items.push({
      key: 'waiting',
      content: (
        <>
          <span className="mt-1 size-3 shrink-0 rounded-full border-2 border-dashed border-slate-400" />
          <span className="text-sm font-medium text-slate-600">{waiting}</span>
        </>
      ),
    });
  }

  return (
    <section className="flex flex-col gap-2.5">
      <h3 className="text-sm font-bold text-slate-800">مراحل</h3>
      <MotionConfig reducedMotion="user">
        <ol className="m-0 flex list-none flex-col rounded-xl bg-slate-50 p-3">
          {items.map(({ key, content }, index) => (
            <motion.li
              key={key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06, duration: 0.2 }}
              // The line from a dot down to the next one.
              className={cn(
                'relative flex gap-3',
                index < items.length - 1 &&
                  'before:absolute before:top-5 before:right-1.25 before:bottom-0 before:w-0.5 before:bg-slate-200'
              )}
            >
              {content}
            </motion.li>
          ))}
        </ol>
      </MotionConfig>
    </section>
  );
}
