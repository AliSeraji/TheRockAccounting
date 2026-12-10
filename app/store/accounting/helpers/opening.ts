import { jalaliKey } from '~/lib/jalali';
import { convertToEnDigits, convertToPersianDigits } from '~/lib/utils';
import type { Customer } from '../../customers/types';
import type { StockChange, WarehouseId } from '../../warehouse/types';
import type {
  DocRef,
  LedgerLine,
  MoneyAccount,
  OpeningBalances,
  OpeningCheque,
  OpeningDraft,
} from '../types';
import { cleanAmount, digitsOnly, parseAmount, roundAmount } from './ledger';

// The opening balances are one document.
export const OPENING_ID = 'opening';
export const OPENING_REF: DocRef = { type: 'opening', id: OPENING_ID };

// How a person's opening balance is named where money settles it.
export const OPENING_TITLE = 'مانده افتتاحیه';

// A blank opening, dated `date`.
export const emptyOpening = (date: string): OpeningDraft => ({
  date,
  money: [],
  people: [],
  stock: [],
  cheques: [],
});

// The saved opening as a draft for the form to edit.
export const draftOf = ({
  createdAt: _created,
  updatedAt: _updated,
  ...draft
}: OpeningBalances): OpeningDraft => draft;

// What `personId` owed the company on the opening day (+), or it owed
// them (−); 0 when they have no opening balance.
export const openingAmount = (
  opening: Pick<OpeningDraft, 'people'> | null,
  personId: string
): number =>
  parseAmount(
    opening?.people.find((line) => line.personId === personId)?.amount ?? ''
  );

// Whether the opening balances name `personId`, with a balance or a
// cheque; such a person can't be deleted.
export const openingNames = (
  opening: OpeningDraft | null,
  personId: string
): boolean =>
  !!opening &&
  (opening.people.some((line) => line.personId === personId) ||
    opening.cheques.some((line) => line.personId === personId));

// A typed quantity as it is stored: Latin digits, no separators, and as
// many decimals as typed (a block's cubic metres need three).
const cleanQuantity = (quantity: string): string =>
  String(parseAmount(convertToEnDigits(quantity).replace(/[,٬]/g, '')));

// The draft as it is kept: amounts and quantities in Latin digits, lines
// without an amount or quantity left out, names and banks trimmed, and a
// cheque's Sayad ID and serial as digits. A line with an amount but no
// person stays, for the checks to name.
export function cleanOpening(draft: OpeningDraft): OpeningDraft {
  const filled = (amount: string) => parseAmount(amount) !== 0;
  return {
    ...draft,
    money: draft.money
      .map((line) => ({ ...line, amount: cleanAmount(line.amount) }))
      .filter((line) => filled(line.amount)),
    people: draft.people
      .map((line) => ({
        ...line,
        personName: line.personName.trim(),
        amount: cleanAmount(line.amount),
      }))
      .filter((line) => filled(line.amount)),
    stock: draft.stock
      .map((line) => ({
        ...line,
        quantity: cleanQuantity(line.quantity),
        unitCost: line.unitCost.trim() && cleanAmount(line.unitCost),
      }))
      .filter((line) => filled(line.quantity)),
    cheques: draft.cheques.map((line) => ({
      ...line,
      personName: line.personName.trim(),
      amount: cleanAmount(line.amount),
      sayadId: digitsOnly(line.sayadId),
      serial: digitsOnly(line.serial),
      bank: line.bank.trim(),
      drawer: line.drawer.trim(),
    })),
  };
}

export interface OpeningContext {
  accounts: MoneyAccount[];
  people: Customer[];
  // Whether a warehouse still has the item, and what to call it.
  itemName: (warehouse: WarehouseId, itemId: string) => string | undefined;
}

// What stops the cash, people and stock of a cleaned `draft` from being
// saved. The cheque lines are checked by `openingChequeProblems`.
export function openingProblems(
  draft: OpeningDraft,
  { accounts, people, itemName }: OpeningContext
): string[] {
  const problems: string[] = [];
  if (jalaliKey(draft.date) === null) {
    problems.push('تاریخ افتتاحیه انتخاب نشده است');
  }

  const accountIds = new Set<string>();
  for (const line of draft.money) {
    const account = accounts.find((a) => a.id === line.accountId);
    if (!account) {
      problems.push('حساب یکی از موجودی‌های صندوق و بانک پیدا نشد');
      continue;
    }
    const name = convertToPersianDigits(account.name);
    if (accountIds.has(account.id)) {
      problems.push(`موجودی «${name}» دو بار آمده است`);
    }
    accountIds.add(account.id);
    if (parseAmount(line.amount) < 0) {
      problems.push(`موجودی «${name}» نمی‌تواند منفی باشد`);
    }
  }

  const personIds = new Set<string>();
  for (const line of draft.people) {
    const name = convertToPersianDigits(line.personName);
    if (!people.some((person) => person.id === line.personId)) {
      problems.push(
        name
          ? `«${name}» را از فهرست اشخاص انتخاب کنید`
          : 'شخص یکی از مانده‌های اشخاص انتخاب نشده است'
      );
      continue;
    }
    if (personIds.has(line.personId)) {
      problems.push(`مانده «${name}» دو بار آمده است`);
    }
    personIds.add(line.personId);
  }

  const itemKeys = new Set<string>();
  for (const line of draft.stock) {
    if (!line.itemId) {
      problems.push('کالای یکی از ردیف‌های موجودی انبار انتخاب نشده است');
      continue;
    }
    const name = itemName(line.warehouse, line.itemId);
    if (name === undefined) {
      problems.push('یکی از کالاهای موجودی انبار دیگر در انبار نیست');
      continue;
    }
    const key = `${line.warehouse}:${line.itemId}`;
    if (itemKeys.has(key)) problems.push(`موجودی «${name}» دو بار آمده است`);
    itemKeys.add(key);
    if (parseAmount(line.quantity) < 0) {
      problems.push(`موجودی «${name}» نمی‌تواند منفی باشد`);
    }
    if (parseAmount(line.unitCost) < 0) {
      problems.push(`بهای واحد «${name}» نمی‌تواند منفی باشد`);
    }
  }
  return problems;
}

