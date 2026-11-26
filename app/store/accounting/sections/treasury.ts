import type { StateCreator } from 'zustand';
import { newId } from '~/lib/id';
import { can } from '~/lib/permissions';
import type {
  AccountingStore,
  MoneyAccount,
  MoneyTransfer,
  TreasurySlice,
} from '../types';
import { entriesToPost, formatAmount, parseAmount } from '../helpers/ledger';
import {
  DEFAULT_CASH_ID,
  emptyMoneyAccount,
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

  addMoneyAccount: (account) => {
    const id = newId();
    set((state) => ({
      moneyAccounts: [...state.moneyAccounts, { ...account, id }],
    }));
    return id;
  },

  updateMoneyAccount: (id, account) =>
    set((state) => ({
      moneyAccounts: state.moneyAccounts.map((saved) =>
        saved.id === id
          ? { ...account, id, kind: saved.kind, isActive: saved.isActive }
          : saved
      ),
    })),

  setMoneyAccountActive: (id, active) =>
    set((state) =>
      id === DEFAULT_CASH_ID
        ? {}
        : {
            moneyAccounts: state.moneyAccounts.map((saved) =>
              saved.id === id ? { ...saved, isActive: active } : saved
            ),
          }
    ),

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
