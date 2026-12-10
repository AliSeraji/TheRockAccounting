import { newId } from '~/lib/id';
import { restate } from '~/lib/ledger';
import { convertToEnDigits } from '~/lib/utils';
import type { DocRef, LedgerAccount, LedgerEntry, LedgerLine } from '../types';

// Rials are stored, compared and balanced to two decimals.
const DECIMALS = 2;

export const parseAmount = (amount: string): number => parseFloat(amount) || 0;

// Rounds away float noise (0.1 + 0.2) before storing as a string.
export const formatAmount = (amount: number): string =>
  String(parseFloat(amount.toFixed(DECIMALS)));

// An amount rounded the way it will be stored.
export const roundAmount = (amount: number): number =>
  parseAmount(formatAmount(amount));

// A typed amount as it is stored: Latin digits, no separators, rounded.
export const cleanAmount = (amount: string): string =>
  formatAmount(parseAmount(convertToEnDigits(amount).replace(/[,٬]/g, '')));

// A typed Sayad ID or serial as it is stored: its digits, in Latin.
export const digitsOnly = (text: string): string =>
  convertToEnDigits(text).replace(/\D/g, '');

// One string per account, e.g. 'money:1' or 'sales'.
export const accountKey = (account: LedgerAccount): string =>
  'id' in account ? `${account.kind}:${account.id}` : account.kind;

// Whether the lines sum to zero once each is rounded as it will be stored.
export const isBalanced = (lines: LedgerLine[]): boolean =>
  roundAmount(
    lines.reduce((sum, line) => sum + roundAmount(line.amount), 0)
  ) === 0;

const sameRef = (a: DocRef, b: DocRef): boolean =>
  a.type === b.type && a.id === b.id;

type DatedLine = Required<LedgerLine> & { date: string };

// A document's line on one date is one key, so a changed date is restated
// too, and the reversal keeps the date of what it cancels.
const OPTIONS = {
  keyOf: (line: DatedLine) => `${accountKey(line.account)}|${line.date}`,
  amountOf: (line: DatedLine) => line.amount,
  decimals: DECIMALS,
};

// The entries to append so that document `ref` holds `lines` on `date`.
// None when it already does; null when the lines don't balance.
export function entriesToPost(
  entries: LedgerEntry[],
  ref: DocRef,
  date: string,
  lines: LedgerLine[],
  postedAt: string = new Date().toISOString()
): LedgerEntry[] | null {
  if (!isBalanced(lines)) return null;

  const held: DatedLine[] = entries
    .filter((entry) => sameRef(entry.ref, ref))
    .map((entry) => ({
      account: entry.account,
      amount: parseAmount(entry.delta),
      note: '',
      date: entry.date,
    }));
  const wanted: DatedLine[] = lines.map((line) => ({
    account: line.account,
    amount: line.amount,
    note: line.note ?? '',
    date,
  }));
  const change = restate(held, wanted, OPTIONS);
  if (!change) return [];

  const entry = (
    line: DatedLine,
    amount: number,
    reversal: boolean
  ): LedgerEntry => ({
    id: newId(),
    account: line.account,
    delta: formatAmount(amount),
    ref,
    reversal,
    note: reversal ? '' : line.note,
    date: line.date,
    postedAt,
  });
  return [
    ...change.reversals.map(({ line, amount }) => entry(line, amount, true)),
    ...change.postings.map((line) => entry(line, line.amount, false)),
  ];
}
