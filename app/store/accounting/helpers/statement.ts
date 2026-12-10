import { jalaliKey } from '~/lib/jalali';
import type { DocRef, LedgerEntry } from '../types';
import { parseAmount, roundAmount } from './ledger';

// One line of a money account's statement: what one document moved into
// (+) or out of (−) the account on one date, and the balance after it.
export type StatementLine = {
  ref: DocRef;
  date: string;
  amount: number;
  balance: number;
};

// A money account's statement, oldest first. A document shows once per
// date, by its net change, so an edited document shows what it holds now
// rather than its reversals, and a date it was moved away from drops out.
// Lines go by date, then by when the document first reached the account.
export function accountStatement(
  entries: LedgerEntry[],
  accountId: string
): StatementLine[] {
  const nets = new Map<
    string,
    { ref: DocRef; date: string; amount: number; order: number }
  >();
  entries.forEach((entry, order) => {
    const { account } = entry;
    if (account.kind !== 'money' || account.id !== accountId) return;
    const key = `${entry.ref.type}:${entry.ref.id}|${entry.date}`;
    const net = nets.get(key);
    if (net) net.amount += parseAmount(entry.delta);
    else {
      nets.set(key, {
        ref: entry.ref,
        date: entry.date,
        amount: parseAmount(entry.delta),
        order,
      });
    }
  });

  const day = (date: string) => jalaliKey(date) ?? 0;
  const sorted = [...nets.values()]
    .map((net) => ({ ...net, amount: roundAmount(net.amount) }))
    .filter((net) => net.amount !== 0)
    .sort((a, b) => day(a.date) - day(b.date) || a.order - b.order);

  let balance = 0;
  return sorted.map(({ ref, date, amount }) => {
    balance = roundAmount(balance + amount);
    return { ref, date, amount, balance };
  });
}
