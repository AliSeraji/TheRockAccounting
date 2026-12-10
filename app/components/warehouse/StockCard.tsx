import type { ReactNode } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import FloatingTable from '../floating-table/FloatingTable';
import FloatingRow from '../floating-table/FloatingRow';
import {
  ROW_NUMBER_COLUMN,
  type FloatingColumn,
} from '../floating-table/columns';
import { cn, convertToPersianDigits } from '~/lib/utils';
import { useIsMobile } from '~/hooks/use-mobile';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { useInvoicesStore } from '~/store/invoices/useInvoicesStore';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import type {
  StockDocumentType,
  StockMovement,
  StockMovementRef,
  WarehouseId,
} from '~/store/warehouse/types';
import {
  TRANSFER_TARGET,
  formatQuantity,
  parseQuantity,
} from '~/store/warehouse/helpers';
import { MOVEMENT_REASONS, STOCK_DOCUMENTS } from './constants';
import { WAREHOUSE_SECTIONS } from './common';
import { formatDateTime, formatNumber, stockUnit } from './format';

const headClass =
  'border border-slate-300 p-2 text-xs text-center text-slate-800 whitespace-nowrap';
const cellClass = 'border border-slate-200 p-2 text-center text-slate-700';

// The desktop stock card's columns after the row number.
const COLUMNS = {
  number: { ...ROW_NUMBER_COLUMN, width: 'w-[8%]' },
  date: { label: 'تاریخ', width: 'w-[26%]' },
  description: { label: 'شرح', width: 'w-[34%]', align: 'start' },
  change: { label: 'تغییر', width: 'w-[16%]' },
  balance: { label: 'مانده', width: 'w-[16%]' },
} satisfies Record<string, FloatingColumn>;

const sectionTitle = (id: WarehouseId) =>
  WAREHOUSE_SECTIONS.find((s) => s.id === id)?.title ?? '';

const isDocument = (
  type: StockMovementRef['type']
): type is StockDocumentType => type in STOCK_DOCUMENTS;

// What a movement was. A document's movements name it and its number, and
// transfers the other warehouse.
const describe = (
  { reason, warehouse, delta, ref }: StockMovement,
  documentNumber?: string
): string => {
  if (ref && isDocument(ref.type)) {
    const document = [STOCK_DOCUMENTS[ref.type], documentNumber]
      .filter(Boolean)
      .join(' ');
    return `${MOVEMENT_REASONS[reason]} (${convertToPersianDigits(document)})`;
  }
  if (reason !== 'transfer') return MOVEMENT_REASONS[reason];
  if (warehouse !== 'main' && warehouse !== 'secondary') return 'انتقال';
  const other = sectionTitle(TRANSFER_TARGET[warehouse]);
  return delta.startsWith('-') ? `انتقال به ${other}` : `انتقال از ${other}`;
};

const amountClass = (value: string) =>
  value.startsWith('-') ? 'text-red-700' : 'text-emerald-700';

const signedDelta = (delta: string) =>
  convertToPersianDigits(delta.startsWith('-') ? delta : `+${delta}`);

