import { jalaliKey } from '~/lib/jalali';
import type { LedgerLine, MoneyAccount, TransferDraft } from '../types';
import { parseAmount, roundAmount } from './ledger';

// The cash box every company starts with. A received amount typed on an
// invoice goes here unless another account is picked, so it can't be
// deactivated.
export const DEFAULT_CASH_ID = '1';

export const emptyMoneyAccount: MoneyAccount = {
  id: '',
  kind: 'cash',
  name: '',
  bank: '',
  branch: '',
  accountNumber: '',
  cardNumber: '',
  iban: '',
  isActive: true,
};

// What stops a transfer from being saved.
export function transferProblems(
  draft: TransferDraft,
  accounts: MoneyAccount[]
): string[] {
  const problems: string[] = [];
  const check = (id: string, side: string) => {
    const account = accounts.find((a) => a.id === id);
    if (!id) problems.push(`حساب ${side} انتخاب نشده است`);
    else if (!account) problems.push(`حساب ${side} پیدا نشد`);
    else if (!account.isActive) {
      problems.push(`حساب «${account.name}» غیرفعال است`);
    }
  };
  check(draft.fromId, 'مبدأ');
  check(draft.toId, 'مقصد');
  if (draft.fromId && draft.fromId === draft.toId) {
    problems.push('حساب مبدأ و مقصد یکی است');
  }
  if (!(roundAmount(parseAmount(draft.amount)) > 0)) {
    problems.push('مبلغ انتقال وارد نشده است');
  }
  if (jalaliKey(draft.date) === null) {
    problems.push('تاریخ انتقال انتخاب نشده است');
  }
  return problems;
}

// Into the destination, out of the source.
export const transferLines = (draft: TransferDraft): LedgerLine[] => {
  const amount = roundAmount(parseAmount(draft.amount));
  return [
    { account: { kind: 'money', id: draft.toId }, amount },
    { account: { kind: 'money', id: draft.fromId }, amount: -amount },
  ];
};
