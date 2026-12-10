import { convertToPersianDigits } from '~/lib/utils';
import { chequeStatus, reopens } from '~/store/accounting/helpers/cheques';
import { parseAmount } from '~/store/accounting/helpers/ledger';
import type {
  Cheque,
  ChequeMove,
  MoneyAccount,
} from '~/store/accounting/types';
import { formatRials } from '../shared/format';

// What a move's button says where the cheque stands. A received cheque
// cashed straight from our hands is «وصول»; one the bank cleared is «وصول
// شد», as the bank reports it.
export function moveLabel(cheque: Cheque, move: ChequeMove): string {
  const received = cheque.direction === 'received';
  switch (move) {
    case 'deposit':
      return 'واگذاری به بانک';
    case 'clear':
      if (!received) return 'پاس شد';
      return chequeStatus(cheque) === 'deposited' ? 'وصول شد' : 'وصول';
    case 'bounce':
      return 'برگشت خورد';
    case 'return':
      return 'عودت';
  }
}

// The account a move's form asks for: a deposit picks a bank account, and
// cashing a cheque from our hands any cash box or account. Other moves use
// the cheque's own account, or none.
export function movePicks(
  cheque: Cheque,
  move: ChequeMove
): MoneyAccount['kind'] | 'any' | null {
  if (move === 'deposit') return 'bank';
  if (
    move === 'clear' &&
    cheque.direction === 'received' &&
    chequeStatus(cheque) === 'inHand'
  ) {
    return 'any';
  }
  return null;
}

// What a move will do to the balances, said before it is confirmed.
// `account` is the name of the account it goes through, '' if none yet.
export function moveEffect(
  cheque: Cheque,
  move: ChequeMove,
  account: string
): string {
  const amount = `${formatRials(parseAmount(cheque.amount))} ریال`;
  const received = cheque.direction === 'received';
  const { personName } = cheque;
  let text: string;
  if (move === 'deposit') {
    text = 'تا وصول چک، موجودی هیچ حسابی تغییر نمی‌کند.';
  } else if (move === 'clear') {
    const into = account ? `«${account}»` : 'حساب انتخاب‌شده';
    text = received
      ? `${amount} به موجودی ${into} اضافه می‌شود.`
      : `${amount} از موجودی ${into} کم می‌شود.`;
  } else if (reopens(cheque, move)) {
    text = received
      ? `بدهی ${personName} به اندازه ${amount} برمی‌گردد و آنچه با این چک تسویه شده بود دوباره باز می‌شود.`
      : `بدهی ما به ${personName} به اندازه ${amount} برمی‌گردد و آنچه با این چک تسویه شده بود دوباره باز می‌شود.`;
  } else {
    text = received
      ? `چک به ${cheque.drawer || personName} برگردانده می‌شود. مانده‌ها تغییری نمی‌کنند، چون بدهی هنگام برگشت چک برگشته است.`
      : `چک از ${personName} پس گرفته می‌شود. مانده‌ها تغییری نمی‌کنند، چون بدهی ما هنگام برگشت چک برگشته است.`;
  }
  return convertToPersianDigits(text);
}
