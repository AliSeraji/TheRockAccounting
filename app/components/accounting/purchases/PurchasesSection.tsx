import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowRight, Pencil } from 'lucide-react';
import { Button } from '~/components/ui/button';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import SectionPlaceholder from '../shared/SectionPlaceholder';
import PurchaseEditor from './editor/PurchaseEditor';
import PurchasesList from './PurchasesList';

// خرید و هزینه: the document list, the editor, or one document opened from
// the list.
export default function PurchasesSection(): ReactNode {
  const view = useAccountingStore((state) => state.views.purchases);
  const purchases = useAccountingStore((state) => state.purchases);
  const setView = useAccountingStore((state) => state.setView);
  const loadDraft = useAccountingStore((state) => state.loadDraft);
  const rootRef = useRef<HTMLDivElement>(null);

  // Opening a document from far down the list should start at its top, as
  // on the invoice list.
  useEffect(() => {
    rootRef.current?.scrollIntoView({ block: 'start' });
  }, [view]);

  const opened =
    view.mode === 'view' || view.mode === 'edit'
      ? purchases.find((purchase) => purchase.id === view.id)
      : undefined;

  const content = (() => {
    if (view.mode === 'create') return <PurchaseEditor />;
    if (!opened) return <PurchasesList />;
    if (view.mode === 'edit') return <PurchaseEditor purchase={opened} />;
    // The read-only view (4e) replaces this.
    return (
      <>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => setView('purchases', { mode: 'list' })}
            className="gap-2 hover:cursor-pointer"
          >
            <ArrowRight className="size-4" />
            فهرست اسناد
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              loadDraft(opened);
              setView('purchases', { mode: 'edit', id: opened.id });
            }}
            className="gap-2 hover:cursor-pointer"
          >
            <Pencil className="size-4" />
            ویرایش
          </Button>
        </div>
        <SectionPlaceholder id="purchases" />
      </>
    );
  })();

  return (
    <div ref={rootRef} className="flex w-full scroll-mt-40 flex-col gap-3">
      {content}
    </div>
  );
}
