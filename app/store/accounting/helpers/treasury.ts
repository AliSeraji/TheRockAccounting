import { jalaliKey } from '~/lib/jalali';
import {
  digitsOnly,
  isValidBankAccount,
  isValidCardNumber,
  isValidIban,
} from '~/lib/validation';
import { normalizeName } from '../../customers/helpers';
import type {
  LedgerLine,
  MoneyAccount,
  MoneyAccountDraft,
  TransferDraft,
} from '../types';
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

// An account as it is stored: text trimmed, numbers as Latin digits, and no
// bank details on a cash box.
export function cleanMoneyAccount(draft: MoneyAccountDraft): MoneyAccountDraft {
  const name = draft.name.trim();
  if (draft.kind === 'cash') {
    const { bank, branch, accountNumber, cardNumber, iban } = emptyMoneyAccount;
    return { ...draft, name, bank, branch, accountNumber, cardNumber, iban };
  }
  return {
    ...draft,
    name,
    bank: draft.bank.trim(),
    branch: draft.branch.trim(),
    accountNumber: digitsOnly(draft.accountNumber),
    cardNumber: digitsOnly(draft.cardNumber),
    iban: digitsOnly(draft.iban),
  };
}

// What stops an account from being saved. `saved` is the account being
// edited and `balance` what it holds: an account still holding money can't
// be deactivated, or the money would drop out of every picker.
export function moneyAccountProblems(
  draft: MoneyAccountDraft,
  accounts: MoneyAccount[],
  saved?: MoneyAccount,
  balance = 0
): string[] {
  const problems: string[] = [];
  const name = normalizeName(draft.name);
  if (!name) problems.push('نام حساب وارد نشده است');
  else if (
    accounts.some(
      (account) =>
        account.id !== saved?.id && normalizeName(account.name) === name
    )
  ) {
    problems.push(`حساب دیگری با نام «${draft.name.trim()}» ثبت شده است`);
  }
  if (draft.kind === 'bank') {
    if (!draft.bank.trim()) problems.push('بانک انتخاب نشده است');
    if (!draft.accountNumber) problems.push('شماره حساب وارد نشده است');
    else if (!isValidBankAccount(draft.accountNumber)) {
      problems.push('شماره حساب معتبر نیست');
    }
    if (draft.cardNumber && !isValidCardNumber(draft.cardNumber)) {
      problems.push('شماره کارت معتبر نیست');
    }
    if (draft.iban && !isValidIban(draft.iban)) {
      problems.push('شماره شبا معتبر نیست');
    }
  }
  if (saved?.isActive && !draft.isActive && roundAmount(balance) !== 0) {
    problems.push(
      'حسابی که مانده دارد غیرفعال نمی‌شود. ابتدا مانده آن را به حساب دیگری منتقل کنید'
    );
  }
  return problems;
}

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
