import type { ReactNode } from 'react';
import FloatingRow from '~/components/floating-table/FloatingRow';
import FloatingTable from '~/components/floating-table/FloatingTable';
import NumberCell from '~/components/floating-table/NumberCell';
import {
  ROW_NUMBER_COLUMN,
  type FloatingColumn,
} from '~/components/floating-table/columns';
import PersianNumericInput from '~/components/invoice/PersianNumericInput';
import { CARD_INPUT, CARD_LABEL } from '~/components/invoice/row-cards/styles';
import { Card } from '~/components/ui/card';
import { Label } from '~/components/ui/label';
import { TableCell } from '~/components/ui/table';
import { useIsMobile } from '~/hooks/use-mobile';
import { convertToPersianDigits } from '~/lib/utils';
import { sameDocRef } from '~/store/accounting/helpers/allocations';
import { formatRials } from '../../shared/format';
import { FORM_TEXT } from './texts';
import type { MoneyForm } from './useMoneyForm';

// The dialog is narrow, so «ردیف» needs more than the invoice tables' 3%
// (as in the stock card).
const NUMBER_COLUMN = {
  ...ROW_NUMBER_COLUMN,
  width: 'w-[8%]',
} satisfies FloatingColumn;

const COLUMNS = {
  doc: { label: '', width: 'w-[23%]', align: 'start' },
  date: { label: 'تاریخ', width: 'w-[17%]' },
  remaining: { label: 'مانده', unit: 'ریال', width: 'w-[23%]' },
  share: { label: '', unit: 'ریال', width: 'w-[29%]' },
} satisfies Record<string, FloatingColumn>;

// تخصیص: the person's invoices (or purchases) still owing, oldest first,
// with what this document pays of each. A floating table on desktop, a card
// each on phones.
export default function AllocationList({
  form,
}: {
  form: MoneyForm;
}): ReactNode {
  const isMobile = useIsMobile();
  const { direction, personId, allocations } = form.draft;
  const text = FORM_TEXT[direction];
  const shareOf = (doc: (typeof form.docs)[number]) =>
    allocations.find((a) => sameDocRef(a, doc.ref))?.amount ?? '';
  const columns = {
    ...COLUMNS,
    doc: { ...COLUMNS.doc, label: text.docColumn },
    share: { ...COLUMNS.share, label: text.share },
  };

  const empty = !personId
    ? text.pickPersonFirst
    : form.docs.length === 0
      ? text.nothingOpen
      : null;

  return (
    <section className="flex flex-col gap-2">
      <div className="flex flex-col gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-3">
        <h3 className="text-sm font-bold text-slate-800">{text.allocations}</h3>
        <span className="text-xs text-slate-600">{text.allocationHint}</span>
      </div>

      {empty ? (
        <p className="rounded-xl border border-dashed border-slate-300 px-3 py-4 text-center text-[13px] text-slate-600">
          {empty}
        </p>
      ) : isMobile ? (
        <div className="flex flex-col gap-2">
          {form.docs.map((doc) => (
            <Card
              key={`${doc.ref.type}:${doc.ref.id}`}
              className="flex flex-col gap-2.5 rounded-2xl border-slate-200 p-3 shadow-none"
            >
              <div className="flex items-baseline justify-between gap-2">
                <b className="text-[14.5px] text-slate-900">{doc.title}</b>
                <span className="text-[12.5px] text-slate-600">
                  {convertToPersianDigits(doc.date)}
                </span>
              </div>
              <div className="grid grid-cols-2 items-end gap-2.5 border-t border-dashed border-slate-200 pt-2.5">
                <div className="flex flex-col gap-1">
                  <span className={CARD_LABEL}>مانده</span>
                  <span className="text-[13px] font-medium text-slate-700">
                    {formatRials(doc.remaining)}
                  </span>
                </div>
                <Label className="flex flex-col items-stretch gap-1 font-normal">
                  <span className={CARD_LABEL}>{text.share}</span>
                  <PersianNumericInput
                    value={shareOf(doc)}
                    onChange={(amount) => form.setAllocation(doc.ref, amount)}
                    isPrice
                    readOnly={false}
                    placeholder="۰"
                    className={CARD_INPUT}
                  />
                </Label>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="rounded-xl bg-slate-50 px-2 pt-2">
          <FloatingTable
            columns={[NUMBER_COLUMN, ...Object.values(columns)]}
            track
          >
            {form.docs.map((doc, index) => (
              <FloatingRow
                key={`${doc.ref.type}:${doc.ref.id}`}
                number={index + 1}
                numberWidth={NUMBER_COLUMN.width}
              >
                <TableCell
                  className={`${columns.doc.width} px-2.5 font-bold text-slate-900`}
                >
                  {doc.title}
                </TableCell>
                <TableCell
                  className={`${columns.date.width} text-center text-slate-700`}
                >
                  {convertToPersianDigits(doc.date)}
                </TableCell>
                <TableCell
                  className={`${columns.remaining.width} text-center text-slate-800`}
                >
                  {formatRials(doc.remaining)}
                </TableCell>
                <NumberCell
                  column={columns.share}
                  value={shareOf(doc)}
                  onChange={(amount) => form.setAllocation(doc.ref, amount)}
                  isPrice
                  placeholder="۰"
                />
              </FloatingRow>
            ))}
          </FloatingTable>
        </div>
      )}
    </section>
  );
}
