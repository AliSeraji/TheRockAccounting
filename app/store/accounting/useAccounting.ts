import { create } from 'zustand';
import type { AccountingStore } from './types';
import { createLedgerSlice } from './sections/ledger';
import { createTreasurySlice } from './sections/treasury';
import { createCategoriesSlice } from './sections/categories';
import { createNumberingSlice } from './sections/numbering';
import { createNavigationSlice } from './sections/navigation';
import { createPurchasesSlice } from './sections/purchases';
import { createPurchaseDraftSlice } from './sections/purchaseDraft';
import { createMoneySlice } from './sections/money';
import { createChequesSlice } from './sections/cheques';
import { createOpeningSlice } from './sections/opening';

export const useAccountingStore = create<AccountingStore>()((...state) => ({
  ...createLedgerSlice(...state),
  ...createTreasurySlice(...state),
  ...createCategoriesSlice(...state),
  ...createNumberingSlice(...state),
  ...createNavigationSlice(...state),
  ...createPurchasesSlice(...state),
  ...createPurchaseDraftSlice(...state),
  ...createMoneySlice(...state),
  ...createChequesSlice(...state),
  ...createOpeningSlice(...state),
}));