// One item's stock card: its movements, oldest first, with the balance after
// each. Desktop shows floating rows under the segmented header; phones keep
// the bordered grid.
export default function StockCard({
  warehouse,
  itemId,
}: {
  warehouse: WarehouseId;
  itemId: string;
}): ReactNode {
  const movements = useWarehouseStore((state) => state.movements);
  const invoices = useInvoicesStore((state) => state.invoices);
  const purchases = useAccountingStore((state) => state.purchases);
  const isMobile = useIsMobile();
  // A حواله مصرف is kept with the purchases.
  const documentNumber = ({ ref }: StockMovement) => {
    if (ref?.type === 'invoice') {
      return invoices.find((invoice) => invoice.id === ref.id)?.data
        .invoiceNumber;
    }
    if (ref?.type === 'purchase' || ref?.type === 'consumption') {
      return purchases.find((purchase) => purchase.id === ref.id)?.number;
    }
    return undefined;
  };

  const rows: { movement: StockMovement; balance: string }[] = [];
  let balance = 0;
  for (const movement of movements) {
    if (movement.itemId !== itemId || movement.warehouse !== warehouse) {
      continue;
    }
    balance += parseQuantity(movement.delta);
    rows.push({ movement, balance: formatQuantity(balance) });
  }

  if (rows.length === 0) {
    return (
      <p className="rounded-lg bg-slate-50 px-3 py-6 text-center text-sm text-slate-500">
        هنوز گردشی برای این مورد ثبت نشده است.
      </p>
    );
  }

  if (!isMobile) {
    return (
      <div className="rounded-xl bg-slate-50 p-2">
        <FloatingTable
          track
          columns={[
            COLUMNS.number,
            COLUMNS.date,
            COLUMNS.description,
            { ...COLUMNS.change, unit: stockUnit(warehouse) },
            COLUMNS.balance,
          ]}
        >
          {rows.map(({ movement, balance }, index) => (
            <FloatingRow
              key={movement.id}
              number={index + 1}
              numberWidth={COLUMNS.number.width}
            >
              <TableCell
                className={cn(
                  'px-2 text-center text-xs whitespace-nowrap text-slate-700',
                  COLUMNS.date.width
                )}
              >
                {formatDateTime(movement.date)}
              </TableCell>
              <TableCell
                className={cn(
                  'px-3 py-2 text-start whitespace-normal text-slate-800',
                  COLUMNS.description.width
                )}
              >
                <div>{describe(movement, documentNumber(movement))}</div>
                {movement.note && (
                  <div className="mt-0.5 text-xs text-slate-500">
                    {movement.note}
                  </div>
                )}
              </TableCell>
              <TableCell
                className={cn('px-2 text-center', COLUMNS.change.width)}
              >
                <span
                  dir="ltr"
                  className={cn('font-semibold', amountClass(movement.delta))}
                >
                  {signedDelta(movement.delta)}
                </span>
              </TableCell>
              <TableCell
                className={cn(
                  'px-2 text-center font-semibold text-slate-800',
                  balance.startsWith('-') && 'text-red-700',
                  COLUMNS.balance.width
                )}
              >
                {formatNumber(balance)}
              </TableCell>
            </FloatingRow>
          ))}
        </FloatingTable>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <Table className="w-full text-sm">
        <TableHeader>
          <TableRow className="bg-slate-100 hover:bg-slate-100">
            <TableHead className={cn(headClass, 'w-[30%]')}>تاریخ</TableHead>
            <TableHead className={cn(headClass, 'w-[36%]')}>شرح</TableHead>
            <TableHead className={cn(headClass, 'w-[17%]')}>
              تغییر ({stockUnit(warehouse)})
            </TableHead>
            <TableHead className={cn(headClass, 'w-[17%]')}>مانده</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(({ movement, balance }) => (
            <TableRow key={movement.id} className="hover:bg-slate-50">
              <TableCell className={cn(cellClass, 'text-xs whitespace-nowrap')}>
                {formatDateTime(movement.date)}
              </TableCell>
              <TableCell className={cellClass}>
                <div>{describe(movement, documentNumber(movement))}</div>
                {movement.note && (
                  <div className="mt-0.5 text-xs text-slate-500 whitespace-normal">
                    {movement.note}
                  </div>
                )}
              </TableCell>
              <TableCell className={cellClass}>
                <span
                  dir="ltr"
                  className={cn('font-semibold', amountClass(movement.delta))}
                >
                  {signedDelta(movement.delta)}
                </span>
              </TableCell>
              <TableCell
                className={cn(
                  cellClass,
                  'font-semibold',
                  balance.startsWith('-') && 'text-red-700'
                )}
              >
                {formatNumber(balance)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
