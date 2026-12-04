import type { ReactNode } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '~/components/ui/button';
import InstrumentCard from './InstrumentCard';
import { FORM_TEXT } from './texts';
import type { MoneyForm } from './useMoneyForm';

// روش‌های دریافت / پرداخت: a card per way the money moved, and «افزودن
// روش» for another, e.g. part cash and part transfer.
export default function InstrumentList({
  form,
}: {
  form: MoneyForm;
}): ReactNode {
  const { direction, instruments } = form.draft;
  const removable = instruments.length > 1;

  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-sm font-bold text-slate-800">
        {FORM_TEXT[direction].instruments}
      </h3>
      {instruments.map((instrument, index) => (
        <InstrumentCard
          key={instrument.id}
          instrument={instrument}
          index={index}
          direction={direction}
          onChange={(change) => form.updateInstrument(instrument.id, change)}
          onRemove={
            removable ? () => form.removeInstrument(instrument.id) : undefined
          }
        />
      ))}
      <Button
        variant="outline"
        onClick={form.addInstrument}
        className="h-11 gap-2 border-dashed border-brand-500 bg-white font-bold text-brand-900 hover:cursor-pointer hover:bg-brand-50 md:h-10 md:self-start"
      >
        <Plus />
        افزودن روش
      </Button>
    </section>
  );
}
