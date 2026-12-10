import { warehouseTitle } from '~/components/warehouse/common';
import { jalaliKey } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';
import { liveSteps, MOVE_STATUS } from '~/store/accounting/helpers/cheques';
import { parseAmount } from '~/store/accounting/helpers/ledger';
import { instrumentsTotal } from '~/store/accounting/helpers/money';
import { purchaseTotals } from '~/store/accounting/helpers/purchaseLines';
import {
  purchaseRef,
  purchaseSeries,
} from '~/store/accounting/helpers/purchases';
import type {
  Cheque,
  DocRef,
  ExpenseCategory,
  MoneyAccount,
  MoneyDoc,
  MoneyTransfer,
  SavedPurchase,
} from '~/store/accounting/types';
import { chequeStatusLabel } from '../cheques/common';
import { chequeParty } from '../cheques/useChequeRows';
import { methodText } from '../money/useMoneyRows';
import { partyOf } from '../purchases/columns';

export type RecentKind = 'money' | 'purchase' | 'cheque' | 'transfer';

// One row of «آخرین اسناد».
export type RecentDoc = {
  id: string;
  ref: DocRef;
  kind: RecentKind;
  // What the type chip reads: «دریافت», «خرید», «هزینه», «چک» …
  label: string;
  // Gold for a receipt, blue for a payment.
  direction?: 'in' | 'out';
  // The document's number, or a cheque's serial.
  number: string;
  date: string;
  party: string;
  // The cash box or bank account, or how the money moved; '' for none.
  account: string;
  // + into the company's money, − out of it; unsigned when the document
  // moved no money, as a purchase on credit or a transfer between its own
  // accounts.
  amount: number;
  signed: boolean;
  createdAt: string;
};

export type RecentSources = {
  moneyDocs: MoneyDoc[];
  purchases: SavedPurchase[];
  cheques: Cheque[];
  transfers: MoneyTransfer[];
  accounts: MoneyAccount[];
  categories: ExpenseCategory[];
};

const nameOf = (accounts: MoneyAccount[], id: string): string =>
  accounts.find((account) => account.id === id)?.name ?? '';

// Receipts and payments that carry an amount; an emptied linked one is left
// out.
const moneyRows = ({ moneyDocs, accounts }: RecentSources): RecentDoc[] =>
  moneyDocs.flatMap((doc): RecentDoc[] => {
    const total = instrumentsTotal(doc);
    if (total <= 0) return [];
    const receipt = doc.direction === 'receipt';
    return [
      {
        id: `${doc.direction}:${doc.id}`,
        ref: { type: doc.direction, id: doc.id },
        kind: 'money',
        label: receipt ? 'دریافت' : 'پرداخت',
        direction: receipt ? 'in' : 'out',
        number: doc.number,
        date: doc.date,
        party: doc.personName,
        account: methodText(doc, accounts),
        amount: receipt ? total : -total,
        signed: true,
        createdAt: doc.createdAt,
      },
    ];
  });

// Purchases, expenses and حواله‌های مصرف at their total. Money paid now
// shows as its own payment; only an expense without a party pays itself,
// from its account. A حواله moves no money and names the warehouse its
// goods left.
const purchaseRows = ({
  purchases,
  accounts,
  categories,
}: RecentSources): RecentDoc[] =>
  purchases.map((purchase): RecentDoc => {
    const paysItself = purchase.kind === 'expense' && !purchase.personName;
    const total = purchaseTotals(purchase).total;
    const ref = purchaseRef(purchase.kind, purchase.id);
    return {
      id: `${ref.type}:${purchase.id}`,
      ref,
      kind: 'purchase',
      label: purchaseSeries(purchase.kind),
      number: purchase.number,
      date: purchase.date,
      party: partyOf(purchase, categories),
      account:
        purchase.kind === 'consumption'
          ? warehouseTitle(purchase.warehouse)
          : paysItself
            ? nameOf(accounts, purchase.paidFrom)
            : '',
      amount: paysItself ? -total : total,
      signed: paysItself,
      createdAt: purchase.createdAt,
    };
  });

// Each cheque move that still counts, named by where it left the cheque
// («وصول شد»). A clearing moves money into or out of its account.
const chequeRows = ({
  cheques,
  moneyDocs,
  accounts,
}: RecentSources): RecentDoc[] =>
  cheques.flatMap((cheque) =>
    liveSteps(cheque).map((step): RecentDoc => {
      const amount = parseAmount(cheque.amount);
      const status = chequeStatusLabel(
        MOVE_STATUS[step.move],
        cheque.direction
      );
      const clears = step.move === 'clear';
      return {
        id: `chequeStep:${step.id}`,
        ref: { type: 'chequeStep', id: step.id },
        kind: 'cheque',
        label: 'چک',
        number: cheque.serial,
        date: step.date,
        party: `${chequeParty(cheque, moneyDocs)} — ${status}`,
        account: nameOf(accounts, step.accountId),
        amount: clears && cheque.direction === 'issued' ? -amount : amount,
        signed: clears,
        createdAt: step.createdAt,
      };
    })
  );

// Money moved between two of the company's own accounts.
const transferRows = ({ transfers, accounts }: RecentSources): RecentDoc[] =>
  transfers.map(
    (transfer): RecentDoc => ({
      id: `transfer:${transfer.id}`,
      ref: { type: 'transfer', id: transfer.id },
      kind: 'transfer',
      label: 'انتقال',
      number: transfer.number,
      date: transfer.date,
      party: `${nameOf(accounts, transfer.fromId)} ← ${nameOf(accounts, transfer.toId)}`,
      account: '',
      amount: parseAmount(transfer.amount),
      signed: false,
      createdAt: transfer.createdAt,
    })
  );

const newestFirst = (a: RecentDoc, b: RecentDoc): number =>
  (jalaliKey(b.date) ?? 0) - (jalaliKey(a.date) ?? 0) ||
  b.createdAt.localeCompare(a.createdAt);

// The latest `limit` accounting documents of every kind, newest first:
// receipts, payments, purchases, expenses, cheque moves and transfers.
// Invoices live on their own page.
export function recentRows(sources: RecentSources, limit: number): RecentDoc[] {
  return [
    ...moneyRows(sources),
    ...purchaseRows(sources),
    ...chequeRows(sources),
    ...transferRows(sources),
  ]
    .sort(newestFirst)
    .slice(0, limit)
    .map((row) => ({
      ...row,
      party: convertToPersianDigits(row.party),
      account: convertToPersianDigits(row.account),
    }));
}
