import type { ReactNode } from 'react';
import { Input } from '~/components/ui/input';
import { convertToPersianDigits } from '~/lib/utils';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import FormField from '../../shared/FormField';
import CategorySelect from './CategorySelect';

// A حواله مصرف's own header fields, in place of the supplier and their
// bill: the expense category its goods are booked to, and what they were
// used for.
export default function ConsumptionFields(): ReactNode {
  const categoryId = useAccountingStore((state) =>
    state.draft.kind === 'consumption' ? state.draft.categoryId : ''
  );
  const notes = useAccountingStore((state) => state.draft.notes);
  const setDraftFields = useAccountingStore((state) => state.setDraftFields);

  return (
    <>
      <FormField label="دسته هزینه">
        <CategorySelect
          value={categoryId}
          onChange={(next) => setDraftFields({ categoryId: next })}
        />
      </FormField>
      <FormField label="شرح" optional>
        <Input
          value={convertToPersianDigits(notes)}
          onChange={(e) => setDraftFields({ notes: e.target.value })}
          placeholder="مثلاً مصرف کارگاه"
        />
      </FormField>
    </>
  );
}
