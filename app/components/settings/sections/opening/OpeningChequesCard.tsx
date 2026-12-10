import type { ReactNode } from 'react';
import { Banknote } from 'lucide-react';
import FormCard from '~/components/accounting/shared/FormCard';
import { formatRials } from '~/components/accounting/shared/format';
import { hasHistory, hasMoved } from '~/store/accounting/helpers/cheques';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import ChequeLine from './ChequeLine';
import { AddLineButton } from './OpeningPeopleCard';
import type { OpeningForm } from './useOpeningForm';

// چک‌ها: customers' cheques in our hands on the opening day, and ours not
// yet cleared. Saving makes each a cheque record on the cheques tab, where
// it is deposited, cleared or bounced like any other.
export default function OpeningChequesCard({
  form,
}: {
  form: OpeningForm;
}): ReactNode {
  const cheques = useAccountingStore((state) => state.cheques);
  const recordOf = (chequeId?: string) =>
    chequeId ? cheques.find((cheque) => cheque.id === chequeId) : undefined;

  return (
    <FormCard
      title="چک‌های در جریان"
      icon={Banknote}
      aside={
        <span className="text-[13px] text-slate-600">
          نزد ما:{' '}
          <b className="text-money-in">{formatRials(form.totals.chequesIn)}</b>
          {' · '}
          صادره:{' '}
          <b className="text-money-out">
            {formatRials(form.totals.chequesOut)}
          </b>{' '}
          ریال
        </span>
      }
    >
      <div className="flex flex-col gap-2.5">
        {form.draft.cheques.length > 0 && (
          <ul className="flex flex-col gap-2">
            {form.draft.cheques.map((line, index) => {
              const record = recordOf(line.chequeId);
              return (
                <ChequeLine
                  key={line.id}
                  line={line}
                  index={index}
                  cheque={record && hasMoved(record) ? record : undefined}
                  onChange={(change) => form.updateCheque(line.id, change)}
                  onRemove={
                    record && hasHistory(record)
                      ? undefined
                      : () => form.removeCheque(line.id)
                  }
                />
              );
            })}
          </ul>
        )}
        <AddLineButton onClick={() => form.addCheque('received')}>
          افزودن چک
        </AddLineButton>
      </div>
    </FormCard>
  );
}
