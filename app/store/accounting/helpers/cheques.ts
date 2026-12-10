import { jalaliKey } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';
import type {
  Cheque,
  ChequeDirection,
  ChequeMove,
  ChequeMoveDraft,
  ChequeStatus,
  ChequeStep,
  LedgerLine,
  MoneyAccount,
  MoneyAllocation,
  SettledDocRef,
} from '../types';
import { sameDocRef } from './allocations';
import { formatAmount, parseAmount, roundAmount } from './ledger';

// Where each move leaves a cheque.
export const MOVE_STATUS: Record<ChequeMove, ChequeStatus> = {
  deposit: 'deposited',
  clear: 'cleared',
  bounce: 'bounced',
  return: 'returned',
};

// The moves allowed where a cheque stands. Spending a received cheque
// happens in a payment («خرج چک»), not here.
const MOVES: Record<
  ChequeDirection,
  Partial<Record<ChequeStatus, ChequeMove[]>>
> = {
  received: {
    inHand: ['deposit', 'clear', 'return'],
    deposited: ['clear', 'bounce'],
    bounced: ['return'],
  },
  issued: {
    issued: ['clear', 'bounce'],
    bounced: ['return'],
  },
};

// A cheque's steps that still count, oldest first.
export const liveSteps = (cheque: Cheque): ChequeStep[] =>
  cheque.steps.filter((step) => !step.undoneAt);

export function chequeStatus(cheque: Cheque): ChequeStatus {
  const last = liveSteps(cheque).at(-1);
  if (last) return MOVE_STATUS[last.move];
  if (cheque.spentBy) return 'spent';
  return cheque.direction === 'received' ? 'inHand' : 'issued';
}

export const chequeMoves = (cheque: Cheque): ChequeMove[] =>
  MOVES[cheque.direction][chequeStatus(cheque)] ?? [];

// Move `stepId` and the cheque it belongs to, e.g. for a statement line
// posted under `{ type: 'chequeStep', id }`.
export function findChequeStep(
  cheques: Cheque[],
  stepId: string
): { cheque: Cheque; step: ChequeStep } | undefined {
  for (const cheque of cheques) {
    const step = cheque.steps.find((s) => s.id === stepId);
    if (step) return { cheque, step };
  }
  return undefined;
}

// Whether a cheque has moved on from its receipt or payment, which then
// keeps its line as it is.
export const hasMoved = (cheque: Cheque): boolean =>
  liveSteps(cheque).length > 0 || cheque.spentBy !== '';

// Whether a cheque has any history, an undone move included, which keeps it
// on its receipt or payment.
export const hasHistory = (cheque: Cheque): boolean =>
  cheque.steps.length > 0 || cheque.spentBy !== '';

// A bounce, or a received cheque handed back from our hands, means the
// cheque doesn't pay after all: the person owes its amount again, and what
// it paid is reopened.
export const reopens = (cheque: Cheque, move: ChequeMove): boolean =>
  move === 'bounce' || (move === 'return' && chequeStatus(cheque) === 'inHand');

// What the cheques of receipt or payment `docId` no longer pay: those that
// bounced or went back to their drawer.
export function lostChequesTotal(cheques: Cheque[], docId: string): number {
  let sum = 0;
  for (const cheque of cheques) {
    const status = chequeStatus(cheque);
    if (
      cheque.origin.id === docId &&
      (status === 'bounced' || status === 'returned')
    ) {
      sum += parseAmount(cheque.amount);
    }
  }
  return roundAmount(sum);
}

// The account a move goes through: a clearing after a deposit uses the
// deposit's bank account, and an issued cheque its own; a deposit, or
// cashing a cheque from our hands, uses the one picked.
export function stepAccount(cheque: Cheque, draft: ChequeMoveDraft): string {
  if (draft.move === 'deposit') return draft.accountId ?? '';
  if (draft.move !== 'clear') return '';
  if (cheque.direction === 'issued') return cheque.accountId;
  if (chequeStatus(cheque) === 'deposited') {
    return liveSteps(cheque).at(-1)?.accountId ?? '';
  }
  return draft.accountId ?? '';
}

