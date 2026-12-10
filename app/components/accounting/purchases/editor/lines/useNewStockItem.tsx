import { useState, type ReactNode } from 'react';
import MiscItemDialog from '~/components/warehouse/MiscItemDialog';
import RawItemDialog from '~/components/warehouse/RawItemDialog';
import StoneItemDialog from '~/components/warehouse/StoneItemDialog';
import { convertToEnDigits } from '~/lib/utils';
import type {
  PurchaseLine,
  PurchaseWarehouseId,
} from '~/store/accounting/types';
import { useAccountingStore } from '~/store/accounting/useAccounting';
import { useWarehouseStore } from '~/store/warehouse/useWarehouse';
import { linkChange, stockOptions, type StockLine } from './stockLink';

// «کالای جدید» on a row: opens the destination warehouse's own item form,
// started from what the row already has. The saved item starts at zero, as
// every item does, and the row is linked to it; saving the purchase brings
// its stock in. Render the returned `dialog` once.
export function useNewStockItem(warehouse: PurchaseWarehouseId): {
  open: (line: StockLine) => void;
  dialog: ReactNode;
} {
  const editorMode = useWarehouseStore((state) => state.editor.mode);
  const openNewItem = useWarehouseStore((state) => state.openNewItem);
  const update = useAccountingStore((state) => state.updateDraftLine);
  const [line, setLine] = useState<StockLine | null>(null);

  const open = (row: StockLine) => {
    setLine(row);
    openNewItem();
  };

  // The new item is in the warehouse by now.
  const created = (id: string) => {
    if (!line) return;
    const option = stockOptions(useWarehouseStore.getState(), warehouse).find(
      (item) => item.id === id
    );
    const lines: PurchaseLine[] = useAccountingStore.getState().draft.lines;
    const current = lines.find((other) => other.id === line.id);
    // Stone and goods rows have a quantity; block and expense rows don't.
    if (option && current && 'quantity' in current) {
      update(line.id, linkChange(current, option));
    }
  };

  let dialog: ReactNode = null;
  if (line && editorMode === 'create') {
    const code = convertToEnDigits(line.code);
    if ('unit' in line) {
      const prefill = { code, description: line.name, unit: line.unit };
      if (warehouse === 'misc') {
        dialog = <MiscItemDialog prefill={prefill} onCreated={created} />;
      } else if (warehouse === 'raw') {
        dialog = <RawItemDialog prefill={prefill} onCreated={created} />;
      }
    } else if (warehouse === 'main' || warehouse === 'secondary') {
      const { name, thickness, width, length } = line;
      dialog = (
        <StoneItemDialog
          warehouse={warehouse}
          prefill={{ code, name, thickness, width, length }}
          onCreated={created}
        />
      );
    }
  }

  return { open, dialog };
}
