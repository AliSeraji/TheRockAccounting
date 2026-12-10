import type { ReactNode } from 'react';
import { BookOpenCheck } from 'lucide-react';
import FormCard from '~/components/accounting/shared/FormCard';
import FormField from '~/components/accounting/shared/FormField';
import DateInput from '~/components/invoice/DateInput';
import { Badge } from '~/components/ui/badge';
import { todayJalali } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';
import type { OpeningForm } from './useOpeningForm';

// Where the opening stands, what it is for, and its date. The card sits
// above the others (`z-9`) so the date's calendar opens over them.
export default function OpeningHeader({
  form,
}: {
  form: OpeningForm;
}): ReactNode {
  const { saved, touched } = form;
  const status = saved
    ? `ثبت‌شده · آخرین اصلاح ${todayJalali(new Date(saved.updatedAt))}`
    : 'هنوز ثبت نشده';

  return (
    <FormCard
      title="افتتاحیه"
      icon={BookOpenCheck}
      className="relative z-9"
      aside={
        <div className="flex flex-wrap gap-1.5">
          {touched && (
            <Badge className="rounded-full border-0 bg-amber-100 text-amber-800">
              تغییرات ذخیره‌نشده
            </Badge>
          )}
          <Badge
            className={
              saved
                ? 'rounded-full border-0 bg-brand-100 text-brand-900'
                : 'rounded-full border-0 bg-slate-100 text-slate-700'
            }
          >
            {convertToPersianDigits(status)}
          </Badge>
        </div>
      }
    >
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_16rem] md:items-end">
        <div className="flex flex-col gap-1.5 text-[13px] leading-6 text-slate-600">
          <p>
            رقم‌هایی که روز شروع کار با برنامه داشتید: موجودی صندوق و حساب‌های
            بانکی، طلب و بدهی اشخاص، موجودی انبار و چک‌های در جریان. همه با
            تاریخ افتتاحیه ثبت می‌شوند و فاکتورها، خریدها و دریافت و پرداخت‌ها
            روی همین مانده‌ها حساب می‌شوند.
          </p>
          <p>
            افتتاحیه یک سند است و هر زمان قابل اصلاح است؛ اصلاح، رقم‌های قبلی را
            برمی‌گرداند و رقم‌های تازه را ثبت می‌کند.
          </p>
          {!form.allowed && (
            <p className="font-medium text-amber-800">
              فقط کاربر با بالاترین سطح دسترسی می‌تواند افتتاحیه را ثبت یا اصلاح
              کند.
            </p>
          )}
        </div>
        <FormField label="تاریخ افتتاحیه">
          <DateInput
            value={form.draft.date}
            onChange={form.setDate}
            placeholder="انتخاب تاریخ"
          />
        </FormField>
      </div>
    </FormCard>
  );
}
