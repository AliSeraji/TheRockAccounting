import type { ReactNode } from 'react';
import { Card } from '~/components/ui/card';
import { useIsMobile } from '~/hooks/use-mobile';
import { convertToPersianDigits } from '~/lib/utils';
import {
  chequesInHand,
  moneyTotals,
  personTotals,
} from '~/store/accounting/helpers/balances';
import { chequeStatus } from '~/store/accounting/helpers/cheques';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { formatRials } from '../shared/format';
import StatTile from '../shared/StatTile';

const count = (n: number, noun: string): string =>
  `${convertToPersianDigits(n)} ${noun}`;

// The overview's figures: the cash boxes, the bank accounts, customers'
// cheques in our hands or at the bank, what people owe the company and what
// it owes them. Phones lead with the cash and banks together on a dark tile,
// colour what is owed, and give the debts a row of their own.
export default function KpiTiles(): ReactNode {
  const entries = useAccountingStore((state) => state.entries);
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const cheques = useAccountingStore((state) => state.cheques);
  const isMobile = useIsMobile();

  const money = moneyTotals(entries, accounts);
  const people = personTotals(entries);
  const active = accounts.filter((account) => account.isActive);
  const cashBoxes = active.filter((account) => account.kind === 'cash');
  const banks = active.filter((account) => account.kind === 'bank');
  const chequesInPlay = cheques.filter((cheque) => {
    const status = chequeStatus(cheque);
    return status === 'inHand' || status === 'deposited';
  }).length;

  return (
    <div className="grid grid-cols-2 gap-2.5 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] md:gap-3.5">
      <Card className="col-span-2 flex flex-col gap-1 rounded-2xl border-0 bg-slate-800 px-4 py-3.5 shadow-none md:hidden">
        <span className="text-xs text-brand-300">صندوق + بانک‌ها</span>
        <span className="flex items-baseline gap-1">
          <span dir="ltr" className="text-[22px] font-extrabold text-white">
            {formatRials(money.cash + money.bank)}
          </span>
          <span className="text-xs text-brand-300">ریال</span>
        </span>
      </Card>
      <StatTile
        label="صندوق"
        glyph="ص"
        amount={money.cash}
        hint={
          cashBoxes.length === 1
            ? convertToPersianDigits(cashBoxes[0].name)
            : count(cashBoxes.length, 'صندوق')
        }
      />
      <StatTile
        label="بانک‌ها"
        glyph="ب"
        amount={money.bank}
        hint={count(banks.length, 'حساب بانکی')}
      />
      <StatTile
        label="چک‌های نزد ما"
        glyph="چ"
        amount={chequesInHand(entries)}
        hint={count(chequesInPlay, 'چک در جریان')}
      />
      <StatTile
        label="طلب از اشخاص"
        glyph="+"
        amount={people.receivable}
        tone={isMobile ? 'in' : undefined}
        hint={count(people.debtors, 'شخص بدهکار')}
      />
      <StatTile
        label="بدهی به اشخاص"
        glyph="−"
        amount={people.payable}
        tone={isMobile ? 'out' : undefined}
        hint={count(people.creditors, 'شخص طلبکار')}
        className="col-span-2 max-md:flex-row max-md:items-center max-md:justify-between md:col-span-1"
      />
    </div>
  );
}
