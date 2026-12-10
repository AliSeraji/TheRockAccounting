import { useState, type ReactNode } from 'react';
import { Undo2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '~/components/ui/button';
import { Alert } from '~/components/warehouse/Alert';
import { can } from '~/lib/permissions';
import { cn, convertToPersianDigits } from '~/lib/utils';
import { chequeMoves, liveSteps } from '~/store/accounting/helpers/cheques';
import type { Cheque, ChequeMove } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { STEP_TITLES } from '../shared/documents';
import ChequeMoveForm from './ChequeMoveForm';
import { moveLabel } from './moves';

// How each move's button looks: the move the cheque waits on is filled, a
// bounce is outlined in red, the rest are outlined.
const moveClass = (move: ChequeMove, first: boolean): string => {
  if (move === 'bounce') {
    return 'border-red-300 text-red-700 hover:bg-red-50 hover:text-red-800';
  }
  if (first) {
    return 'border-transparent bg-brand-800 font-bold text-white hover:bg-brand-900 hover:text-white';
  }
  return '';
};

// What can be done to a cheque where it stands, below its timeline. A move
// opens its form in place of the buttons. Its last move can be undone,
// after asking, by whoever may edit accounting documents.
export default function ChequeActions({
  cheque,
}: {
  cheque: Cheque;
}): ReactNode {
  const undoChequeStep = useAccountingStore((state) => state.undoChequeStep);
  const spentBy = useAccountingStore((state) =>
    state.moneyDocs.find((doc) => doc.id === cheque.spentBy)
  );
  const [move, setMove] = useState<ChequeMove | null>(null);
  const [asking, setAsking] = useState(false);
  const [problems, setProblems] = useState<string[]>([]);
  const moves = chequeMoves(cheque);
  const last = liveSteps(cheque).at(-1);
  const lastTitle = last
    ? `${STEP_TITLES[cheque.direction][last.move]} ${convertToPersianDigits(cheque.serial)}`
    : '';

  const undo = () => {
    const result = undoChequeStep(cheque.id);
    if (!result.ok) {
      setProblems(result.problems);
      return;
    }
    toast.success(`${lastTitle} لغو شد.`);
  };

  if (move) {
    return (
      <ChequeMoveForm
        cheque={cheque}
        move={move}
        onClose={() => setMove(null)}
      />
    );
  }

  const canUndo = last !== undefined && can('editAccountingDoc');
  if (spentBy) {
    // Spending isn't a move: it changes only through its payment.
    return (
      <p className="rounded-lg bg-slate-50 px-3 py-2 text-xs leading-6 text-slate-600">
        این چک با {convertToPersianDigits(`پرداخت #${spentBy.number}`)} خرج شده
        است. برای برگرداندن آن، چک را از همان پرداخت بردارید.
      </p>
    );
  }
  if (moves.length === 0 && !canUndo) return null;

  return (
    <section aria-label="کارهای چک" className="flex flex-col gap-2.5">
      {moves.length > 0 && (
        <>
          <h3 className="text-xs font-bold text-slate-500">
            کارهای مجاز در این وضعیت
          </h3>
          <div className="flex flex-wrap gap-2">
            {moves.map((m, index) => (
              <Button
                key={m}
                variant="outline"
                onClick={() => setMove(m)}
                className={cn(
                  'hover:cursor-pointer',
                  moveClass(m, index === 0)
                )}
              >
                {moveLabel(cheque, m)}
              </Button>
            ))}
          </div>
        </>
      )}
      {canUndo && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setAsking(true)}
          className="self-start text-slate-600 hover:cursor-pointer"
        >
          <Undo2 aria-hidden="true" />
          لغو آخرین مرحله
        </Button>
      )}

      <Alert
        open={asking}
        set={setAsking}
        title="لغو آخرین مرحله؟"
        description={`«${lastTitle}» لغو می‌شود و اثر آن بر مانده‌ها برمی‌گردد. این مرحله خط‌خورده در تاریخچه چک می‌ماند.`}
        cancelText="انصراف"
        confirmText="لغو مرحله"
        onConfirm={undo}
      />
      <Alert
        open={problems.length > 0}
        set={() => setProblems([])}
        title="لغو مرحله ممکن نیست"
        description={problems.join('؛ ')}
        variant="error"
      />
    </section>
  );
}
