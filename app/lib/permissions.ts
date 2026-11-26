// What only some users may do.
export type Permission =
  // Editing a sales invoice, which has moved stock.
  | 'editSalesInvoice'
  // Correcting a warehouse item's stock by hand («اصلاح»).
  | 'adjustStock'
  // Editing a saved accounting document: a purchase, receipt, transfer, …
  | 'editAccountingDoc'
  // Entering the one-time opening balances.
  | 'enterOpeningBalances';

// Until users and access levels exist, everyone may do everything. Then this
// checks the current user's access level, and the server repeats the check.
export const can = (_permission: Permission): boolean => true;
