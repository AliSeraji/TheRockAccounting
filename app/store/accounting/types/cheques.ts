import type { MoneyAllocation, MoneyDirection } from './money';

// A customer's cheque the company received, or one the company wrote.
export type ChequeDirection = 'received' | 'issued';

// What is written on a cheque. The receipt or payment form fills it in.
export type ChequeDetails = {
  // شناسه صیادی: 16 digits, Latin.
  sayadId: string;
  serial: string;
  // The bank it is drawn on, e.g. «ملت». An issued cheque takes its bank
  // account's.
  bank: string;
  // صادرکننده: who signed a received cheque, when not the person who handed
  // it over; '' for an issued one.
  drawer: string;
  // Jalali y/m/d
  dueDate: string;
};

// Where a cheque stands, worked out from its moves (`chequeStatus`):
// - received: نزد ما (inHand), نزد بانک (deposited), وصول شد (cleared),
//   برگشتی (bounced), خرج شد (spent: given to a supplier by a payment),
//   عودت شد (returned to its drawer);
// - issued: صادر شده (issued), پاس شد (cleared), برگشتی, عودت شد.
export type ChequeStatus =
  | 'inHand'
  | 'deposited'
  | 'cleared'
  | 'bounced'
  | 'spent'
  | 'returned'
  | 'issued';

// What can happen to a cheque after it is received or issued: واگذاری به
// بانک, وصول (پاس), برگشت, عودت. Spending one happens in a payment instead.
export type ChequeMove = 'deposit' | 'clear' | 'bounce' | 'return';

// One move. Steps are only appended; undoing one marks it, reverses its
// ledger lines and leaves it in the cheque's history.
export type ChequeStep = {
  id: string;
  move: ChequeMove;
  // Where the cheque stood before the move.
  from: ChequeStatus;
  // Jalali y/m/d
  date: string;
  // The bank account a deposit went to, or the account a clearing paid
  // into or out of; '' for the other moves.
  accountId: string;
  note: string;
  // What a bounce or a return took off the allocations of the cheque's
  // receipt or payment, reopening those documents. Undoing the step puts
  // them back as far as they still owe.
  released: MoneyAllocation[];
  // ISO timestamp of the undo; null while the step counts.
  undoneAt: string | null;
  // ISO timestamp
  createdAt: string;
};

export type Cheque = ChequeDetails & {
  id: string;
  direction: ChequeDirection;
  // Rials, Latin digits.
  amount: string;
  // An issued cheque's bank account; '' for a received one.
  accountId: string;
  // Who handed it over, or who it was written to, and their name when the
  // receipt or payment was saved.
  personId: string;
  personName: string;
  // The receipt (received) or payment (issued) the cheque came with, or the
  // opening balances for one held on the opening day. Its line there changes
  // only while the cheque hasn't moved.
  origin: { type: MoneyDirection | 'opening'; id: string };
  // The payment that gave a received cheque to a supplier («خرج چک»); ''
  // while it hasn't been spent.
  spentBy: string;
  // Oldest first.
  steps: ChequeStep[];
  // ISO timestamps
  createdAt: string;
  updatedAt: string;
};

// What a move's form hands in. A clearing after a deposit, and an issued
// cheque's, take the cheque's own account, so `accountId` is only needed
// for a deposit and for cashing a cheque straight from our hands.
export type ChequeMoveDraft = {
  move: ChequeMove;
  date: string;
  accountId?: string;
  note?: string;
};

export type ChequeMoveResult = { ok: true } | { ok: false; problems: string[] };

export interface ChequesSlice {
  // Newest first. Receipts and payments add and update them as they save.
  cheques: Cheque[];
  // Moves cheque `id` on, if the move is allowed where it stands
  // (`chequeMoves`), and posts it to the ledger. A bounce, or a return from
  // our hands, also reopens what the cheque paid.
  moveCheque: (id: string, draft: ChequeMoveDraft) => ChequeMoveResult;
  // Undoes cheque `id`'s last move that still counts. Needs
  // `can('editAccountingDoc')`.
  undoChequeStep: (id: string) => ChequeMoveResult;
}
