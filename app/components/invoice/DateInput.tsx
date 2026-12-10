import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Input } from '../ui/input';
import { jalaliDay } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';

const PersianDatePicker = lazy(() => import('./PersianDatePicker.client'));

const FIELD_CLASS = 'cursor-pointer placeholder:text-xs lg:placeholder:text-sm';

// A Jalali date field ('y/m/d', '' until picked) that opens the calendar.
// The calendar only runs in the browser, so the server and the first render
// show the date in a plain read-only input. Inside a dialog, `inDialog`
// opens the calendar in a dialog of its own, as phones always do, since the
// dialog would clip a calendar opened beside the field.
export default function DateInput({
  value,
  onChange,
  placeholder,
  inDialog = false,
}: {
  value: string;
  onChange: (date: string) => void;
  placeholder?: string;
  inDialog?: boolean;
}): ReactNode {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const fallback = (
    <Input
      value={convertToPersianDigits(value)}
      readOnly
      placeholder={placeholder}
      className={FIELD_CLASS}
    />
  );
  if (!isClient) return fallback;

  return (
    <Suspense fallback={fallback}>
      <PersianDatePicker
        value={jalaliDay(value)}
        onChange={(day) =>
          onChange(day ? `${day.year}/${day.month}/${day.day}` : '')
        }
        displayValue={value}
        placeholder={placeholder}
        inDialog={inDialog}
      />
    </Suspense>
  );
}
