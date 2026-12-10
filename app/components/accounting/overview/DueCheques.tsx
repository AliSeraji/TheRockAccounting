import type { ReactNode } from 'react';
import { CalendarCheck, ChevronLeft } from 'lucide-react';
import { Badge } from '~/components/ui/badge';
import { Button } from '~/components/ui/button';
import ListEmpty from '~/components/data-table/ListEmpty';
import { useIsMobile } from '~/hooks/use-mobile';
import { daysUntil } from '~/lib/jalali';
import { convertToPersianDigits } from '~/lib/utils';
import { chequeStatus } from '~/store/accounting/helpers/cheques';
import type { Cheque } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { isAwaiting } from '../cheques/common';
import { chequeParty } from '../cheques/useChequeRows';
import FormCard from '../shared/FormCard';
import DueChequeRow from './DueChequeRow';

// How far ahead the card looks. Overdue cheques still waiting stay on it.
const DUE_WINDOW_DAYS = 14;

// سررسید چک‌ها: the cheques still waiting that fall due within two weeks,
// received and issued, soonest first, overdue ones leading. A row opens the
// cheque on the cheques tab. Phones show three, under «همه».
export default function DueCheques({
  className,
}: {
  className?: string;
}): ReactNode {
  const cheques = useAccountingStore((state) => state.cheques);
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const setView = useAccountingStore((state) => state.setView);
  const setActiveTab = useAccountingStore((state) => state.setActiveTab);
  const isMobile = useIsMobile();

  const due = cheques
    .flatMap((cheque) => {
      const days = daysUntil(cheque.dueDate);
      return isAwaiting(chequeStatus(cheque)) &&
        days !== null &&
        days <= DUE_WINDOW_DAYS
        ? [{ cheque, days }]
        : [];
    })
    .sort((a, b) => a.days - b.days);
  const shown = due.slice(0, isMobile ? 3 : 6);
  const hidden = due.length - shown.length;

  const open = (cheque: Cheque) => {
    setView('cheques', { mode: 'view', id: cheque.id });
    setActiveTab('cheques');
  };
  const allButton = (text: string) => (
    <Button
      variant="link"
      size="sm"
      onClick={() => setActiveTab('cheques')}
      className="h-auto gap-0.5 p-0 text-brand-900 hover:cursor-pointer"
    >
      {text}
      <ChevronLeft className="size-4" />
    </Button>
  );

  return (
    <FormCard
      title={
        isMobile
          ? 'سررسید چک‌ها'
          : `سررسید چک‌ها — ${convertToPersianDigits(DUE_WINDOW_DAYS)} روز آینده`
      }
      aside={
        isMobile ? (
          allButton('همه')
        ) : (
          <Badge className="rounded-full border-0 bg-brand-100 font-bold text-brand-900">
            {convertToPersianDigits(due.length)} چک
          </Badge>
        )
      }
      className={className}
      bodyClassName="flex flex-col gap-2 rounded-b-lg bg-slate-50 px-3 pt-3 pb-4 md:px-4"
    >
      {shown.length === 0 ? (
        <ListEmpty
          icon={CalendarCheck}
          title={`در ${convertToPersianDigits(DUE_WINDOW_DAYS)} روز آینده چکی سررسید نمی‌شود`}
        />
      ) : (
        shown.map(({ cheque, days }) => (
          <DueChequeRow
            key={cheque.id}
            cheque={cheque}
            party={chequeParty(cheque, moneyDocs)}
            days={days}
            compact={isMobile}
            onOpen={() => open(cheque)}
          />
        ))
      )}
      {!isMobile && hidden > 0 && (
        <div className="flex justify-end pt-1">
          {allButton(`${convertToPersianDigits(hidden)} چک دیگر در تب چک‌ها`)}
        </div>
      )}
    </FormCard>
  );
}
