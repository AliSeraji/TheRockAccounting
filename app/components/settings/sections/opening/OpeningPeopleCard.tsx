import type { ReactNode } from 'react';
import { Plus, UsersRound } from 'lucide-react';
import FormCard from '~/components/accounting/shared/FormCard';
import { formatRials } from '~/components/accounting/shared/format';
import { Button } from '~/components/ui/button';
import { allocatedTo } from '~/store/accounting/helpers/allocations';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import PersonLine, { type Settled } from './PersonLine';
import type { OpeningForm } from './useOpeningForm';

// The dashed «add a line» button the opening's lists share.
export function AddLineButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: ReactNode;
}): ReactNode {
  return (
    <Button
      variant="outline"
      onClick={onClick}
      className="h-11 gap-2 border-dashed border-brand-500 bg-white font-bold text-brand-900 hover:cursor-pointer hover:bg-brand-50 md:h-10 md:self-start"
    >
      <Plus />
      {children}
    </Button>
  );
}

// مانده اشخاص: what each person owed the company (بدهکار) or the company
// owed them (بستانکار) on the opening day, from paper invoices, unpaid bills
// or advances. Receipts and payments can settle these later.
export default function OpeningPeopleCard({
  form,
}: {
  form: OpeningForm;
}): ReactNode {
  const moneyDocs = useAccountingStore((state) => state.moneyDocs);
  const { people } = form.draft;
  // What receipts (of a debt to us) or payments (of one we owed) settled of
  // a person's saved opening balance, whichever side the line now shows.
  const settledOf = (personId: string): Settled | null => {
    if (!personId) return null;
    for (const direction of ['receipt', 'payment'] as const) {
      const amount = allocatedTo(
        moneyDocs.filter((doc) => doc.direction === direction),
        { type: 'opening', id: personId }
      );
      if (amount > 0) return { amount, direction };
    }
    return null;
  };

  return (
    <FormCard
      title="مانده اشخاص"
      icon={UsersRound}
      aside={
        <span className="text-[13px] text-slate-600">
          طلب:{' '}
          <b className="text-money-in">{formatRials(form.totals.receivable)}</b>
          {' · '}
          بدهی:{' '}
          <b className="text-money-out">
            {formatRials(form.totals.payable)}
          </b>{' '}
          ریال
        </span>
      }
    >
      <div className="flex flex-col gap-2.5">
        <p className="text-[13px] text-slate-600">
          بدهکار: شخص به ما بدهکار است · بستانکار: ما به شخص بدهکاریم. شخص باید
          از پیش در فهرست اشخاص باشد.
        </p>
        {people.length > 0 && (
          <ul className="flex flex-col gap-2">
            {people.map((line, index) => (
              <PersonLine
                key={line.id}
                line={line}
                index={index}
                settled={settledOf(line.personId)}
                onChange={(change) => form.updatePerson(line.id, change)}
                onRemove={() => form.removePerson(line.id)}
              />
            ))}
          </ul>
        )}
        <AddLineButton onClick={form.addPerson}>افزودن شخص</AddLineButton>
      </div>
    </FormCard>
  );
}