// What each warehouse's opening stock is worth at the unit costs given.
// An item without a cost adds nothing.
export function openingStockValue(
  stock: OpeningDraft['stock']
): Map<WarehouseId, number> {
  const values = new Map<WarehouseId, number>();
  for (const line of stock) {
    const value = parseAmount(line.quantity) * parseAmount(line.unitCost);
    values.set(line.warehouse, (values.get(line.warehouse) ?? 0) + value);
  }
  for (const [warehouse, value] of values) {
    values.set(warehouse, roundAmount(value));
  }
  return values;
}

// The form's totals, in rials: cash and banks, what people owed us and what
// we owed them, the stock's value, cheques in hand and issued, and what it
// all comes to (`equity`, what the `opening` account takes).
export type OpeningTotals = {
  money: number;
  receivable: number;
  payable: number;
  stock: number;
  chequesIn: number;
  chequesOut: number;
  equity: number;
};

export function openingTotals(draft: OpeningDraft): OpeningTotals {
  const sum = (amounts: number[]) =>
    roundAmount(amounts.reduce((total, amount) => total + amount, 0));
  const people = draft.people.map((line) => parseAmount(line.amount));
  const cheques = (direction: OpeningCheque['direction']) =>
    sum(
      draft.cheques
        .filter((line) => line.direction === direction)
        .map((line) => parseAmount(line.amount))
    );
  const totals = {
    money: sum(draft.money.map((line) => parseAmount(line.amount))),
    receivable: sum(people.filter((amount) => amount > 0)),
    payable: -sum(people.filter((amount) => amount < 0)),
    stock: sum([...openingStockValue(draft.stock).values()]),
    chequesIn: cheques('received'),
    chequesOut: cheques('issued'),
  };
  return {
    ...totals,
    equity: roundAmount(
      totals.money +
        totals.receivable -
        totals.payable +
        totals.stock +
        totals.chequesIn -
        totals.chequesOut
    ),
  };
}

// What the opening balances post. Each figure goes to its own account:
// cash and banks, people (+ they owed us), the warehouses' stock at cost,
// customers' cheques in hand (+) and our cheques not yet cleared (−). The
// `opening` account takes the other side of them all.
export function openingLedgerLines(opening: OpeningDraft): LedgerLine[] {
  const lines: LedgerLine[] = [
    ...opening.money.map((line) => ({
      account: { kind: 'money', id: line.accountId } as const,
      amount: parseAmount(line.amount),
    })),
    ...opening.people.map((line) => ({
      account: { kind: 'person', id: line.personId } as const,
      amount: parseAmount(line.amount),
      note: line.personName,
    })),
    ...[...openingStockValue(opening.stock)].map(([warehouse, value]) => ({
      account: { kind: 'inventory', id: warehouse } as const,
      amount: value,
    })),
    ...opening.cheques.map((line) =>
      line.direction === 'received'
        ? {
            account: { kind: 'chequesReceived' } as const,
            amount: parseAmount(line.amount),
            note: line.serial,
          }
        : {
            account: { kind: 'chequesIssued' } as const,
            amount: -parseAmount(line.amount),
            note: line.serial,
          }
    ),
  ].filter((line) => roundAmount(line.amount) !== 0);
  const total = roundAmount(
    lines.reduce((sum, line) => sum + roundAmount(line.amount), 0)
  );
  return total === 0
    ? lines
    : [...lines, { account: { kind: 'opening' }, amount: -total }];
}

// The stock the opening balances bring into the warehouses.
export const openingStockChanges = (opening: OpeningDraft): StockChange[] =>
  opening.stock
    .map((line) => ({
      warehouse: line.warehouse,
      itemId: line.itemId,
      delta: parseAmount(line.quantity),
    }))
    .filter((change) => change.delta > 0);

// The unit cost the opening balances gave an item, for a حواله مصرف of an
// item never bought since; 0 when none.
export const openingUnitCost = (
  opening: OpeningBalances | null,
  warehouse: WarehouseId,
  itemId: string
): number =>
  parseAmount(
    opening?.stock.find(
      (line) => line.warehouse === warehouse && line.itemId === itemId
    )?.unitCost ?? ''
  );
