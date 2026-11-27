import { useEffect, useRef, type ReactNode } from 'react';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import PurchaseEditor from './editor/PurchaseEditor';
import PurchasesList from './PurchasesList';
import PurchaseView from './view/PurchaseView';

// خرید و هزینه: the document list, the editor, or one document opened from
// the list.
export default function PurchasesSection(): ReactNode {
  const view = useAccountingStore((state) => state.views.purchases);
  const purchases = useAccountingStore((state) => state.purchases);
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

  const content =
    view.mode === 'create' ? (
      <PurchaseEditor />
    ) : !opened ? (
      <PurchasesList />
    ) : view.mode === 'edit' ? (
      <PurchaseEditor purchase={opened} />
    ) : (
      <PurchaseView purchase={opened} />
    );

  return (
    <div ref={rootRef} className="flex w-full scroll-mt-40 flex-col gap-3">
      {content}
    </div>
  );
}
