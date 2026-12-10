import type { ReactNode } from 'react';
import { Banknote, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '~/components/ui/dialog';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from '~/components/ui/sheet';
import { useIsMobile } from '~/hooks/use-mobile';
import { convertToPersianDigits } from '~/lib/utils';
import { chequeStatus } from '~/store/accounting/helpers/cheques';
import { parseAmount } from '~/store/accounting/helpers/ledger';
import type { Cheque } from '~/store/accounting/types';
import { formatRials } from '../shared/format';
import ChequeActions from './ChequeActions';
import ChequeFacts from './ChequeFacts';
import ChequeTimeline from './ChequeTimeline';
import { ChequeStatusBadge } from './common';

// One cheque: its amount and status, what is written on it, its timeline
// and what can be done to it now. A dialog on desktop and a bottom sheet on
// phones, as the cheques artboards show.
export default function ChequeDialog({
  cheque,
  open,
  onClose,
}: {
  cheque: Cheque;
  open: boolean;
  onClose: () => void;
}): ReactNode {
  const isMobile = useIsMobile();
  const title = `چک ${formatRials(parseAmount(cheque.amount))} ریال`;
  const description = convertToPersianDigits(
    `${cheque.direction === 'received' ? 'چک دریافتی از' : 'چک صادره در وجه'} ${cheque.personName}`
  );
  const badge = (
    <ChequeStatusBadge
      status={chequeStatus(cheque)}
      direction={cheque.direction}
    />
  );
  const body = (
    <>
      <ChequeFacts cheque={cheque} />
      <ChequeTimeline cheque={cheque} />
      <ChequeActions key={cheque.id} cheque={cheque} />
    </>
  );
  const onOpenChange = (next: boolean) => {
    if (!next) onClose();
  };

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent
          side="bottom"
          dir="rtl"
          showCloseButton={false}
          className="max-h-[85vh] gap-4 rounded-t-2xl border-slate-200 bg-white px-4 pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-slate-800 motion-reduce:animate-none"
        >
          <span
            aria-hidden="true"
            className="mx-auto h-1 w-10 shrink-0 rounded-full bg-slate-300"
          />
          <div className="flex items-center gap-2">
            <SheetTitle className="text-base font-extrabold text-slate-900">
              {title}
            </SheetTitle>
            {badge}
            <SheetClose asChild>
              <button
                type="button"
                aria-label="بستن"
                className="ms-auto grid size-8 place-items-center rounded-lg text-slate-500 hover:cursor-pointer hover:bg-slate-100"
              >
                <X className="size-4.5" />
              </button>
            </SheetClose>
            <SheetDescription className="sr-only">
              {description}
            </SheetDescription>
          </div>
          <div className="flex min-h-0 flex-col gap-4 overflow-y-auto">
            {body}
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir="rtl"
        className="flex max-h-[90vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-lg"
      >
        <DialogHeader className="flex-row items-center gap-2.5 border-b border-slate-200 bg-linear-to-l from-slate-100 to-slate-50 px-5 py-4 pr-12">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-brand-100 text-brand-900">
            <Banknote className="size-4.5" aria-hidden="true" />
          </span>
          <DialogTitle className="text-base font-extrabold text-slate-900">
            {title}
          </DialogTitle>
          {badge}
          <DialogDescription className="sr-only">
            {description}
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-5 overflow-y-auto p-5">{body}</div>
      </DialogContent>
    </Dialog>
  );
}
