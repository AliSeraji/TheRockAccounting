import { useState, type ReactNode } from 'react';
import { ArrowDownLeft, FileText, Lock, Pencil } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import ReceiptOutputDialog from '../receipts/dialogs/receiptOutputDialog';
import { ReceiptType, type ReceiptPreview } from '../receipts/types';
import { NoteList } from '../receipts/NoteList';
import { EMPTY } from '../data-table/constants';
import {
  cn,
  convertToPersianDigits,
  formatRialAmount,
  persianNumberToText,
} from '~/lib/utils';
import { invoiceSettlement } from '~/store/accounting/helpers/allocations';
import { DEFAULT_CASH_ID } from '~/store/accounting/helpers/treasury';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import {
  canEditInvoice,
  isSalesInvoice,
  PROJECT_LABEL,
} from '~/store/invoices/helpers';
import type { SavedInvoice } from '~/store/invoices/types';
import { useInvoicesStore } from '~/store/invoices/useInvoicesStore';
import { invoiceTax } from '~/store/helper';
import type { InvoiceFormData } from '~/store/types';
import { useCustomersStore } from '~/store/customers/useCustomers';
import { useIsMobile } from '~/hooks/use-mobile';
import SavedRowCards from '../invoice/row-cards/SavedRowCards';
import SavedServiceCards from '../invoice/row-cards/SavedServiceCards';
import {
  blockTotalStats,
  serviceTotalStats,
  stoneTotalStats,
} from '../invoice/row-cards/summary';
import InvoiceTableCard from '../floating-table/InvoiceTableCard';
import SettlementList from '../accounting/money/SettlementList';
import { useMoneyDialog } from '../accounting/money/useMoneyDialog';
import SummaryRow from '../record-view/SummaryRow';
import ViewField from '../record-view/ViewField';
import InvoiceViewHeader from './InvoiceViewHeader';
import DetailsTable from './details/DetailsTable';
import {
  blockItemColumns,
  serviceColumns,
  stoneItemColumns,
} from './details/columns';

const rial = (value: number | string): string =>
  `${formatRialAmount(convertToPersianDigits(value))} ریال`;

function DetailCard({
  title,
  className,
  contentClassName = 'p-1 lg:p-4',
  children,
}: {
  title: string;
  className?: string;
  contentClassName?: string;
  children: ReactNode;
}): ReactNode {
  return (
    <Card
      className={cn('border-slate-200 bg-white/90 backdrop-blur', className)}
    >
      <CardHeader className="bg-linear-to-r from-slate-100 to-slate-50 rounded-t-lg border-b border-slate-200">
        <CardTitle className="text-slate-800 text-sm lg:text-lg">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className={contentClassName}>{children}</CardContent>
    </Card>
  );
}

function PaymentSummary({ data }: { data: InvoiceFormData }): ReactNode {
  const accounts = useAccountingStore((state) => state.moneyAccounts);
  const { totals } = data;
  const grossAmount = totals.totalAmount + totals.totalServicesAmount;
  const taxPercent = parseFloat(data.tax || '0') || 0;
  const { taxable, taxAmount } = invoiceTax(
    grossAmount,
    data.discount,
    data.tax
  );
  // The cash box or bank account «دریافتی» went into.
  const receivedInto =
    parseFloat(data.received || '0') > 0
      ? accounts.find(
          (account) =>
            account.id === (data.receivedAccountId || DEFAULT_CASH_ID)
        )
      : undefined;

  return (
    <DetailCard title="خلاصه مالی" contentClassName="p-6 space-y-3">
      <SummaryRow label="جمع اقلام" value={rial(totals.totalAmount)} />
      <SummaryRow label="جمع خدمات" value={rial(totals.totalServicesAmount)} />
      <SummaryRow label="تخفیف" value={rial(data.discount || '0')} />
      {taxPercent > 0 && (
        <SummaryRow label="مبلغ مشمول مالیات" value={rial(taxable)} />
      )}
      <SummaryRow
        label={`مالیات (${convertToPersianDigits(taxPercent)}٪)`}
        value={rial(Math.round(taxAmount))}
      />
      <SummaryRow
        label={
          receivedInto
            ? `دریافتی (${convertToPersianDigits(receivedInto.name)})`
            : 'دریافتی'
        }
        value={rial(data.received || '0')}
      />
      <div className="border-t border-slate-200 pt-4">
        <div className="flex justify-between items-center text-base lg:text-lg font-bold text-slate-800">
          <span>مبلغ قابل پرداخت:</span>
          <span className="text-brand-800">
            {formatRialAmount(
              convertToPersianDigits(totals.totalPaymentAmount)
            )}
          </span>
        </div>
        <p className="text-sm text-slate-500 mt-2">
          {persianNumberToText(
            convertToPersianDigits(totals.totalPaymentAmount)
          )}
        </p>
      </div>
    </DetailCard>
  );
}

