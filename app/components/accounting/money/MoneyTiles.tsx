import type { ReactNode } from 'react';
import { monthOf } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';
import { moneyDocsIn, onAccountTotal } from '~/store/accounting/helpers/money';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import StatTile from '../shared/StatTile';

// This month's receipts and payments and, from md up, the customers' money
// not yet allocated to an invoice. On phones `buttons` close the
// two-column grid.
export default function MoneyTiles({
  buttons,
}: {
  buttons: ReactNode;
}): ReactNode {
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const cheques = useAccountingStore((state) => state.cheques);
  const month = monthOf();
  const receipts = moneyDocsIn(moneyDocs, 'receipt', month.range);
  const payments = moneyDocsIn(moneyDocs, 'payment', month.range);
  const count = (n: number) => `${convertToPersianDigits(n)} سند`;

  return (
    <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-3.5">
      <StatTile
        label={`دریافت‌های ${month.name}`}
        amount={receipts.total}
        tone="in"
        hint={count(receipts.count)}
      />
      <StatTile
        label={`پرداخت‌های ${month.name}`}
        amount={payments.total}
        tone="out"
        hint={count(payments.count)}
      />
      <StatTile
        label="علی‌الحساب مشتریان"
        amount={onAccountTotal(moneyDocs, 'receipt', cheques)}
        hint="پولی که هنوز به فاکتوری تخصیص نیافته"
        className="hidden md:flex"
      />
      {buttons}
    </div>
  );
}
