import { jalaliKey, type DayRangeKeys } from '~/lib/jalali';
import type {
  DocType,
  LedgerAccount,
  LedgerEntry,
  MoneyAccount,
} from '../types';
import { accountKey, parseAmount, roundAmount } from './ledger';

// Balances are sums of the ledger, never stored. These take the store's
// `entries`; components select `entries` and call them in render.

// Every account's balance, by `accountKey`.
export function balances(entries: LedgerEntry[]): Map<string, number> {
  const sums = new Map<string, number>();
  for (const entry of entries) {
    const key = accountKey(entry.account);
    sums.set(key, (sums.get(key) ?? 0) + parseAmount(entry.delta));
  }
  for (const [key, sum] of sums) sums.set(key, roundAmount(sum));
  return sums;
}

export const balanceOf = (
  entries: LedgerEntry[],
  account: LedgerAccount
): number => balances(entries).get(accountKey(account)) ?? 0;

// + the person owes the company, − the company owes them.
export const personBalance = (
  entries: LedgerEntry[],
  personId: string
): number => balanceOf(entries, { kind: 'person', id: personId });

// What the cash boxes and the bank accounts hold, each kind summed.
export function moneyTotals(
  entries: LedgerEntry[],
  accounts: MoneyAccount[]
): { cash: number; bank: number } {
  const sums = balances(entries);
  const total = (kind: MoneyAccount['kind']) =>
    roundAmount(
      accounts
        .filter((account) => account.kind === kind)
        .reduce(
          (sum, account) =>
            sum +
            (sums.get(accountKey({ kind: 'money', id: account.id })) ?? 0),
          0
        )
    );
  return { cash: total('cash'), bank: total('bank') };
}

// What people owe the company in total, and what it owes them, with how
// many people owe (`debtors`) and are owed (`creditors`).
export function personTotals(entries: LedgerEntry[]): {
  receivable: number;
  payable: number;
  debtors: number;
  creditors: number;
} {
  let receivable = 0;
  let payable = 0;
  let debtors = 0;
  let creditors = 0;
  for (const [key, balance] of balances(entries)) {
    if (!key.startsWith('person:') || balance === 0) continue;
    if (balance > 0) {
      receivable += balance;
      debtors += 1;
    } else {
      payable -= balance;
      creditors += 1;
    }
  }
  return {
    receivable: roundAmount(receivable),
    payable: roundAmount(payable),
    debtors,
    creditors,
  };
}

// Customers' cheques the company holds, in hand or at the bank.
export const chequesInHand = (entries: LedgerEntry[]): number =>
  balanceOf(entries, { kind: 'chequesReceived' });

// Moving money between the company's own accounts, or entering what it
// already had, is neither income nor spending.
const NOT_IN_OR_OUT: DocType[] = ['transfer', 'opening'];

// Money that came into and went out of the company's accounts in `range`.
// Each document counts once, by its net change to the money accounts, so an
// edited document isn't counted twice and a cleared cheque counts as income.
export function moneyInOut(
  entries: LedgerEntry[],
  range: DayRangeKeys
): { in: number; out: number } {
  const perDocument = new Map<string, number>();
  for (const entry of entries) {
    const day = jalaliKey(entry.date);
    if (
      entry.account.kind !== 'money' ||
      NOT_IN_OR_OUT.includes(entry.ref.type) ||
      day === null ||
      day < range.from ||
      day > range.to
    ) {
      continue;
    }
    const key = `${entry.ref.type}:${entry.ref.id}`;
    perDocument.set(
      key,
      (perDocument.get(key) ?? 0) + parseAmount(entry.delta)
    );
  }
  let into = 0;
  let out = 0;
  for (const net of perDocument.values()) {
    if (net > 0) into += net;
    else out -= net;
  }
  return { in: roundAmount(into), out: roundAmount(out) };
}