// What a move posts. A received cheque leaves «cheques received» when it
// clears (into the account), bounces or goes back from our hands (onto the
// person's debt again); an issued one leaves «cheques issued» when it
// clears (out of its bank account) or bounces (we owe the person again).
// Deposits and handing back a bounced cheque post nothing.
export function chequeStepLines(
  cheque: Cheque,
  step: Pick<ChequeStep, 'move' | 'from' | 'accountId'>
): LedgerLine[] {
  const amount = parseAmount(cheque.amount);
  const person = { kind: 'person', id: cheque.personId } as const;
  const money = { kind: 'money', id: step.accountId } as const;
  if (cheque.direction === 'received') {
    const held = { kind: 'chequesReceived' } as const;
    const out = (to: LedgerLine['account']): LedgerLine[] => [
      { account: to, amount },
      { account: held, amount: -amount },
    ];
    if (step.move === 'clear') return out(money);
    if (step.move === 'bounce') return out(person);
    if (step.move === 'return' && step.from === 'inHand') return out(person);
    return [];
  }
  const written = { kind: 'chequesIssued' } as const;
  if (step.move === 'clear') {
    return [
      { account: written, amount },
      { account: money, amount: -amount },
    ];
  }
  if (step.move === 'bounce') {
    return [
      { account: written, amount },
      { account: person, amount: -amount },
    ];
  }
  return [];
}

// What stops `draft` from moving `cheque`. `originDate` is its receipt's
// or payment's date: no move comes before it, or before the last move.
export function chequeMoveProblems(
  cheque: Cheque,
  draft: ChequeMoveDraft,
  context: { accounts: MoneyAccount[]; originDate: string }
): string[] {
  if (!chequeMoves(cheque).includes(draft.move)) {
    return ['این کار در وضعیت فعلی چک ممکن نیست'];
  }
  const problems: string[] = [];
  const day = jalaliKey(draft.date);
  const last = liveSteps(cheque).at(-1);
  if (day === null) {
    problems.push('تاریخ انتخاب نشده است');
  } else if (day < (jalaliKey(context.originDate) ?? 0)) {
    problems.push('تاریخ از تاریخ ثبت چک زودتر است');
  } else if (last && day < (jalaliKey(last.date) ?? 0)) {
    problems.push(
      `تاریخ از مرحله قبلی چک (${convertToPersianDigits(last.date)}) زودتر است`
    );
  }

  const picks =
    draft.move === 'deposit' ||
    (draft.move === 'clear' && chequeStatus(cheque) === 'inHand');
  if (picks) {
    const accountId = stepAccount(cheque, draft);
    const account = context.accounts.find((a) => a.id === accountId);
    if (!accountId) {
      problems.push(
        draft.move === 'deposit'
          ? 'حساب بانکی را انتخاب کنید'
          : 'صندوق یا حساب را انتخاب کنید'
      );
    } else if (!account) {
      problems.push('حساب پیدا نشد');
    } else if (draft.move === 'deposit' && account.kind !== 'bank') {
      problems.push('چک فقط به حساب بانکی واگذار می‌شود');
    } else if (!account.isActive) {
      problems.push(`حساب «${account.name}» غیرفعال است`);
    }
  }
  return problems;
}

// Takes `amount` off `allocations`, the newest settled document first.
// `order` lists the person's documents oldest first (`settleableDocs`); one
// missing from it counts as the newest.
export function releaseAllocations(
  allocations: MoneyAllocation[],
  amount: number,
  order: SettledDocRef[]
): { kept: MoneyAllocation[]; released: MoneyAllocation[] } {
  const rank = (ref: SettledDocRef): number => {
    const index = order.findIndex((other) => sameDocRef(other, ref));
    return index === -1 ? order.length : index;
  };
  let left = roundAmount(amount);
  const released: MoneyAllocation[] = [];
  for (const allocation of [...allocations].sort((a, b) => rank(b) - rank(a))) {
    if (left <= 0) break;
    const take = Math.min(left, parseAmount(allocation.amount));
    if (take <= 0) continue;
    released.push({
      type: allocation.type,
      id: allocation.id,
      amount: formatAmount(take),
    });
    left = roundAmount(left - take);
  }
  const kept = allocations
    .map((allocation) => {
      const taken = released.find((r) => sameDocRef(r, allocation));
      return taken
        ? {
            ...allocation,
            amount: formatAmount(
              parseAmount(allocation.amount) - parseAmount(taken.amount)
            ),
          }
        : allocation;
    })
    .filter((allocation) => parseAmount(allocation.amount) > 0);
  return { kept, released };
}

// Puts `released` back on `allocations`, each as far as its document still
// owes (`roomOf`).
export function restoreAllocations(
  allocations: MoneyAllocation[],
  released: MoneyAllocation[],
  roomOf: (ref: SettledDocRef) => number
): MoneyAllocation[] {
  let result = allocations;
  for (const back of released) {
    const add = roundAmount(
      Math.min(parseAmount(back.amount), Math.max(0, roomOf(back)))
    );
    if (add <= 0) continue;
    const held = result.find((allocation) => sameDocRef(allocation, back));
    result = held
      ? result.map((allocation) =>
          allocation === held
            ? {
                ...allocation,
                amount: formatAmount(parseAmount(allocation.amount) + add),
              }
            : allocation
        )
      : [
          ...result,
          { type: back.type, id: back.id, amount: formatAmount(add) },
        ];
  }
  return result;
}
