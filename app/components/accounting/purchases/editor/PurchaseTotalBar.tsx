import type { ReactNode } from 'react';
import TotalBar from '~/components/floating-table/TotalBar';
import type { TotalStat } from '~/components/invoice/row-cards/RowCardTotals';
import { cleanTrailingZeros, convertToPersianDigits } from '~/lib/utils';
import {
  purchaseTotals,
  toNumber,
  withoutBlankLines,
} from '~/store/accounting/helpers/purchaseLines';
import type { PurchaseDraft } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { formatRials } from '../../shared/format';

// A measure summed over the rows, e.g. «۳۶ مترمربع».
const measure = (values: string[], unit: string): string => {
  const sum = values.reduce((total, value) => total + toNumber(value), 0);
  const text = cleanTrailingZeros(sum.toFixed(2));
  return `${convertToPersianDigits(text)} ${unit}`;
};

// What the rows measure, then items, freight and VAT, and the document's
// total last. An expense counts its rows and categories instead.
function purchaseTotalStats(draft: PurchaseDraft): TotalStat[] {
  const { items, freight, vat, total } = purchaseTotals(draft);
  const kept = withoutBlankLines(draft);
  const money: TotalStat[] = [
    { label: 'اقلام', value: formatRials(items) },
    { label: 'کرایه', value: formatRials(freight) },
    { label: 'ارزش افزوده', value: formatRials(vat) },
  ];
  const sum: TotalStat = {
    label: 'جمع سند',
    value: formatRials(total),
    highlight: true,
  };

  switch (kept.kind) {
    case 'stone':
      return [
        {
          label: 'متراژ',
          value: measure(
            kept.lines.map((line) => line.area),
            'مترمربع'
          ),
        },
        ...money,
        sum,
      ];
    case 'block':
      return [
        {
          label: 'حجم',
          value: measure(
            kept.lines.map((line) => line.volume),
            'مترمکعب'
          ),
        },
        {
          label: 'وزن',
          value: measure(
            kept.lines.map((line) => line.weight),
            'تن'
          ),
        },
        ...money,
        sum,
      ];
    case 'goods':
      return [...money, sum];
    case 'expense': {
      const categories = new Set(kept.lines.map((line) => line.categoryId));
      categories.delete('');
      const count = `${kept.lines.length} ردیف · ${categories.size} دسته`;
      return [{ label: 'اقلام', value: convertToPersianDigits(count) }, sum];
    }
  }
}

// The document's totals, in the dark bar under the invoice tables.
export default function PurchaseTotalBar(): ReactNode {
  const draft = useAccountingStore((state) => state.draft);
  return <TotalBar title="جمع سند" stats={purchaseTotalStats(draft)} />;
}
