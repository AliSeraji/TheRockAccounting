import {
  convertToEnDigits,
  convertToPersianDigits,
  formatRialAmount,
  persianNumberToText,
  toPersianNumberInput,
} from '~/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useInvoiceForm } from '~/store/useInvoiceForm';
import { DEFAULT_CASH_ID } from '~/store/accounting/helpers/treasury';
import AccountSelect from '../accounting/shared/AccountSelect';
import { memo, useCallback } from 'react';

const InvoiceSummary = memo(function InvoiceSummary(): React.ReactNode {
  const discount = useInvoiceForm((state) => state.discount);
  const setDiscount = useInvoiceForm((state) => state.setDiscount);
  const tax = useInvoiceForm((state) => state.tax);
  const setTax = useInvoiceForm((state) => state.setTax);
  const received = useInvoiceForm((state) => state.received);
  const setReceived = useInvoiceForm((state) => state.setReceived);
  const receivedAccountId = useInvoiceForm((state) => state.receivedAccountId);
  const setReceivedAccountId = useInvoiceForm(
    (state) => state.setReceivedAccountId
  );
  const hasReceived = (parseFloat(convertToEnDigits(received)) || 0) > 0;
  const totalPaymentAmount = useInvoiceForm(
    (state) => state.totals.totalPaymentAmount
  );

  // The % sign is drawn beside the input, not kept in its value, so Backspace
  // edits the digits and the field can be cleared (empty counts as 0%).
  const handlePercentageAmount = (
    value: string,
    set: (value: string) => void
  ) => {
    let raw = convertToEnDigits(value.trim())
      .replace(/[%٪]/g, '')
      .replace(/\//g, '.');

    if (raw === '') {
      set('');
      return;
    }

    if (raw === '.') raw = '0.';
    if (!/^\d*\.?\d*$/.test(raw)) return;

    raw = raw.replace(/^0+(?=\d)/, '');
    // Ignore a keystroke that would go past 100% instead of resetting to 0.
    if (parseFloat(raw) > 100) return;
    set(raw);
  };

  const handleRialAmount = (value: string, set: (value: string) => void) => {
    let raw = convertToEnDigits(value.trim())
      .replace(/\//g, '.')
      .replace(/[,٬]/g, '');
    if (raw === '') {
      set('');
      return;
    }
    if (!/^\d*\.?\d*$/.test(raw)) return;
    raw = raw.replace(/^0+(?=\d)/, '');
    set(raw);
  };

  const handleDiscountChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handleRialAmount(e.target.value, setDiscount);
    },
    [setDiscount]
  );

  const handleTaxChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handlePercentageAmount(e.target.value, setTax);
    },
    [setTax]
  );

  const handleReceivedChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handleRialAmount(e.target.value, setReceived);
    },
    [setReceived]
  );

  return (
    <Card className="border-slate-200 bg-white/90 backdrop-blur">
      <CardHeader className="p-5 bg-linear-to-r from-slate-100 to-slate-50 rounded-t-lg border-b border-slate-200">
        <CardTitle className="text-slate-800 text-sm lg:text-lg">
          خلاصه مالی
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4 text-xs lg:text-lg">
        <div className="flex flex-col space-y-2">
          <Label className="text-slate-700 pr-1">تخفیف</Label>
          <Input
            value={formatRialAmount(convertToPersianDigits(discount))}
            onChange={handleDiscountChange}
            placeholder="مبلغ تخفیف"
          />
        </div>
        <div className="flex flex-col space-y-2">
          <Label className="text-slate-700 pr-1">مالیات</Label>
          <div className="relative">
            <Input
              value={toPersianNumberInput(tax)}
              onChange={handleTaxChange}
              inputMode="decimal"
              className="pe-8"
              placeholder="درصد مالیات"
            />
            <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-slate-500">
              ٪
            </span>
          </div>
        </div>
        {/* «دریافتی» is saved as a receipt into this account; '' is the
            main cash box. Side by side until the card narrows on lg. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="flex flex-col space-y-2">
            <Label className="text-slate-700 pr-1">دریافتی</Label>
            <Input
              value={formatRialAmount(convertToPersianDigits(received))}
              onChange={handleReceivedChange}
              placeholder="مبلغ دریافتی"
            />
          </div>
          <div className="flex flex-col space-y-2">
            <Label className="text-slate-700 pr-1">به صندوق یا حساب</Label>
            <AccountSelect
              value={hasReceived ? receivedAccountId || DEFAULT_CASH_ID : ''}
              onChange={setReceivedAccountId}
              disabled={!hasReceived}
              placeholder="—"
              label="صندوق یا حساب دریافتی"
            />
          </div>
        </div>
        <div className="border-t border-slate-200 pt-4 ">
          <div className="flex justify-between items-center text-base lg:text-lg font-bold text-slate-800">
            <span>مبلغ قابل پرداخت:</span>
            <span className="text-brand-800">
              {formatRialAmount(convertToPersianDigits(totalPaymentAmount))}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-2">
            {persianNumberToText(convertToPersianDigits(totalPaymentAmount))}
          </p>
        </div>
      </CardContent>
    </Card>
  );
});

export default InvoiceSummary;
