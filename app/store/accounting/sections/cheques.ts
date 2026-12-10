import type { StateCreator } from 'zustand';
import { newId } from '~/lib/id';
import { can } from '~/lib/permissions';
import { useInvoicesStore } from '~/store/invoices/useInvoicesStore';
import type {
  AccountingStore,
  ChequeMoveResult,
  ChequeStep,
  ChequesSlice,
  MoneyDoc,
} from '../types';
import { sameDocRef, settleableDocs } from '../helpers/allocations';
import {
  chequeMoveProblems,
  chequeStatus,
  chequeStepLines,
  liveSteps,
  lostChequesTotal,
  releaseAllocations,
  reopens,
  restoreAllocations,
  stepAccount,
} from '../helpers/cheques';
import { entriesToPost, parseAmount } from '../helpers/ledger';
import { unallocated } from '../helpers/money';
import { isOpeningCheque } from '../helpers/openingCheques';

const refused = (problem: string): ChequeMoveResult => ({
  ok: false,
  problems: [problem],
});

// The documents `origin`'s person can settle in its direction, oldest
// first, with what each still owes.
const settleableFor = (
  origin: MoneyDoc,
  state: Pick<AccountingStore, 'purchases' | 'moneyDocs' | 'opening'>
) =>
  settleableDocs(origin.direction, origin.personId, {
    invoices: useInvoicesStore.getState().invoices,
    purchases: state.purchases,
    moneyDocs: state.moneyDocs,
    opening: state.opening,
  });

const withAllocations = (
  docs: MoneyDoc[],
  origin: MoneyDoc,
  allocations: MoneyDoc['allocations']
): MoneyDoc[] =>
  docs.map((doc) => (doc.id === origin.id ? { ...origin, allocations } : doc));

export const createChequesSlice: StateCreator<
  AccountingStore,
  [],
  [],
  ChequesSlice
> = (set, get) => ({
  cheques: [],

  moveCheque: (id, draft) => {
    const state = get();
    const { cheques, moneyDocs, moneyAccounts, entries } = state;
    const cheque = cheques.find((candidate) => candidate.id === id);
    if (!cheque) return refused('چک پیدا نشد');
    // A cheque from the opening balances came with no receipt or payment:
    // it settled nothing, so a bounce only puts its amount back on the
    // person's account.
    const origin = moneyDocs.find((doc) => doc.id === cheque.origin.id);
    const originDate = isOpeningCheque(cheque)
      ? state.opening?.date
      : origin?.date;
    if (!originDate) return refused('سند ثبت چک پیدا نشد');
    const problems = chequeMoveProblems(cheque, draft, {
      accounts: moneyAccounts,
      originDate,
    });
    if (problems.length > 0) return { ok: false, problems };

    const now = new Date().toISOString();
    const step: ChequeStep = {
      id: newId(),
      move: draft.move,
      from: chequeStatus(cheque),
      date: draft.date,
      accountId: stepAccount(cheque, draft),
      note: draft.note?.trim() ?? '',
      released: [],
      undoneAt: null,
      createdAt: now,
    };
    let docs = moneyDocs;
    if (origin && reopens(cheque, draft.move)) {
      // What the document holds on account absorbs the cheque first; the
      // rest comes off what it settled, the newest document first.
      const room = unallocated(origin, lostChequesTotal(cheques, origin.id));
      const order = settleableFor(origin, state).map((doc) => doc.ref);
      const { kept, released } = releaseAllocations(
        origin.allocations,
        parseAmount(cheque.amount) - room,
        order
      );
      step.released = released;
      docs = withAllocations(moneyDocs, origin, kept);
    }
    // Balanced by construction, so never null.
    const added =
      entriesToPost(
        entries,
        { type: 'chequeStep', id: step.id },
        step.date,
        chequeStepLines(cheque, step),
        now
      ) ?? [];

    set({
      cheques: cheques.map((other) =>
        other.id === id
          ? { ...other, steps: [...other.steps, step], updatedAt: now }
          : other
      ),
      moneyDocs: docs,
      entries: [...entries, ...added],
    });
    return { ok: true };
  },

  undoChequeStep: (id) => {
    if (!can('editAccountingDoc')) {
      return refused('اجازه لغو مراحل چک را ندارید');
    }
    const state = get();
    const { cheques, moneyDocs, entries } = state;
    const cheque = cheques.find((candidate) => candidate.id === id);
    if (!cheque) return refused('چک پیدا نشد');
    const step = liveSteps(cheque).at(-1);
    if (!step) return refused('مرحله‌ای برای لغو نیست');

    const now = new Date().toISOString();
    let docs = moneyDocs;
    const origin = moneyDocs.find((doc) => doc.id === cheque.origin.id);
    if (origin && step.released.length > 0) {
      // What the step reopened is settled again, as far as each document
      // still owes.
      const open = settleableFor(origin, state);
      const allocations = restoreAllocations(
        origin.allocations,
        step.released,
        (ref) => open.find((doc) => sameDocRef(doc.ref, ref))?.remaining ?? 0
      );
      docs = withAllocations(moneyDocs, origin, allocations);
    }
    const reversed =
      entriesToPost(
        entries,
        { type: 'chequeStep', id: step.id },
        step.date,
        [],
        now
      ) ?? [];

    set({
      cheques: cheques.map((other) =>
        other.id === id
          ? {
              ...other,
              steps: other.steps.map((s) =>
                s.id === step.id ? { ...s, undoneAt: now } : s
              ),
              updatedAt: now,
            }
          : other
      ),
      moneyDocs: docs,
      entries: [...entries, ...reversed],
    });
    return { ok: true };
  },
});
