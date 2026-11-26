import type { ReactNode } from 'react';
import { Construction } from 'lucide-react';
import { Card, CardContent, CardHeader } from '~/components/ui/card';
import type { AccountingTabId } from '~/store/accounting/types';
import { ACCOUNTING_SECTIONS } from '../common';

// A tab that has not been built yet: its title card and a short note. Each
// phase of the accounting plan replaces one of these.
export default function SectionPlaceholder({
  id,
}: {
  id: AccountingTabId;
}): ReactNode {
  const section = ACCOUNTING_SECTIONS.find((s) => s.id === id);
  if (!section) return null;
  const Icon = section.icon;

  return (
    <Card className="gap-0 overflow-hidden border-slate-200 py-0">
      <CardHeader className="flex flex-row items-center gap-3 border-b border-slate-200 bg-linear-to-l from-slate-100 to-slate-50 px-5 py-3.5">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gold-gradient text-white shadow-sm">
          <Icon className="size-4" />
        </div>
        <div className="flex flex-col gap-0.5">
          <h2 className="text-sm font-bold text-slate-800">{section.title}</h2>
          <p className="text-xs text-slate-600">{section.desc}</p>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-3 px-6 py-16 text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-brand-100 text-brand-800">
          <Construction className="size-6" />
        </div>
        <p className="text-sm font-semibold text-slate-700">
          این بخش در حال ساخت است
        </p>
        <p className="max-w-sm text-xs text-slate-600">
          محتوای این تب در مرحله‌های بعدی ساخته می‌شود و همین‌جا نمایش داده
          خواهد شد.
        </p>
      </CardContent>
    </Card>
  );
}
