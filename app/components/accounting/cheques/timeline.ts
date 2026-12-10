import { todayJalali } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';
import { chequeStatus } from '~/store/accounting/helpers/cheques';
import { MONEY_LABELS } from '~/store/accounting/helpers/money';
import { isOpeningCheque } from '~/store/accounting/helpers/openingCheques';
import type {
  Cheque,
  ChequeStatus,
  ChequeStep,
  MoneyAccount,
  MoneyDoc,
  OpeningBalances,
} from '~/store/accounting/types';
import { DOC_TYPE_LABELS } from '../shared/documents';

// One line of a cheque's timeline.
export type TimelineEvent = {
  key: string;
  // What happened: «دریافت از سنگ‌بری آریا», «واگذاری به ملت · ۴۵۱۲».
  title: string;
  // Its date, the document it came with, what it did to a balance and its
  // note, as one line.
  detail: string;
  // The status it led to, which colours its dot.
  tone: ChequeStatus;
  // The Jalali date an undone move was undone on; it stays, crossed out.
  undoneOn?: string;
};

// What the cheque waits on where it stands; null once its life is over.
const WAITING: Partial<Record<ChequeStatus, string>> = {
  inHand: 'منتظر واگذاری به بانک یا وصول',
  deposited: 'منتظر وصول یا برگشت',
  issued: 'منتظر پاس شدن',
  bounced: 'منتظر عودت',
};

const line = (...parts: (string | undefined)[]): string =>
  convertToPersianDigits(parts.filter(Boolean).join(' · '));

const docTitle = (doc: MoneyDoc): string =>
  `${MONEY_LABELS[doc.direction]} #${doc.number}`;

// One move as the timeline tells it. A received cheque's money goes into an
// account and its bounce puts the person's debt back; an issued one's mirror
// that.
function stepEvent(
  cheque: Cheque,
  step: ChequeStep,
  accounts: MoneyAccount[]
): TimelineEvent {
  const received = cheque.direction === 'received';
  const account = accounts.find((a) => a.id === step.accountId)?.name ?? '';
  const debtBack = received
    ? `بدهی ${cheque.personName} برگشت`
    : `بدهی ما به ${cheque.personName} برگشت`;
  const event = (title: string, tone: ChequeStatus, effect?: string) => ({
    key: step.id,
    title: convertToPersianDigits(title),
    detail: line(step.date, effect, step.note),
    tone,
    undoneOn: step.undoneAt ? todayJalali(new Date(step.undoneAt)) : undefined,
  });

  switch (step.move) {
    case 'deposit':
      return event(`واگذاری به ${account || 'بانک'}`, 'deposited');
    case 'clear':
      return event(
        received ? `وصول به ${account}` : `پاس شد از ${account}`,
        'cleared'
      );
    case 'bounce':
      return event('برگشت خورد', 'bounced', debtBack);
    case 'return':
      if (!received) {
        return event(`عودت از ${cheque.personName}`, 'returned');
      }
      // Handed back from our hands, the cheque no longer pays: the debt
      // returns. One that had bounced already owed it.
      return event(
        `عودت به ${cheque.drawer || cheque.personName}`,
        'returned',
        step.from === 'inHand' ? debtBack : undefined
      );
  }
}

// Where the cheque came from, as one line: its receipt or payment and the
// debt it paid, or the opening balances it was entered with, which paid
// nothing.
function originDetail(
  cheque: Cheque,
  moneyDocs: MoneyDoc[],
  opening: OpeningBalances | null
): string {
  if (isOpeningCheque(cheque)) {
    return line(opening?.date, DOC_TYPE_LABELS.opening);
  }
  const origin = moneyDocs.find((doc) => doc.id === cheque.origin.id);
  return line(
    origin?.date,
    origin && docTitle(origin),
    cheque.direction === 'received'
      ? `بدهی ${cheque.personName} کم شد`
      : `بدهی ما به ${cheque.personName} کم شد`
  );
}

// A cheque's life, oldest first: the receipt or payment it came with (or
// the opening balances), each move (undone ones included), the payment it
// was passed on with, and then what it still waits on (`waiting`, null at
// the end of its life).
export function chequeTimeline(
  cheque: Cheque,
  {
    moneyDocs,
    accounts,
    opening,
  }: {
    moneyDocs: MoneyDoc[];
    accounts: MoneyAccount[];
    opening: OpeningBalances | null;
  }
): { events: TimelineEvent[]; waiting: string | null } {
  const received = cheque.direction === 'received';
  const events: TimelineEvent[] = [
    {
      key: 'origin',
      title: convertToPersianDigits(
        received
          ? `دریافت از ${cheque.personName}`
          : `صدور در وجه ${cheque.personName}`
      ),
      detail: originDetail(cheque, moneyDocs, opening),
      tone: received ? 'inHand' : 'issued',
    },
    ...cheque.steps.map((step) => stepEvent(cheque, step, accounts)),
  ];

  const spentBy = cheque.spentBy
    ? moneyDocs.find((doc) => doc.id === cheque.spentBy)
    : undefined;
  if (spentBy) {
    events.push({
      key: 'spent',
      title: convertToPersianDigits(`خرج شد: پرداخت به ${spentBy.personName}`),
      detail: line(
        spentBy.date,
        docTitle(spentBy),
        `بدهی ما به ${spentBy.personName} کم شد`
      ),
      tone: 'spent',
    });
  }

  return { events, waiting: WAITING[chequeStatus(cheque)] ?? null };
}
