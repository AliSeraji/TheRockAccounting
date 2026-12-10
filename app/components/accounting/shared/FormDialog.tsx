import type { ReactNode } from 'react';
import { Save, type LucideIcon } from 'lucide-react';
import { Button } from '~/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '~/components/ui/dialog';
import { cn } from '~/lib/utils';

// Below md the dialog fills the screen; from md up it is a centred box as
// wide as `className` allows.
const FULL_SCREEN =
  'top-0 left-0 h-dvh max-h-none w-full max-w-none translate-x-0 translate-y-0 rounded-none ring-0 sm:max-w-none md:top-1/2 md:left-1/2 md:h-auto md:max-h-[90vh] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-xl md:ring-1';

// A form in a dialog, as the accounting tabs open them: a cream title bar
// with the form's icon and an optional `badge` (e.g. the document's number),
// the fields, an optional `summary` that stays in view under them, and
// «انصراف» and the save button at the bottom. The fields scroll when the
// screen is short. `fullScreenOnPhone` is for the longer forms.
export default function FormDialog({
  open,
  onClose,
  icon: Icon,
  title,
  badge,
  description,
  submitLabel,
  onSubmit,
  summary,
  fullScreenOnPhone = false,
  focusFields = true,
  className,
  children,
}: {
  open: boolean;
  onClose: () => void;
  icon: LucideIcon;
  title: string;
  badge?: ReactNode;
  description?: string;
  submitLabel: string;
  onSubmit: () => void;
  summary?: ReactNode;
  fullScreenOnPhone?: boolean;
  // Whether opening puts the cursor in the first field. Off for a form that
  // opens filled in, so a suggestion list doesn't open over it.
  focusFields?: boolean;
  // The dialog's width from sm (or md, when full screen on phones) up.
  className?: string;
  children: ReactNode;
}): ReactNode {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        dir="rtl"
        onOpenAutoFocus={(event) => {
          if (focusFields) return;
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus();
        }}
        className={cn(
          'flex max-h-[90vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-xl',
          fullScreenOnPhone && FULL_SCREEN,
          className
        )}
      >
        <DialogHeader className="flex-row items-center gap-2.5 border-b border-slate-200 bg-linear-to-l from-slate-100 to-slate-50 px-5 py-4 pr-12">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-brand-100 text-brand-900">
            <Icon className="size-4.5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-0.5 text-start">
            <div className="flex items-center gap-2">
              <DialogTitle className="text-base font-extrabold text-slate-900">
                {title}
              </DialogTitle>
              {badge}
            </div>
            <DialogDescription
              className={cn(
                'text-xs text-slate-600',
                !description && 'sr-only'
              )}
            >
              {description ?? title}
            </DialogDescription>
          </div>
        </DialogHeader>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5">
          {children}
        </div>

        {summary && (
          <div className="border-t border-slate-200 bg-white px-5 pt-3 shadow-[0_-8px_20px_-12px_rgb(64_55_45/0.3)] md:shadow-none">
            {summary}
          </div>
        )}
        <DialogFooter
          className={cn(
            'm-0 flex-row justify-end gap-2.5 border-slate-200 bg-white px-5 py-3.5',
            summary && 'border-t-0'
          )}
        >
          <Button
            variant="outline"
            onClick={onClose}
            className={cn(
              'hover:cursor-pointer',
              fullScreenOnPhone && 'h-11 flex-1 md:h-9 md:flex-none'
            )}
          >
            انصراف
          </Button>
          <Button
            onClick={onSubmit}
            className={cn(
              'gap-2 bg-brand-800 font-bold text-white hover:cursor-pointer hover:bg-brand-900',
              fullScreenOnPhone && 'h-11 flex-2 md:h-9 md:flex-none'
            )}
          >
            <Save />
            {submitLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
