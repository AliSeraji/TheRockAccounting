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

// A form in a dialog, as the accounting tabs open them: a cream title bar
// with the form's icon, the fields, and «انصراف» and the save button at the
// bottom. The fields scroll when the screen is short.
export default function FormDialog({
  open,
  onClose,
  icon: Icon,
  title,
  description,
  submitLabel,
  onSubmit,
  children,
}: {
  open: boolean;
  onClose: () => void;
  icon: LucideIcon;
  title: string;
  description?: string;
  submitLabel: string;
  onSubmit: () => void;
  children: ReactNode;
}): ReactNode {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogContent
        dir="rtl"
        className="flex max-h-[90vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-xl"
      >
        <DialogHeader className="flex-row items-center gap-2.5 border-b border-slate-200 bg-linear-to-l from-slate-100 to-slate-50 px-5 py-4 pr-12">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-brand-100 text-brand-900">
            <Icon className="size-4.5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-0.5 text-start">
            <DialogTitle className="text-base font-extrabold text-slate-900">
              {title}
            </DialogTitle>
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

        <DialogFooter className="m-0 flex-row justify-end gap-2.5 border-slate-200 bg-white px-5 py-3.5">
          <Button
            variant="outline"
            onClick={onClose}
            className="hover:cursor-pointer"
          >
            انصراف
          </Button>
          <Button
            onClick={onSubmit}
            className="gap-2 bg-brand-800 font-bold text-white hover:cursor-pointer hover:bg-brand-900"
          >
            <Save />
            {submitLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