export default function InvoiceDetails({
  invoice,
}: {
  invoice: SavedInvoice;
}): ReactNode {
  const openList = useInvoicesStore((state) => state.openList);
  const startEditing = useInvoicesStore((state) => state.startEditing);
  const [preview, setPreview] = useState<ReceiptPreview | null>(null);
  const { data } = invoice;
  const customer = useCustomersStore((state) =>
    state.customers.find((c) => c.id === data.customerId)
  );
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const moneyDialog = useMoneyDialog();
  const isMobile = useIsMobile();

  // A sales invoice is settled by its «دریافتی» and later receipts; a
  // pre-invoice owes nothing.
  const isSale = isSalesInvoice(invoice);
  const settlement = invoiceSettlement(invoice, moneyDocs);
  const target = { type: 'invoice', id: invoice.id } as const;
  const receive = () =>
    moneyDialog.openNew('receipt', {
      personId: data.customerId,
      personName: customer?.businessName ?? data.buyer,
      target,
      amount: settlement.remaining,
    });

  return (
    <div className="w-full space-y-6">
      <InvoiceViewHeader
        invoice={invoice}
        title={`فاکتور ${convertToPersianDigits(data.invoiceNumber)}`}
        onBack={openList}
      >
        <Button
          variant="outline"
          onClick={() => setPreview({ invoice, receipt: ReceiptType.Sales })}
          className="gap-2 border-brand-300 text-brand-900 hover:bg-brand-50 hover:cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          نمایش رسیدها
        </Button>
        {isSale && settlement.remaining > 0 && (
          <Button
            variant="outline"
            onClick={receive}
            className="gap-2 border-brand-300 text-brand-900 hover:bg-brand-50 hover:cursor-pointer"
          >
            <ArrowDownLeft className="w-4 h-4" />
            ثبت دریافت
          </Button>
        )}
        {canEditInvoice(invoice) ? (
          <Button
            onClick={() => startEditing(invoice.id)}
            className="gap-2 bg-linear-to-r from-brand-700 to-brand-900 hover:from-brand-800 hover:to-brand-950 text-white shadow-md hover:cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
            ویرایش
          </Button>
        ) : (
          <span className="flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600">
            <Lock className="w-3.5 h-3.5" />
            اجازه ویرایش این فاکتور را ندارید
          </span>
        )}
      </InvoiceViewHeader>

      <DetailCard title="اطلاعات فاکتور" contentClassName="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ViewField label="عنوان" value={data.invoiceType} />
          <ViewField label="شماره فاکتور" value={data.invoiceNumber} />
          <ViewField label="کد مشتری" value={customer?.code ?? ''} />
          <ViewField label="نام شخص حقیقی / حقوقی" value={data.buyer} />
          <ViewField label="شناسه ملی / کد اقتصادی" value={data.nationalId} />
          <ViewField label="تاریخ" value={data.invoiceDate} />
          <ViewField label={PROJECT_LABEL[invoice.kind]} value={data.project} />
          <ViewField label="تلفن" value={data.phone} />
          <ViewField
            label="آدرس"
            value={data.address}
            className="md:col-span-2 lg:col-span-1"
          />
        </div>
      </DetailCard>

      <InvoiceTableCard title="اقلام فاکتور" count={invoice.data.items.length}>
        {/* Phones get one card per row instead of the wide table. */}
        {isMobile ? (
          <SavedRowCards key={invoice.id} invoice={invoice} />
        ) : invoice.kind === 'stone' ? (
          <DetailsTable
            columns={stoneItemColumns}
            rows={invoice.data.items}
            stats={stoneTotalStats(invoice.data.totals)}
          />
        ) : (
          <DetailsTable
            columns={blockItemColumns}
            rows={invoice.data.items}
            stats={blockTotalStats(invoice.data.totals)}
          />
        )}
      </InvoiceTableCard>

      {data.services.length > 0 && (
        <InvoiceTableCard title="خدمات" count={data.services.length}>
          {isMobile ? (
            <SavedServiceCards
              key={invoice.id}
              services={data.services}
              totalServicesAmount={data.totals.totalServicesAmount}
            />
          ) : (
            <DetailsTable
              columns={serviceColumns}
              rows={data.services}
              title="جمع خدمات"
              stats={serviceTotalStats(data.totals.totalServicesAmount)}
            />
          )}
        </InvoiceTableCard>
      )}

      <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        <DetailCard
          title="توضیحات"
          className="lg:col-span-2"
          contentClassName="p-6 space-y-4 text-sm"
        >
          <div className="space-y-2">
            <p className="text-xs text-slate-500">توضیحات (فقط در فاکتور)</p>
            {data.additionalNote ? (
              <NoteList text={data.additionalNote} className="text-slate-800" />
            ) : (
              <p className="text-slate-400">{EMPTY}</p>
            )}
          </div>
          <div className="space-y-2">
            <p className="text-xs text-slate-500">
              توضیحات (نمایش در رسید تحویل)
            </p>
            {data.secondAdditionalNote ? (
              <NoteList
                text={data.secondAdditionalNote}
                className="text-slate-800"
              />
            ) : (
              <p className="text-slate-400">{EMPTY}</p>
            )}
          </div>
        </DetailCard>
        <div className="flex flex-col gap-4 lg:gap-6">
          <PaymentSummary data={data} />
          {isSale && (
            <DetailCard title="تسویه فاکتور" contentClassName="p-6 space-y-3">
              <SettlementList target={target} onOpen={moneyDialog.openDoc} />
              <SummaryRow
                label="دریافت‌شده"
                value={rial(settlement.received)}
              />
              <SummaryRow
                label="مانده فاکتور"
                value={rial(settlement.remaining)}
                strong
              />
            </DetailCard>
          )}
        </div>
      </div>

      <ReceiptOutputDialog preview={preview} onPreviewChange={setPreview} />
      {moneyDialog.dialog}
    </div>
  );
}
