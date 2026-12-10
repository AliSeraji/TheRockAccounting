import type { StateCreator } from 'zustand';
import { newId } from '~/lib/id';
import { can } from '~/lib/permissions';
import type {
  AccountingStore,
  MoneyAccount,
  MoneyTransfer,
  TreasurySlice,
} from '../types';
import { balanceOf } from '../helpers/balances';
import { entriesToPost, formatAmount, parseAmount } from '../helpers/ledger';
import {
  DEFAULT_CASH_ID,
  cleanMoneyAccount,
  emptyMoneyAccount,
  moneyAccountProblems,
  transferLines,
  transferProblems,
} from '../helpers/treasury';
import { takeNumber } from './numbering';

// Fixed id, so the server and client renders agree.
const mainCashBox: MoneyAccount = {
  ...emptyMoneyAccount,
  id: DEFAULT_CASH_ID,
  name: 'صندوق اصلی',
};

export const createTreasurySlice: StateCreator<
  AccountingStore,
  [],
  [],
  TreasurySlice
> = (set, get) => ({
  moneyAccounts: [mainCashBox],
  transfers: [],

  saveMoneyAccount: (draft, id) => {
    const { moneyAccounts, entries } = get();
    const saved = moneyAccounts.find((account) => account.id === id);
    if (id && !saved) return { ok: false, problems: ['حساب پیدا نشد'] };

    const clean = cleanMoneyAccount({
      ...draft,
      kind: saved?.kind ?? draft.kind,
    });
    const balance = saved
      ? balanceOf(entries, { kind: 'money', id: saved.id })
      : 0;
    const problems = moneyAccountProblems(clean, moneyAccounts, saved, balance);
    if (problems.length > 0) return { ok: false, problems };

    const account: MoneyAccount = {
      ...clean,
      id: saved?.id ?? newId(),
      isActive: saved?.id === DEFAULT_CASH_ID || clean.isActive,
    };
    set({
      moneyAccounts: saved
        ? moneyAccounts.map((other) =>
            other.id === account.id ? account : other
          )
        : [...moneyAccounts, account],
    });
    return { ok: true, id: account.id };
  },

  saveTransfer: (draft, id) => {
    const { transfers, moneyAccounts, entries, counters } = get();
    const existing = transfers.find((saved) => saved.id === id);
    if (id && !existing) return { ok: false, problems: ['سند پیدا نشد'] };
    if (existing && !can('editAccountingDoc')) {
      return { ok: false, problems: ['اجازه ویرایش این سند را ندارید'] };
    }
    const problems = transferProblems(draft, moneyAccounts);
    if (problems.length > 0) return { ok: false, problems };

    const numbered = existing
      ? { number: existing.number, counters }
      : takeNumber(counters, 'transfer');
    const now = new Date().toISOString();
    const transfer: MoneyTransfer = {
      ...draft,
      amount: formatAmount(parseAmount(draft.amount)),
      id: existing?.id ?? newId(),
      number: numbered.number,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now,
    };
    // Balanced by construction, so never null.
    const added =
      entriesToPost(
        entries,
        { type: 'transfer', id: transfer.id },
        transfer.date,
        transferLines(transfer),
        now
      ) ?? [];

    set({
      transfers: existing
        ? transfers.map((saved) =>
            saved.id === transfer.id ? transfer : saved
          )
        : [transfer, ...transfers],
      entries: [...entries, ...added],
      counters: numbered.counters,
    });
    return { ok: true, id: transfer.id, number: transfer.number };
  },
});
