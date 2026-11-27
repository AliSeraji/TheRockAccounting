import type { ReactNode } from 'react';
import { SegmentedControl } from '~/components/ui/segmented-control';
import type { PurchaseKind } from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { PURCHASE_KIND_SWITCH } from '../common';
import { useLineReset } from './useLineReset';

// The new document's kind. A saved document keeps its kind, so the editor
// shows its badge instead.
export default function PurchaseKindSwitch(): ReactNode {
  const kind = useAccountingStore((state) => state.draft.kind);
  const setDraftKind = useAccountingStore((state) => state.setDraftKind);
  const { confirm, dialog } = useLineReset();

  return (
    <>
      <SegmentedControl
        value={kind}
        onChange={(next) => confirm(() => setDraftKind(next as PurchaseKind))}
        options={PURCHASE_KIND_SWITCH}
        label="نوع سند"
        // Phones share the width between the four kinds.
        fullWidth
        className="sm:w-auto"
      />
      {dialog}
    </>
  );
}
