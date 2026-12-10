# Accounting page (حسابداری) — plan

> **Status (2026-11-26):** Phases 0–3 are done. Phases 0–2 are pushed to `origin/receipts` (Phase 2 is `3460a25`); Phase 3 is not committed yet.
> - Phase 0: the user approved the mockups (see "Phase 0 outcome" below).
> - Phase 1: the shared `components/page-tabs/` shell. Receipt issue and warehouse moved onto it, and their old `Tablist/` folders were deleted. `/accounting` has its route, constant, home card and five placeholder sections.
> - Phase 2: `lib/ledger.ts` (`restate`), the new permissions, and in `store/accounting/`:
>   - a `types/` folder (ledger, treasury, navigation, index);
>   - slices: ledger, treasury (accounts and numbered transfers), categories, numbering, navigation (views, filters, pages, statement account);
>   - `helpers/` (ledger, balances, treasury).
>
>   A vite-node script against the real store passed 52 checks. See "Phase 2 notes" under Architecture.
> - Phase 3: the warehouse rule. `setDocumentStock` replaced `setInvoiceStock`, new items start at zero, «اصلاح» is behind `can('adjustStock')`, and the stock card names documents. A second 52-check script (warehouse and invoice stores) passed. See "Phase 3 notes" under Architecture.
>
> - Phase 4 in progress. **4a (store) is done**: the purchase types, `savePurchase`, the helpers (`purchaseLines`, `purchases`, `purchasePosting`, `suppliers`), the purchase number on the stock card, and the customer delete guard. A supplier needs no ID (`needsId` in `customers/validate.ts`). `stockOf` moved to `warehouse/helpers.ts`. A 92-check script passed.
> - **4b (list) is done:**
>   - `purchases/PurchasesSection`: the list, or a placeholder with «فهرست اسناد» until 4c and 4e replace it.
>   - `PurchasesList`, `columns` and `common` (kind labels, filter options, `PurchaseKindBadge`).
>   - `ListFilters.type` is the tab's own segmented filter.
>   - Moved to `data-table/`: `DateFilter.tsx` and `DateRangePicker.client.tsx`. New there: `useDateFilter` and `inDateRange`, which the invoices list now uses too, and `ListEmpty`, which the invoices, customers and warehouse lists now use.
> - **4c (editor shell) is done.** See "4c notes" under "Phase 4 steps". A 58-check script passed.
> - **4d (line tables) is done.** See "4d notes". A 39-check script passed. Phase 2 through 4d are pushed as `4d4c4b5` on `origin/accounting`.
> - **4e (phones and the read-only view) is done.** See "4e notes". A 29-check script passed, and `yarn build` passes. **Phase 4 is complete** (committed by the user as `04f57a5`).
> - **Phase 5 (صندوق و بانک) is done**, committed as `df051ca`: account cards, the statement, the new-account and transfer dialogs. See "Phase 5 notes". A 51-check script passed, the Phase 2–4 scripts still pass, and `yarn build` passes. Not clicked through in a browser yet.
>
> - Phase 5 was committed and pushed by the user as `df051ca`.
> - **Phase 6 (receipts and payments) is done.** **6a (store) is done**: see "Phase 6 steps" and "6a notes". A 67-check script passed; the Phase 2–5 scripts still pass (Phase 5's now expect the linked payment's line in the cash statement); `yarn build` passes.
> - **6b (the tab's list) is done**: see "6b notes". A 41-check script passed, every earlier script still passes, and a headless Chrome check at desktop and phone width passed.
> - **6c (the receipt and payment dialogs) is done**: see "6c notes". A 26-check headless Chrome run (receipt and payment, desktop and phone) passed, every earlier script still passes, and `yarn build` passes.
> - **6d (the other tabs) is done**: see "6d notes". A 44-check script and a 25-check headless Chrome run passed, every earlier script still passes (4b and 4e updated), and `yarn build` passes. **Phase 6 is complete**, committed as `46c03f2`.
>
> - **Phase 7 (cheques) started 2026-12-04:** see "Phase 7 steps" and "Phase 7 decisions".
> - **7a (the cheque store) is done:** see "7a notes". An 80-check script passed, every earlier script still passes (6b's updated for the new `onAccountTotal` argument), and typecheck passes.
> - **7b (cheques in the receipt and payment forms) is done:** see "7b notes". A 27-check headless Chrome run (receipt, payment, a locked line, a refused cheque, phone) passed, the 7a and 6b scripts still pass, and typecheck passes.
> - **7c (the چک‌ها tab, list and details) is done:** see "7c notes". A 33-check headless Chrome run (desktop and phone) passed, the 7a script still passes, and typecheck passes.
> - **7d (the moves, undo, statement links and the due-date filter) is done (2026-12-10):** see "7d notes". A 39-check headless Chrome run (desktop and phone) passed, the 7a, 7b and 7c runs still pass, and typecheck passes. **Phase 7 is complete**, not committed yet.
>
> - **The VAT rule is fixed (2026-12-10):** the discount comes before VAT (see item 13 of "What the brief was missing").
>
> - **Phase 8 (the overview) is done (2026-12-10):** see "Phase 8 notes". A 47-check headless Chrome run (desktop and phone) passed; the 6d, 7b, 7c and 7d runs and every store script still pass (7c now waits for the cheques list, and phase 2 expects the new counts); typecheck and `yarn build` pass. Phases 7 and 8 (with the VAT fix) were committed by the user as `0da2347`.
>
> - **Phase 9 (opening balances and حواله مصرف) started 2026-12-10:** see "Phase 9 decisions" and "Phase 9 steps" (9a opening store, 9b opening form, 9c consumption store, 9d consumption screens).
>
> - **9a (the opening store) is done (2026-12-10):** see "9a notes". The new store script (opening, correction, settling old debts, opening cheques) and every earlier one pass; typecheck passes. Not committed yet.
>
> - **9b (the opening form) is done (2026-12-10):** see "9b notes". A 37-check headless Chrome run (`browser/opening-9b.mjs`, desktop and phone) passed; every store script still passes; typecheck passes. Not committed yet.
>
> - **9c (the consumption store) is done (2026-12-10):** see "9c notes". The new store script (67 checks) and every earlier one pass, the 6d and Phase 8 browser runs still pass, and typecheck passes. Not committed yet.
>
> - **9d (the consumption screens) is done (2026-12-10), so Phase 9 and the plan's phases are complete:** see "9d notes". A 44-check headless Chrome run (`browser/consumption-9d.mjs`, desktop and phone) passed; the 6d, Phase 8 and 9b runs and every store script still pass; typecheck and Prettier pass. 9a–9d are not committed yet.
>
> **Next step:** go through [accounting-review-later](../memory/accounting-review-later.md) with the user, and the accountants' questions ([accountant-questions](../memory/accountant-questions.md)) once they answer.
> Each phase is a separate step the user reviews and approves; the user approves every code diff ([review-diffs-before-writing](../memory/review-diffs-before-writing.md)).
> Update this status line as phases land.

## Context

Rock Fact has invoices, customers and a five-warehouse stock log, but nothing for money. The home card «حساب داری» points to `/cargo`, which has no route. The user wants one page that handles the company's accounting:
- purchase documents that bring goods into the warehouses (stock may change **only** through a written document),
- company-use purchases (expenses),
- customer payments,
- cheques.

The page gets its own Zustand stores that talk to the warehouse, invoice and customer stores. Files stay small and component-based, built from shadcn, `motion`, `DataTable` and `floating-table`.

Earlier decisions this builds on:
- Income is counted as cash received.
- Payments are recorded later against saved invoices, can be partial, and never block anything.
- Every invoice buyer becomes a customer.
- Documents are never deleted; an edit reverses and re-applies.
- The frontend data model becomes the backend schema.

## What the brief was missing

These are now part of the plan:
1. **Cash boxes and bank accounts** (صندوق و بانک): every rial in or out needs an account. These are records of the company's *existing* cash box and real bank accounts, typed in once so a receipt can say "paid into Mellat …123". Nothing is opened at a bank.
2. **The supplier side**: what we owe (payables) and the payments we make, not only customer receipts.
3. **One balanced ledger** behind every document, so every balance is a sum and none is typed in.
4. **The cheque lifecycle** (in hand → deposited → cleared, bounced or endorsed; issued → cleared or bounced), with due-date alerts and the Sayad ID (شناسه صیادی).
5. **Opening balances** (افتتاحیه): the starting figures on the day the business begins using the app. The business already has stock, cash in the box, money in its banks, customers who owe from paper invoices, cheques in hand and debts to suppliers. These are entered once, in one form, by the highest access level only. Without them every balance starts at 0: a customer paying an old debt looks like an overpayment, and the first sale drives stock negative. This replaces today's "type the stock when creating an item".
6. **Stock leaving without a sale**: internal use and breakage need a document (حواله مصرف).
7. **Gating stock corrections**: today any user can press «اصلاح».
8. **Payments ↔ invoices**: the «دریافتی» field would double-count against real receipts.
9. **Purchase details**:
   - unit cost per line,
   - freight (کرایه حمل),
   - the supplier's own invoice number,
   - VAT.
10. **Numbering per document type.**
11. **Wages and owner withdrawals.** Wages are an expense paid to a `کارمند`. Owner withdrawals are later work: they are equity, not an expense.
12. **Attachments** (a photo of the paper bill): later, once the backend has file storage.
13. **Check with the accountant:** `computePaymentTotals` (`app/store/helper.ts`) applies VAT *before* the discount. **Answered and fixed 2026-12-10:** the discount comes first, and VAT is on what is left (`invoiceTax` in `app/store/helper.ts`, used by the totals, the saved invoice's summary, which now lists «مبلغ مشمول مالیات», and the printed receipt).
14. **Duplicated code:** the tab shell is copied in three routes. Extract it before adding a fourth copy.

## Decisions (the user's answers, 2026-11-13)

| Topic | Decision |
|---|---|
| Money model | One balanced, append-only money ledger (double-entry underneath; staff never see debit/credit) |
| Stock entry | Docs only. New warehouse items start at 0 (no stock field on create). «اصلاح» only for `can('adjustStock')`, still with a reason |
| Cheques | A received cheque lowers the customer's debt at once; the bank and income grow on clearing; a bounce restores the debt |
| «دریافتی» on invoices | Becomes a linked receipt: the cash box or bank is picked next to the field, and an invoice edit updates it |
| Tabs | 5 tabs: خلاصه · خرید و هزینه · دریافت و پرداخت · چک‌ها · صندوق و بانک |
| Purchase doc | One type per doc: stone / block / goods (misc, raw) / expense; tables reuse the invoice column sets |
| Suppliers | People in the customer list (role تامین‌کننده). A purchase auto-creates them with the ID optional. A cash expense paid in full needs no supplier |
| Charts | shadcn `chart` (adds recharts) |
| Opening balances | Kept: a one-time form for the highest access level (Phase 9) |

## Architecture

### The ledger (`app/store/accounting/sections/ledger.ts`)

```ts
type LedgerAccount =
  | { kind: 'cash' | 'bank'; id: string }   // MoneyAccount
  | { kind: 'person'; id: string }          // Customer id (customer/supplier/employee)
  | { kind: 'expense'; id: string }         // ExpenseCategory
  | { kind: 'inventory'; id: WarehouseId }  // goods bought, at cost
  | { kind: 'chequesReceived' } | { kind: 'chequesIssued' }
  | { kind: 'sales' } | { kind: 'opening' };

type DocRef = { type: 'invoice' | 'purchase' | 'receipt' | 'payment'
                     | 'chequeStep' | 'transfer' | 'opening' | 'consumption'; id: string };

type LedgerEntry = { id; account: LedgerAccount; delta: string /* + debit, − credit */;
                     ref: DocRef; note: string; date: string /* ISO */ };
```

- **One action, `postDocument(ref, lines)`.** It refuses lines that don't sum to 0. It reads what `ref` already holds per account. If that differs from the new lines, it appends a reversal of the held amounts and then the new lines. It never edits or deletes an entry, the same pattern as `setInvoiceStock`.
- **A generic `restate(held, wanted)` helper** in `app/lib/ledger.ts` does that diff. The warehouse uses it too (Phase 3), so the logic exists once.
- **Balances are selectors** in `helpers/balances.ts`:
  - `balanceOf(entries, account)`;
  - a person's balance: + means they owe us, − means we owe them;
  - cash on hand, cheques in hand, and this month's in/out.

**Phase 2 notes** (where the build differs from the sketch above; the code is the reference):
- **Money accounts:** the ledger has one `{ kind: 'money', id }` account kind instead of `cash` / `bank`. The `MoneyAccount` record says which kind it is (fixed once created), and `moneyTotals` splits cash from bank.
- **Entry fields:** every entry carries the document's Jalali `date`, a `reversal` flag and `postedAt`.
- **`postDocument(ref, date, lines)`:** restating keys on account + date. When an edit changes the date, the reversal keeps the old date, so the old month nets to zero.
- **Saving inside this store:** documents this store saves build their entries with `entriesToPost` and write them in the same `set()` as the document and its number. `postDocument` is for outside callers such as invoices.
- **Transfers:** `transferMoney` became `saveTransfer(draft, id?) → DocSaveResult`. Transfers are numbered documents in `transfers`. Editing one needs `can('editAccountingDoc')`.
- **Numbers:** they are always automatic (the canvas shows «(خودکار)»), so `takeNumber` simply counts up per series. Expenses have their own series.
- **`DEFAULT_CASH_ID = '1'`** («صندوق اصلی») can't be deactivated.
- **Balance helpers:** they are plain functions over `entries`, called in render, not store selectors. `moneyInOut` counts each document's net change to money accounts once, and leaves out transfers and opening balances.
- **Navigation:** filters are only the shared ones (search and date). Each tab adds its own when it is built. `DocView` has no create preset (receipt vs payment, purchase type) yet; Phases 4 and 6 add one if needed.

**Phase 3 notes** (the warehouse side every stock document uses):
- **`setDocumentStock(ref: StockDocumentRef, changes: StockChange[])`** in `store/warehouse/sections/movements.ts`. A `StockChange` is `{ warehouse, itemId, delta }`, signed: + in, − out. The caller decides the sign: a purchase or opening posts +, an invoice or a حواله مصرف posts −.
- It keys `restate` on warehouse + item, at `QUANTITY_DECIMALS` (4). Postings are logged under `DOCUMENT_REASON[ref.type]`: invoice → 'sale', purchase → 'purchase', opening → 'opening', consumption → 'consumption' (a new reason, labelled «مصرف»). Deleted items are skipped. Disabled warehouses still apply.
- **Invoices:** `stockSales` now returns `StockChange[]`: negative, and only rows with a positive amount, which keeps the old behaviour.
- **New items start at zero in the store**, not only in the form: `add*` ignores the stock it is given and logs nothing; `openingMovements` is gone. For a block this means a new block has its dimensions but 0 m³ until a purchase (Phase 4) or a correction brings it in.
- **`adjustStock` checks `can('adjustStock')` in the store too.** The form hides «اصلاح» without it.
- **Stock card:** `STOCK_DOCUMENTS` in `components/warehouse/constants.ts` names each document: «فاکتور», «سند خرید», «افتتاحیه», «حواله مصرف». `StockCard`'s `documentNumber` only looks up invoices so far. **Phase 4 adds the purchase number there, and Phase 9 the consumption number.**

**Phase 4 decisions** (the user's answers, 2026-11-26):
- **A purchase never touches the item's own purchase price** (`purchasePrice` on stones and raw). Purchase documents only record their own prices.
- **Misc and raw items get a `code` and a `unit`**, as in the goods mockup: in the warehouse form and lists. Goods lines pick by code or description and show the unit.
- **VAT is part of the goods' cost.** There is no VAT ledger account: inventory takes items + freight + VAT. VAT is on the items only, as in the mockups.
- **A block removed from an edited block purchase stays in the block warehouse at 0 m³.** The purchase gives its volume back, the history stays on its stock card, and it can be deleted by hand.

**Phase 4 steps** (each reviewed on its own):
- **4a. Store, no UI:**
  - purchase types and `savePurchase`;
  - helpers: problems, totals, ledger lines, stock changes;
  - supplier resolution and creation, where a supplier needs no ID;
  - block creation with automatic codes;
  - the purchase number on the stock card;
  - a customer on a purchase can't be deleted;
  - a vite-node script.
- **4b. List:** `PurchasesSection` (list / view / edit / create via `AnimatePresence`), `ListHeader` filters (search, type, date), columns and phone cards. The invoices list's date-range filtering is extracted to share.
- **4c. Editor shell:** the draft slice, type switch, header card (supplier picker, bill number, date, warehouse), freight and VAT card, settlement card, `TotalBar`, save with confirmation.
- **4d. Line tables** for the four modes on desktop, «کالای جدید» through the warehouse `ItemDialog`, and the misc/raw code and unit.
- **4e. Phones** (row cards) and the read-only view.

**4c notes** (what the editor shell is, and what 4d and 4e pick up):
- **The draft** is a slice of the accounting store (`sections/purchaseDraft.ts`; the functions are in `helpers/purchaseDraft.ts`). It holds `draft` and `draftTouched`.
  - `startDraft` is called by «سند جدید»: a stone purchase dated today, paid from the default cash box.
  - `loadDraft` is called by «ویرایش».
  - Changing the kind keeps the party, bill number, date and payment. Freight and VAT are dropped for an expense.
  - Changing the kind or the warehouse **starts the rows over**, because they name the old warehouse's items. The editor asks first when rows are filled in (`useLineReset`).
  - `updateDraftLine` recalculates the area, volume or total.
  - `settledDraft` makes an expense without a party paid in full: its payment follows the total.
- **The editor** is `purchases/editor/`: `PurchaseEditor`, `PurchaseKindSwitch`, `PurchaseHeaderCard` (with `WarehouseField`), `PurchaseLinesCard`, `CostsCard`, `SettlementCard`, `PurchaseTotalBar`, `usePurchaseSaver` and `saveNote`.
  - Saving a stock document asks first, as sales invoices do. An expense saves straight away.
  - After saving, a new document goes to the list and an edited one back to its view.
- **Shared pieces:**
  - `accounting/shared/`: `FormCard`, `FormField`, `AccountSelect`, `PersonPicker` (role chip, or «جدید» when saving will add the person) and `format.ts` (`formatRials`).
  - `invoice/DateInput`, which `InvoiceInfo` now uses too.
  - `matchesCustomer` in `invoice/customerPicker`.
  - `warehouseTitle` in `warehouse/common`.
- **Pulled forward from 4d:** the expense rows (`editor/lines/ExpenseRow`, columns in `editor/lines/columns.ts`), so a whole document can be saved in the browser now. The other kinds' rows card says "coming soon" until 4d.
- **Left for 4e:** the opened document is still a placeholder, with «فهرست اسناد» and «ویرایش» buttons. On phones the expense table scrolls sideways and the total bar doesn't wrap.
- **VAT starts at 0%.** The mockups showed 10% as sample data.

**4d notes** (the line tables, in `purchases/editor/lines/`):
- **One table per kind** (`StoneLines`, `BlockLines`, `GoodsLines`, `ExpenseLines`), each with its own row. `PurchaseLinesCard` picks the table for the kind.
  - Columns are in `lines/columns.ts`. Stone and block reuse the invoice `STONE_COLUMNS` / `BLOCK_COLUMNS`, with the price renamed («بهای خرید», «بهای هر مترمکعب»). The thickness unit is «سانتی‌متر» everywhere, invoices included (changed 2026-11-27 at the user's request).
  - `InvoiceTableCard` gained `addLabel` and `hint`.
- **Picking stock:** `StockPicker` is the code or name field of stone and goods rows. It suggests the destination warehouse's items with their stock, and offers «کالای جدید…» last. The rules are in `lines/stockLink.ts`:
  - A code or name that exactly one item has links the row. A name several stones share doesn't.
  - Linking copies the code and name, a goods item's unit, and a stone's size into the size fields left blank.
  - Typing anything else unlinks the row and clears what the old item filled in.
- **«کالای جدید»** (`useNewStockItem`) opens the warehouse's own item dialog in create mode, prefilled from the row. When it's saved, the row links to the new item.
  - `ItemDialog` takes `onCreated`, which closes the dialog and hands back the id instead of opening the item.
  - `StoneItemDialog`, and the new `MiscItemDialog` and `RawItemDialog`, take `prefill` and `onCreated` (`NewItemProps`). The warehouse sections use the same dialogs.
- **Block rows:** each row is a new block. A filled row previews the code saving will give it, worked out as `savePurchase` does, with «کوپ جدید» under it; a blank row shows «خودکار». The type field suggests the block types already in the warehouse.
- **Misc and raw items** have a `code` and a `unit`, both required, in the form and the lists. Their stock field is labelled «مقدار».
- **Not browser-tested yet:** the «کالای جدید» dialog round trip.

**4e notes** (phones and the read-only view):
- **Phone rows:** each table in `editor/lines/` renders its cards from `purchases/cards/` on phones, as the invoice tables do.
  - The cards are `StoneCards`, `BlockCards`, `GoodsCards` and `ExpenseCards`, with `cards/summary.ts`. Each takes `edit` (or `editable`) to be the editor's forms; without it, the cards show a saved document's rows.
  - They are built on the invoice `row-cards` pieces. `IdentityField`'s frame became `IdentityFrame`, so purchase cards put `StockPicker` inside it.
  - `isFilledLine(kind, line)` was added to `helpers/purchaseLines.ts`.
- **Phone totals:** `PurchaseTotalBar` shows `RowCardTotals` on phones. With more than three stats, the box lays them out two to a row, with the amount across both; invoices, with three or fewer, are unchanged. `purchaseTotalStats` moved to `purchases/totals.ts`.
- **The read-only view:** `purchases/view/PurchaseView` (there is no mockup; it follows the saved-invoice page):
  - the header, with «ویرایش» behind `can('editAccountingDoc')`;
  - «مشخصات سند»;
  - the rows: `ViewLines`, using the invoices' `DetailsTable` with `view/columns.tsx` on desktop and the read-only cards on phones;
  - «خلاصه مالی»: items, freight, VAT, the total, what was paid and from where, and what is still owed.
- **Shared with the invoice page:** `components/record-view/` holds `ViewHeader`, `ViewField` and `SummaryRow`. `InvoiceViewHeader` and `InvoiceDetails` now use them, and the invoices' cell formatters (`text`, `amount`, `code`) are exported.
- On phones the kind switch spans the width.

**Phase 5 notes** (the صندوق و بانک tab, `components/accounting/treasury/`):
- **Store:**
  - `saveMoneyAccount(draft, id?)` replaced `addMoneyAccount`, `updateMoneyAccount` and `setMoneyAccountActive`. It checks first (`moneyAccountProblems` in `helpers/treasury.ts`):
    - a name, unique after `normalizeName`;
    - for a bank account: the bank, an account number, and a valid card number and IBAN when given;
    - an account still holding money can't be deactivated.
  - `cleanMoneyAccount` stores Latin digits and drops a cash box's bank details. An edit keeps the kind, and the main cash box stays active.
  - `helpers/statement.ts` `accountStatement(entries, accountId)`: one line per document and date, by its net change, sorted by date and then by posting order, with the running balance. An edited document shows what it holds now; its reversals stay in the ledger only.
  - `openStatement` also goes back to the statement's first page.
- **The page:**
  - `TreasurySection` holds which dialog is open. `AccountsPanel` has the heading, the buttons and an `AccountCard` per account; deactivated accounts come last, marked «غیرفعال».
  - `AccountStatement` is a `DataTable` under `ListHeader` (search and the shared date filter). `useStatementRows` names each line's document (`shared/documents.ts` `documentTitle`) and says what it was: the supplier or expense categories, or the other account of a transfer. A date range adds a «مانده از قبل» row. Newest first.
  - A purchase line opens the document in its tab; a transfer line opens `TransferDialog` to edit it (`can('editAccountingDoc')`).
  - `AccountDialog` (with `AccountFields`) and `TransferDialog` are built on `shared/FormDialog`, which Phase 6's dialogs can reuse.
- **Shared changes:** `ListHeader` gained `titleAction` (the statement's «ویرایش حساب»). The customer form's digit input became `DigitsInput` in `customers/fields.tsx`, used for the account, card and IBAN numbers. `app.css` has `--color-money-in` / `--color-money-out` (`text-money-in`, `text-money-out`) for amounts. `purchaseSeries` and `partyOf` are exported from the purchases tab.
- **Fixes after the user tried it (2026-12-01), checked in headless Chrome:**
  - the bank suggestions in the account dialog couldn't be clicked, tapped or scrolled, because the list is portalled outside the Radix dialog (`ui/popover` `pointer-events-auto`; `SuggestInput` stops wheel and touchmove at its list);
  - the purchase document's calendar opened under the rows card (`PurchaseHeaderCard` is `relative z-9`, like `InvoiceInfo`);
  - the transfer dialog clipped its calendar (`DateInput inDialog`).
- **No mockup:** the transfer dialog and the account edit (a pencil beside the statement's title, an active switch in the dialog). The defaults chosen are in the `accounting-review-later` memory.

**Phase 6 steps** (started 2026-12-04; each reviewed on its own):
- **6a. Store, no UI:**
  - receipt and payment documents (`MoneyDoc`) and `saveMoneyDoc`, with cash and transfer only (cheques are Phase 7);
  - allocation helpers: what each sales invoice or purchase still owes, the documents a person can settle (oldest first), and the oldest-first auto-fill;
  - sales invoices post to the ledger (person + total, sales − total); a pre-invoice posts nothing;
  - linked documents: an invoice's «دریافتی» becomes a receipt (with a new `receivedAccountId`, '' meaning the main cash box), and a purchase's «پرداخت همین الان» a payment. Each settles its own document first; the rest stays on account;
  - an invoice or purchase that other receipts or payments settle can't drop below what they settled, change its person, or (an invoice) stop being a sales invoice;
  - a vite-node script.
- **6b. The tab's list:** the three tiles (this month's receipts and payments, customers' unallocated money), the list with its direction, date and search filters, and phone cards.
- **6c. The receipt and payment dialogs:** person, date, instrument rows (نقد / واریز), the allocation table, the dark summary bar; full-screen forms on phones.
- **6d. The other tabs:** the «دریافتی» account select on invoices, «ثبت دریافت» on the saved-invoice view, the purchases list and view showing what payments settled, and the cash and bank statement opening a receipt or payment entered on the tab in its dialog. (Linked documents opening their source was done in 6b.)

**6a decisions** (my defaults, also in the `accounting-review-later` memory):
- A receipt or payment needs a person already in the people list; it doesn't add one.
- A pre-invoice's «دریافتی» is an advance: a receipt on account. When the pre-invoice becomes a sales invoice, its receipt settles it.
- An expense without a party stays paid inside the expense document: there's no person to pay, so no linked payment.
- Money a customer has on account isn't applied to later invoices by itself; editing the receipt's allocation does that.

**6a notes** (what was built; the code is the reference):
- **New files:** `types/money.ts`, `helpers/allocations.ts`, `helpers/money.ts`, `sections/money.ts`. `purchaseSeries` moved to `helpers/purchases.ts` (the purchases tab re-exports it).
- **Invoices:** `InvoiceFormData.receivedAccountId` (with `setReceivedAccountId`); `invoiceTotal` and `invoiceReceived` in `invoices/helpers.ts`. `saveInvoice` asks `invoiceMoneyProblems` before writing and calls `postInvoice` after.
- **Purchases:** `purchaseLedgerLines` no longer posts the paid part when there is a party; `savePurchase` writes the linked payment in the same `set()`. A party removed on edit empties the linked payment.
- **The cash and bank statement** now shows a purchase's paid-now line as «پرداخت #n», described by the person with «از خرید #n» under it. `shared/documents.ts` gained `sourceTitle`, and `DocumentLookup` takes invoices and money documents.
- A person on a receipt or payment can't be deleted either.
- The purchases list's «پرداخت‌شده» / «مانده بدهی» still read the purchase's own paid amount; 6d switches them to what payments settled.

**6b notes** (the دریافت و پرداخت tab's list, `components/accounting/money/`):
- `MoneySection`: `MoneyTiles` above `MoneyList`. «دریافت جدید» and «پرداخت جدید» (`NewDocButtons`) sit under the tiles on phones and in the list header's `actions` from md up. They are disabled until 6c passes them `onNew`.
- **Tiles** (`shared/StatTile`, reusable by the overview in Phase 8): this Jalali month's receipts and payments (`monthOf` in `lib/jalali.ts`; `moneyDocsIn` counts the documents that moved money), and, from md up, «علی‌الحساب مشتریان» (`onAccountTotal`: what receipts hold unallocated, advances on pre-invoices included). Phones show only the two month tiles, as in the mockup.
- **List:** `useMoneyRows` builds each row's method («نقد · صندوق اصلی», «نقد + واریز», «واریز × ۲») and what it settled («فاکتور #۱، #۲ + علی‌الحساب»; an emptied linked document reads «بدون مبلغ»), filters by direction (`ListFilters.type`), date and search (number, person, method, settled documents, notes, tracking numbers), and sorts newest first by date, then by when saved. `columns.tsx` has the desktop columns and the phone order (amount before «بابت»). `MoneyDirectionBadge` and `METHOD_LABELS` are in `money/common.tsx`.
- **Pulled forward from 6d:** a linked receipt or payment opens its source (`shared/useOpenDocument`: a purchase in its tab, an invoice in the invoice list on `/issue_receipt`). The cash and bank statement's receipt and payment lines do the same. Rows entered on the tab open their dialog in 6c.
- `shared/MoneyAmount` is the statement's signed, coloured amount, moved out of `statementColumns` so the list shares it. Because the statement now navigates, rendering it needs a router (the Phase 5 script wraps its renders in `MemoryRouter`).

**6c notes** (the receipt and payment dialog, `money/MoneyDialog` and `money/dialog/`):
- `MoneySection` opens one `MoneyDialog` for «دریافت جدید» / «پرداخت جدید» and for a list row entered on the tab (a linked row still opens its source). It saves through `saveMoneyDoc`; refused saves show the problems in an `Alert`, and a saved one toasts «دریافت #n ثبت شد.» (or «ویرایش شد»).
- `dialog/useMoneyForm` holds the form: the draft, the person's name, and whether the allocation still fills itself. Until a share is typed, the allocation is `autoAllocate(total, settleableDocs)` (oldest first); typing a share keeps the others as shown and stops the auto-fill; picking another person starts it again. It also gives the number the document will take, the total, what is allocated and left over, and the person's balance without this document.
- `dialog/texts.ts` words each direction (از شخص / به شخص, به صندوق / از صندوق, علی‌الحساب / پیش‌پرداخت …).
- Pieces: `InstrumentCard` / `InstrumentList` (نقد / واریز segmented; switching the method resets the account to that method's default and clears the tracking number), `AllocationList` (floating table on desktop, cards on phones), `MoneySummary` (`TotalBar` on desktop, a compact dark box on phones; a payment adds «بدهی ما بعد از ثبت»), `PersonBalance` (the person's balance under the picker).
- Shared changes: `FormDialog` gained `badge`, `summary` (a fixed strip above the footer) and `fullScreenOnPhone`; `AccountSelect` gained `kind` and says when no account of that kind exists; `PersonPicker` gained `allowNew` (false here: a receipt or payment needs someone already in the people list).
- Added beyond the mockup: an optional «شرح» field (the store already had `notes`).
- The cash and bank statement still opens only purchases and linked documents; opening a tab-entered receipt or payment from it is in 6d.

**6d notes** (receipts and payments on the other pages):
- **`money/useMoneyDialog`** owns the form's open state (moved out of `MoneySection`): `openNew(direction, prefill?)`, `openDoc(doc)` and the `dialog` to render. The money tab, the cash and bank statement (a receipt or payment entered on the tab now opens its form), the saved invoice and the purchase view use it.
- **`MoneyPrefill`** (`dialog/useMoneyForm`): the person, the document to settle (`target`) and what it still owes as the amount. The auto-fill pays `target` first (`autoAllocate`'s new `first`), then the oldest; picking another person drops the target. A form that opens filled in (prefill or edit) keeps the cursor out of the person field (`FormDialog focusFields`), so its suggestion list doesn't cover the form.
- **Helpers** (`helpers/allocations.ts`): `settlingDocs` (the receipts or payments on one document, oldest first), `purchaseSettlement` (paid and owed from payments; an expense without a party pays itself) and `invoiceSettlement`.
- **`money/SettlementList`**: those documents with their share, date and method. A row opens its form; the document's own linked one is marked («دریافتیِ همین فاکتور», «پرداختِ همراه همین سند») and doesn't open.
- **Invoices:** `InvoiceSummary` has «به صندوق یا حساب» beside «دریافتی» (disabled at ۰, the main cash box by default). `InvoiceDetails` names the account in «دریافتی (…)», adds «تسویه فاکتور» under «خلاصه مالی» for a sales invoice, and «ثبت دریافت» in the header while it owes. The printed figures («مبلغ قابل پرداخت») stay as they were when the invoice was saved.
- **Purchases:** `PurchaseView` lists the payments, «پرداخت‌شده» and «مانده بدهی» come from them, and «ثبت پرداخت» shows while a party is owed. The list's columns read `purchaseSettlement`. The editor's settlement box subtracts what other payments settled of the document being edited («پس از … ریال پرداخت‌های دیگر»).
- `methodText` is exported from `useMoneyRows` for the settlement lines.

**Phase 7 steps** (started 2026-12-04; each reviewed on its own):
- **7a. Store, no UI:**
  - a `cheques` slice: each cheque, received or issued, with its Sayad ID, serial, bank, drawer, amount, due date, person, the receipt or payment it came with, and its steps (append-only);
  - cheque lines in receipts and payments:
    - «چک», a received cheque: chequesReceived +, person −;
    - «چک صادره», issued from a bank account: person +, chequesIssued −;
    - «خرج چک», a cheque «نزد ما» given to a supplier: person +, chequesReceived −. Its amount is the cheque's;
  - `moveCheque(id, step)`, allowing only the moves valid for the cheque's status. Each move posts under its own `chequeStep` ref. `undoChequeStep(id)` needs `can('editAccountingDoc')`;
  - a bounce or return reopens what the cheque paid, and undoing it settles that again as far as there is room;
  - checks:
    - the Sayad ID has 16 digits and is unique;
    - the due date and bank are filled in;
    - once a cheque has moved, its line in the receipt or payment is locked: amount, details, removal and the person;
  - `documentTitle` names the moves («وصول چک ۸۸۲۱۰۴»), so the bank statement shows them;
  - a vite-node script.
- **7b. The receipt and payment forms:**
  - the cheque methods in the instrument card, with the fields from the Receipt and Payment artboards;
  - «خرج چک» picks from the cheques «نزد ما», with the amount fixed;
  - a cheque that has moved keeps its line locked and shows its status;
  - the list's method text.
- **7c. The چک‌ها tab, list and details:**
  - a received/issued switch, a status filter, search (person, Sayad ID, serial) and the «تا سررسید» chip;
  - the details, with the timeline, open in a dialog on desktop and a bottom sheet on phones.
- **7d. The moves:**
  - only the valid actions are offered. Each has a small form (the date, and the bank or cash box where needed) and asks for confirmation;
  - «لغو آخرین مرحله»;
  - the cash and bank statement's cheque lines open the cheque;
  - a headless Chrome run.

**Phase 7 decisions:**
- **User, 2026-12-04, bounces:** a bounced received cheque reopens what its receipt paid. The amount is taken first from the receipt's on-account part, then from its newest invoice. An issued cheque does the same to its payment's purchases. A cheque returned to its drawer from our hands counts the same as a bounce.
- **User, 2026-12-04, undo:** the last move can be undone (`can('editAccountingDoc')`). Undoing reverses its ledger lines, and the timeline keeps it, crossed out.
- **Moves (my defaults):**
  - **received, «نزد ما»:**
    - «واگذاری به بانک» to a bank account;
    - «وصول» cashed at the counter, into a cash box or bank;
    - «عودت» to the drawer, which restores the debt;
  - **received, «نزد بانک»:** «وصول شد» or «برگشت خورد»;
  - **received, «برگشتی»:** «عودت», the cheque handed back, which changes no balance;
  - **«خرج شد»:** only through a payment's «خرج چک». Removing it from that payment puts it back «نزد ما»;
  - **issued, «صادر شده»:** «پاس شد» (the bank goes down) or «برگشت خورد» (we owe again);
  - **issued, «برگشتی»:** «عودت».
- **Not in Phase 7:**
  - an endorsed cheque bouncing at the supplier;
  - re-depositing a bounced cheque;
  - a cheque in the purchase's settlement card;
  - cheques in the opening balances (Phase 9).

**7a notes** (the cheque store; the code is the reference):
- **New files:**
  - `types/cheques.ts`;
  - `helpers/cheques.ts`: status, allowed moves, what a move posts, its account and checks, the amount a document's cheques no longer pay, and releasing or restoring allocations;
  - `helpers/chequeDocs.ts`: preparing, checking and writing a receipt's or payment's cheque lines;
  - `sections/cheques.ts`: `moveCheque` and `undoChequeStep`.
- **A cheque** is its own record (`cheques`, newest first): the details, the person, the `origin` receipt or payment, `spentBy` (the payment that passed it on), and `steps`. Its status is worked out from the last step that still counts, then `spentBy`. A receipt or payment line holds the cheque's id (`chequeId`) and what is written on it (`cheque`).
- **Saving a receipt or payment** (`saveMoneyDoc`):
  - `prepareChequeLines` gives a passed-on cheque its own amount and an issued one its account's bank;
  - `chequeLineProblems` checks the lines;
  - `writeCheques` creates or updates the cheques in the same `set()`, and marks passed-on ones spent or frees them.
  - A cheque with any history can't leave its document. Once it has moved, its amount, details and person are locked.
- **Ledger:**
  - each line posts to its account: money for cash and transfers, `chequesReceived` for a received or passed-on cheque, `chequesIssued` for an issued one;
  - each move posts under `{ type: 'chequeStep', id: step.id }` on its own date;
  - undoing a move reposts it with no lines (a reversal), and the step keeps `undoneAt`.
- **Reopening:** a bounce, or a received cheque returned from our hands, keeps the cheque's amount out of its document's total (`lostChequesTotal`). Then `releaseAllocations` takes it off the document: first what was on account, then the newest settled document. The step keeps `released`, and undo puts it back as far as each document still owes. `unallocated(doc, lost)` and `onAccountTotal(docs, direction, cheques)` take the lost cheques into account.
- **Small UI changes** to keep the build working:
  - the method labels for the three cheque methods;
  - `texts.account` is partial, with «از دسته‌چک» for issued cheques;
  - the instrument switch still offered only نقد / واریز until 7b;
  - the list's «علی‌الحساب» and the tile leave out lost cheques;
  - `DocumentLookup` takes `cheques`, and `documentTitle` names moves («وصول چک ۸۸۲۱۰۴», «پاس شدن چک ۳۳۰۴۱۹»).
- **My defaults** (also in the `accounting-review-later` memory):
  - **Required on a cheque:** a 16-digit Sayad ID, unique across all cheques; the serial; the bank (received cheques); the due date. The drawer is optional.
  - **Move dates:** no move may be dated before the cheque's document or the previous move.
  - **Permissions:** moves need none; undo needs `can('editAccountingDoc')`.
  - **Removing a cheque:** one that never moved can be taken off its receipt; it is dropped like any other line.
  - **The month tiles** count a cheque when it is received, not when it clears.

**7b notes** (the receipt and payment forms; the code is the reference):
- **New files:**
  - `shared/BankInput.tsx`: the bank name with suggestions from `IRAN_BANKS`. The account form uses it too;
  - `cheques/common.tsx`: `chequeStatusLabel` and `ChequeStatusBadge`, which 7c's list will reuse;
  - `money/dialog/ChequeSummary.tsx`: one cheque in a box («چک {drawer} · amount», then bank, due date, the end of the Sayad ID and its status), built of spans so it can sit in a button;
  - `money/dialog/ChequeFields.tsx`: a received cheque's amount, due date, Sayad ID, bank, serial and drawer; an issued one's amount, «از دسته‌چک», due date, serial and Sayad ID;
  - `money/dialog/ChequePicker.tsx`: «خرج چک», a Select over the cheques «نزد ما». Once picked, the trigger is the cheque's box with «تغییر چک».
- **The instrument card** offers the direction's methods (`DIRECTION_METHODS`). A receipt has نقد / واریز / چک, a payment نقد / واریز / چک صادره / خرج چک. Switching the method starts a blank cheque and picks the method's default account.
- **Locking:**
  - a line whose cheque has moved shows its box with the status and a note, and has no switch;
  - a line whose cheque has any history (`hasHistory`, an undone move included) has no delete button;
  - the person becomes read-only with a note.
- **The form** leaves the lost cheques (bounced or returned) out of what the allocations can use. The summary then shows «چک برگشتی».
- **The list** shows a single cheque as «چک ۸۸۲۱۰۴», and its search finds a serial or Sayad ID.
- **Fixed during the browser run:** the Select trigger clamps its span child to one line, which broke the picked box's layout. The picker's trigger now keeps it a flex row (`[&>span]:flex!`).
- **My defaults** (also in the `accounting-review-later` memory):
  - the drawer field's placeholder is the person's name, and a blank drawer means the person;
  - the picker lists the cheques by due date, soonest first;
  - the cheque cards are tinted: cream for a received or passed-on cheque, pale blue for an issued one;
  - «از دسته‌چک» starts at the first active bank account.

**7c notes** (the چک‌ها tab; the code is the reference):
- **New files** in `components/accounting/cheques/`:
  - `ChequesSection.tsx`: the list and the open cheque's dialog. The open cheque is the tab's view in the store (`views.cheques`, `{ mode: 'view', id }`), so 7d's statement links only need to set it. The dialog keeps the last cheque while it fades out;
  - `ChequesList.tsx`, `columns.tsx`, `useChequeRows.ts`: the list;
  - `ChequeDialog.tsx`: a dialog from md up, a bottom `Sheet` on phones, holding `ChequeFacts.tsx` (what is written on the cheque) and `ChequeTimeline.tsx` (its steps, drawn from `timeline.ts`'s `chequeTimeline`).
- **Changed:**
  - `cheques/common.tsx` gained the direction and status options, `isAwaiting` and `DueBadge`;
  - `lib/jalali.ts` gained `daysUntil`;
  - `ListFilters` gained `status` ('all' on the other tabs). The cheques tab starts with `type: 'received'`.
- **The list:**
  - The «دریافتی / پرداختی» switch is ListHeader's `titleAction`, so it stays on screen on phones, as the phone artboard shows. The status filter is a dropdown on desktop and in the filter sheet on phones.
  - Columns as the artboard: who (with «صیادی …۳۴۵۶» under the name), bank, due date, amount, status, «تا سررسید». The name column reads «صادرکننده» for received cheques and «در وجه» for issued ones.
- **The details:** the amount and status in the title; then who, the due date with the days left, the full Sayad ID, bank and serial, and for an issued cheque «از دسته‌چک»; then «مراحل».
  - Each line of «مراحل» is the receipt or payment (with its number and what it did to the balance), each move, and the payment that passed the cheque on. A dashed line at the end says what the cheque waits on.
  - A dot takes the colour of the status its step led to. An undone move stays, crossed out, with «لغو شد · date».
  - There are no actions yet: they come in 7d.
- **My defaults** (also in the `accounting-review-later` memory):
  - **No «همه» on the switch** (the artboard has none). The artboard had no date filter either; 7d added one on the due date, at the user's rule that every list gets one.
  - **Order:** the cheques still waiting (in our hands, at the bank, issued) come first, soonest due first, so the overdue lead. The rest follow, latest due first.
  - **The due chip:** «امروز», «فردا», «۶ روز», «۲ روز گذشته». It turns red from 3 days before the due date, and shows only on waiting cheques.
  - **On phones** the due chip sits with the card's figures, not in its corner as on the artboard (the shared card has no slot for a coloured chip there).
  - **Switching direction** keeps a status the other direction also has (برگشتی، عودت شد، …); otherwise the filter goes back to all.
  - **Search** covers the drawer, the person, the Sayad ID, the serial and the bank.
  - **A passed-on cheque** reads «drawer ← supplier», as the artboard's «مهندس کریمی ← معدن چهل‌ستون».

**7d notes** (the moves; the code is the reference):
- **New files** in `components/accounting/cheques/`:
  - `moves.ts`: what each move's button says where the cheque stands (`moveLabel`), which account its form asks for (`movePicks`), and what it will do to the balances (`moveEffect`);
  - `ChequeActions.tsx`: below the timeline, «کارهای مجاز در این وضعیت» with a button per move from `chequeMoves`, and «لغو آخرین مرحله»;
  - `ChequeMoveForm.tsx`: the form a move opens in place of the buttons.
- **Changed:**
  - `ChequeDialog` renders `ChequeActions` (keyed by the cheque, so the form closes when another cheque opens);
  - `shared/documents.ts` exports `STEP_TITLES` for the toasts and the form's title;
  - `helpers/cheques.ts` gained `findChequeStep(cheques, stepId)`, which `documentTitle`, the statement rows and the statement's click use;
  - the statement: a cheque move's line names the person, with the step's note, and clicking it opens the cheque on the cheques tab (`setView('cheques', { mode: 'view', id })` + `setActiveTab('cheques')`);
  - **the date filter** (the user's rule, 2026-12-10: every list gets one): `useDateFilter` takes `{ label, wholePeriods }`, and `presetRange` takes `whole`. The cheques list filters on the due date, labelled «سررسید», and «این هفته» / «این ماه» run to the end of the week or month, since due dates lie ahead.
- **The buttons:** the move the cheque waits on first, filled bronze; «برگشت خورد» outlined red; the rest outlined. Received in our hands: «واگذاری به بانک», «وصول», «عودت». At the bank: «وصول شد», «برگشت خورد». Bounced: «عودت». Issued: «پاس شد», «برگشت خورد», then «عودت».
- **The form:** a heading (the move's title, «وصول چک»), the date (today), the account only where the move picks one, an optional «شرح», a sentence saying what will happen (red when the move reopens what the cheque paid), «انصراف» and «ثبت …». The form is the confirmation; there is no second dialog. A refusal shows the store's problems in an error Alert; success toasts «وصول چک ۸۸۲۱۰۴ ثبت شد.».
- **Undo:** «لغو آخرین مرحله» shows while the cheque has a move that counts and `can('editAccountingDoc')`. It asks first (a warning Alert naming the step), then toasts «… لغو شد.».
- **A spent cheque** has no moves; a note says which payment spent it and to take it off that payment.
- **Fixed during the browser run:** `convertToPersianDigits` turned every «.» into «/», a sentence's full stop included. At the user's ask (keep Persian digits everywhere), it now does so only between two digits, and the two decimal inputs (`PersianNumericInput`, the invoice's tax field) use the new `toPersianNumberInput`, which converts every dot as before. This also stops a full stop typed into an address or description being saved as «/».
- **My defaults** (also in the `accounting-review-later` memory):
  - **The move's date** starts at today; the account at the first active bank for a deposit, and the main cash box for cashing a cheque from our hands.
  - **Clearing after a deposit** and an issued cheque's «پاس شد» ask no account: they use the deposit's bank and the cheque's own account, and the sentence names it.
  - **The submit button** reads «ثبت …» like the other forms, not «تأیید …».
  - **No second confirmation** for a move (its form is one); undo asks.

**Phase 8 notes** (the overview, built as the `Main` and `Phone` artboards show it; the code is the reference):
- **New files** in `components/accounting/overview/`:
  - `KpiTiles`: five `StatTile`s with their glyphs (ص، ب، چ، +، −): صندوق, بانک‌ها, چک‌های نزد ما, طلب از اشخاص, بدهی به اشخاص. On phones a dark «صندوق + بانک‌ها» tile leads, the four tiles that follow form a 2×2 grid, the two people tiles are coloured (owed to us in gold, owed by us in blue), and «بدهی به اشخاص» gets a row of its own.
  - `QuickActions`: «خرید» (filled), «هزینه», «دریافت», «پرداخت». Purchase and expense start a draft (`startDraft(kind?)`) and open the purchases editor; receipt and payment open the money form. An editor left open with changes asks first. On phones: four square buttons in a row.
  - `DueCheques` and `DueChequeRow`: «سررسید چک‌ها — ۱۴ روز آینده», the cheques still waiting that fall due within 14 days, overdue ones included, soonest first. Each row shows a direction chip, the person, the bank and due date, the amount, and «n روز مانده». Desktop shows six, with a count chip, and a link to the rest when there are more; phones show three cards under «همه». A row opens the cheque on its tab.
  - `MoneyFlow`, `MonthChart.client`, `MonthBars`, `useMonthFlows`, `flowSeries`: «ورود و خروج پول — شش ماه اخیر», paired bars per Jalali month (`moneyInOut` per `monthOf(subMonths(now, i))`) on the shadcn chart (recharts), lazy and client-only.
    - The oldest month is on the right; this month's name is bold.
    - Gold sits to the right of blue in each pair, so in reads first.
    - The legend is in the title bar. The tooltip lists money in first.
    - A screen-reader table carries the figures, and an empty half-year says so instead of drawing flat bars.
    - Phones show this month's two bars only («ورود و خروج — آذر»).
  - `RecentDocs`, `recentRows`, `recentColumns`: «آخرین اسناد».
    - Six rows on desktop, four on phones, newest first, with «همه اسناد» going to the money tab.
    - The rows are receipts and payments (their method as the account), purchases and expenses, cheque moves («ساختمانی نوین — وصول شد», numbered by serial), and transfers («صندوق اصلی ← ملت»).
    - Only documents that moved money carry a sign and colour: a receipt +, a payment −, an expense without a party − from its account, and a clearing + or −. A purchase's own payment shows as its linked payment.
    - A row opens its document through `shared/useOpenRef`; a transfer opens the statement of the account it left.
- **Changed:**
  - `shared/useOpenRef.ts`, taken out of `AccountStatement`, opens whatever a ledger `DocRef` names;
  - `StatTile` takes a `glyph`, `FormCard` a `bodyClassName`, `MoneyDirectionBadge` a `label` and `className`, and `DueBadge`/`dueText` a `long` form («n روز مانده»);
  - `personTotals` also counts `debtors` and `creditors`, and `MOVE_STATUS` is exported;
  - `startDraft(kind?)`;
  - `app.css` has `--color-chart-in` and `--color-chart-out`;
  - `package.json` has `recharts` and its peer `react-is`, and `vite.config.ts` pre-bundles recharts, which is only reached through the lazy chart.
- **My defaults** (also in the `accounting-review-later` memory):
  - **The tiles' second lines** count people, not customers and suppliers: «n شخص بدهکار», «n شخص طلبکار». A customer who paid on account is owed money, too. The cash tile names the box when there is one.
  - **Overdue cheques** stay on the due list; they lead it.
  - **Invoices** are not in «آخرین اسناد», as in the artboard; their receipts are.
  - **A party-less expense's party** is its categories, as on the purchases list, without the artboard's line description.
- **The user's decision (2026-12-10):** the overview gets no date filter or period choice, as in the artboard.

**Phase 9 decisions** (the user, 2026-12-10, when Phase 9 started):
- **The opening balances are a section of `/settings`**, «افتتاحیه», beside «پشتیبان‌گیری و داده». The accounting tabs stay as designed.
- **حواله مصرف is a fifth kind on «خرید و هزینه»** («مصرف»), sharing the list, editor and view with purchases. Its rows are goods picked from the misc or raw warehouse.
- **A حواله مصرف books each item at its last purchase price**, worked out automatically, not typed.
- **No mockups.** Both screens are built in the page's existing style (form cards, floating tables, row cards on phones), and the user reviews the result.

**Phase 9 defaults** (mine; also in the `accounting-review-later` memory):
- **One opening document** (`{ type: 'opening', id: 'opening' }`), dated once. Users with `can('enterOpeningBalances')` can correct it at any time; a correction reverses what it held and posts again, like any document. It is never deleted.
- **What it holds:**
  - each cash box's and bank account's balance;
  - what each person owes or is owed;
  - each warehouse item's stock, with an optional unit cost (the stock's value goes to `inventory`);
  - received cheques in our hands and issued cheques not yet cleared, which become cheque records with `origin` the opening.
  - Every amount's other side is the `opening` account.
- **Old debts can be settled.** A person's opening balance is a settleable document (`{ type: 'opening', id: personId }`, «مانده افتتاحیه»): a receipt can be put against what they owed, and a payment against what we owed them. Without that, every old debt paid would land «علی‌الحساب». Like an invoice, an opening balance that receipts or payments settle can't be lowered below them.
- **A cheque from the opening that bounces** makes its person owe again. It has no receipt or payment, so there are no allocations to reopen.
- **The last purchase price** is the unit price on the newest purchase row naming the item, without its share of freight or VAT. When the item has never been bought, its unit cost in the opening balances is used; failing that, the cost is zero. The price is stored on the row when the item is picked, so later purchases don't change a saved حواله.
- **A حواله مصرف** has its own number series («حواله مصرف #n»), one warehouse (misc or raw), one expense category for the whole document (default «ملزومات مصرفی»), no party and no payment. It posts the expense category +cost and `inventory` −cost, and takes the stock out under the 'consumption' reason with its ref `{ type: 'consumption', id }`. It can't take more than an item holds.

**Phase 9 steps** (each reviewed on its own):
- **9a. The opening store:** types, `saveOpening`, its ledger lines, its stock, its cheques, the settleable opening balances (allocations, settlement and their guards), and opening documents from elsewhere (`useOpenDocument`, `documentTitle`, the stock card).
- **9b. The opening form in `/settings`:** the date, cash and banks, people, stock per warehouse, cheques, the totals, and a confirmation before saving. Read-only without the permission.
- **9c. The consumption store:** the 'consumption' kind of `PurchaseDraft`, the last purchase price, its checks, ledger lines, stock and numbering, and its number on the stock card.
- **9d. The consumption screens:** «مصرف» in the editor's kind switch, its rows table and phone cards, the list filter and chip, the read-only view, and the overview's latest documents.

**9a notes** (done 2026-12-10):
- **Store:** `sections/opening.ts` (`opening`, `saveOpening(draft)`), types in `types/opening.ts`, helpers in `helpers/opening.ts` (cleaning, checks, ledger lines, stock changes, `openingAmount`, `openingNames`, `openingUnitCost`) and `helpers/openingCheques.ts` (the cheque lines: prepare, check, write).
- **Saving** works like every other document: `permission → clean → every check → one set()` (opening, cheques, ledger entries), then `setDocumentStock({ type: 'opening', id: 'opening' })`. A correction restates both the ledger and the stock card, so every item the opening holds gets a reversal and a new «موجودی اول دوره» line when any of them changes.
- **Stored figures** are cleaned as receipts clean theirs: `cleanAmount` and `digitsOnly` moved from `helpers/money.ts` to `helpers/ledger.ts` so both share them; quantities keep every decimal typed (a block's cubic metres).
- **Allocations:** `SettledDocRef` is now `SourceRef | { type: 'opening'; id: personId }`. `SourceRef` (invoice or purchase) is what a linked receipt or payment comes from, and what `SettlementList` and `useOpenDocument` take. `settleableDocs` lists a person's opening balance first by date (it is dated on the opening day), titled «مانده افتتاحیه», and the money list names such an allocation that way.
- **Guards:** a settled opening balance can't drop below what settled it, change direction or be removed (`settledDocProblems` per person and direction). An opening cheque with history can't be removed; one that has moved can't change. A person named in the opening can't be deleted (`openingNames` in `CustomerForm`).
- **Opening cheques** move like any other: `moveCheque` dates their first move from the opening day and has no allocations to release, so a bounce just puts the amount back on the person's account. The timeline's first line reads «‹date› · افتتاحیه».
- **Statement rows:** done in 9b. `useOpenRef` opens the opening in `/settings`.

**9b notes** (done 2026-12-10):
- **Where:** a «افتتاحیه» section in `/settings` (`SectionId` `'opening'`, icon `BookOpenCheck`), placed before «پشتیبان‌گیری و داده». The files are in `app/components/settings/sections/opening/`. On phones the settings tablist now scrolls sideways to reach it.
- **Working copy:** the form edits `openingDraft` in the accounting store, so it survives a switch to another settings tab (a reload loses it, like everything else). `useOpeningForm` reads it, or else the saved opening (`draftOf`), or else an empty one dated today (`emptyOpening`). Saving clears it; «بازگرداندن تغییرات» asks first, then drops it.
- **Line keys:** `OpeningPerson` and `OpeningStock` gained an `id`, the line's key in the form (cheques already had one).
- **Cards**, each a `FormCard`, which gained an optional `icon` before the title:
  - `OpeningHeader`: the date, what the opening is, and a note when the user lacks the permission. Its badges say whether there are unsaved changes and when it was last saved.
  - `OpeningMoneyCard`: one amount per cash box and bank account (active ones, plus any inactive one holding an amount). With no bank account, it links to «حسابداری › صندوق و بانک».
  - `OpeningPeopleCard` / `PersonLine`: a person from the people list (`PersonPicker allowNew={false}`), بدهکار or بستانکار, and an amount. A balance that receipts or payments settle can't be removed, and its row says by how much.
  - `OpeningStockCard` / `StockLine`: one warehouse at a time (a SegmentedControl over the enabled warehouses, plus any with lines). A row picks an item by code or name (`SuggestInput`, options from `itemOptions.ts`, reusing the purchases' `stockLink` options). Items already on another row aren't offered. Picking a block fills in its volume. The unit cost is optional, and the row shows its value.
  - `OpeningChequesCard` / `ChequeLine`: a received cheque «نزد ما» or an issued one not yet cleared. It reuses the money form's `ChequeFields` (through `asInstrument` / `fromInstrument`). A cheque that has moved shows as its `ChequeSummary`, read-only; one with any history has no remove button.
  - `OpeningSummary`: a dark strip with money, receivables, payables, stock value, cheques in and out, and «سرمایه اول دوره» (assets and receivables, minus payables).
- **Saving** (`useOpeningSaver`): always asks first (a warning Alert, worded for a first save or a correction), then lists any refusal in an error Alert and toasts on success. The button reads «ثبت افتتاحیه», or «ذخیره اصلاحات» once saved, and is disabled while nothing has changed.
- **Without `can('enterOpeningBalances')`:** the cards sit in a disabled `fieldset`, and the save bar is hidden.
- **Store:** `openingProblems` now refuses a stock row with no item picked.

**9c notes** (done 2026-12-10):
- **The kind:** `PurchaseKind` gained `'consumption'`. Its draft has a goods `warehouse` (misc or raw), one `categoryId`, and goods lines (`GoodsPurchaseLine`, so 9d can reuse the goods rows). It keeps `PurchaseBase`'s fields, but its party, bill and payment stay blank: `draftOfKind` starts them blank, and `cleanConsumption` blanks them again before the checks. It has no freight or VAT (`purchaseTotals` and `baseOf` test `'freight' in draft`).
- **Where it lives:** in `purchases`, numbered from its own `consumption` series (`numberSeries(kind)`). Its ledger entries and stock movements use `{ type: 'consumption', id }`, built by `purchaseRef(kind, id)`, which the warehouse already logged under the 'consumption' reason. `documentTitle` and the stock card look such a ref up among the purchases, so it reads «حواله مصرف #۲».
- **The price** (`helpers/consumption.ts`):
  - `lastPurchasePrice` takes the newest goods purchase row naming the item in that warehouse, dated on or before the حواله; on the same day, the one saved later wins. It takes the row's unit price, without freight or VAT. Failing that, the opening unit cost, else 0.
  - `updateDraftLine` runs `withPickedPrice`: picking an item puts the price on the line, unlinking clears it, and a typed price is dropped. The price changes only when the item does, so an edited line keeps its saved price.
  - At save, `cleanConsumption` prices a linked line that has no price (one built outside the editor).
- **Checks** (`purchaseProblems`, then `consumptionProblems`):
  - no party is needed;
  - each filled line must be linked to an item and have a quantity, and its price may be zero;
  - the category must exist;
  - the warehouse must be enabled («انبار حواله غیرفعال است»);
  - **no item may go below zero.** An item's lines count together against its stock plus what the document being edited already took (`heldByDocument`, a new warehouse helper). The problem names the item with its stock and unit.
- **Posting:** expense category +cost and `inventory` −cost on the document's date, with nothing when the cost is zero. No linked payment: `savePurchase`'s linked-payment step moved into `payNow`, which a حواله skips. Stock goes out through `setDocumentStock(purchaseRef(...))`, so an edit returns what the document took and takes its lines again.
- **Defaults:** a new حواله starts in misc, booked to «ملزومات مصرفی» (`SUPPLIES_CATEGORY_ID` in `sections/categories.ts`). `withWarehouse` starts its lines over like goods, and `withFields` keeps the category only on a حواله (freight and VAT only on stock purchases).
- **UI touched so it compiles:** the kind's labels in `purchases/common.tsx` (`PURCHASE_KIND_LABELS`, `PURCHASE_LINES_TITLE`, `documentName`), `CostsCard` hidden without freight, `purchaseTotalStats` counting a حواله's rows, and `PurchaseView`'s VAT rate. «مصرف» isn't in the kind switch or the list filter yet.
- **Not yet (9d):** the screens; the list, its filter, chip and badge colour; `purchaseSettlement` (a party-less حواله would read as owing); the overview's latest documents and `useOpenRef` for a `consumption` ref.

**9d notes** (done 2026-12-10):
- **Kind switch and list:** «مصرف» is the fifth kind in `PURCHASE_KIND_OPTIONS`, so the editor's switch (five options, sharing the width on phones) and the list's filter (six, with «همه اسناد») both offer it. Its chip is teal (`KIND_CHIP`, next to the expense's violet). The list's party column shows its category, and «پرداخت‌شده» and «مانده بدهی» are empty (`—`); `purchaseSettlement` gives a حواله 0 and 0.
- **Header** (`PurchaseHeaderCard`): `ConsumptionFields` replaces the party and bill fields: «دسته هزینه» (`CategorySelect`, active categories plus the one picked; `ExpenseRow` now uses it too) and an optional «شرح» on `notes`. The number preview reads the kind's own series. `WarehouseField` calls it «انبار مبدأ» and shows the misc/raw switch.
- **Editor body:** no costs or settlement row. The save button and the stock confirmation read «ثبت حواله مصرف» (`documentName`), and `saveNote` says the stock of n items goes down.
- **Rows:** `GoodsLines` takes a حواله too, with `CONSUMPTION_TABLE` (the price column is «بهای آخرین خرید»). `GoodsRow fixedPrice` shows the price as a read-only result and moves Enter-adds-a-row to the quantity. `StockPicker`'s `onNewItem` is optional, so a حواله offers no «کالای جدید». On phones `GoodsCards kind="consumption"` shows the price in the strip without an input.
- **View:** `ConsumptionDetails` (category, description, date, source warehouse) and `ConsumptionSummary` («جمع سند» and a sentence saying the prices are the last purchase prices, and that the total left the warehouse's value for the category's expense) replace the purchase cards. No «ثبت پرداخت». `ViewLines` uses `consumptionViewColumns`. A row card's summary line leaves the price out when there is none.
- **Overview and links:** `recentRows` files a حواله under its `consumption` ref, unsigned, with the warehouse in the account column. `useOpenRef` opens a `consumption` ref as the purchase it is.

### What each document posts

| Document | Ledger lines | Stock |
|---|---|---|
| Sales invoice (from `saveInvoice`) | person +total, sales −total; received part: cash/bank +r, person −r | unchanged (`setInvoiceStock`) |
| Pre-invoice with «دریافتی» | cash/bank +r, person −r (an advance, بیعانه) | none |
| Purchase (stone/block/goods) | inventory +total, supplier −total; paid now: supplier +p, cash/bank −p | 'purchase' movements in |
| Expense | expense category +total, supplier or cash −total (paid now as above) | none |
| Receipt | cash/bank (or chequesReceived per cheque) +, person − | — |
| Payment | person +, cash/bank (or chequesIssued, or chequesReceived for an endorsed cheque) − | — |
| Cheque step | clear: bank +, chequesReceived −; bounce: person +, chequesReceived − (issued cheques mirror this) | — |
| Transfer between accounts | to +, from − | — |
| Opening balances (admin) | each account ±, opening ∓ | 'opening' movements |
| Consumption (حواله مصرف) | expense +cost, inventory −cost | 'consumption' movements out |

### Accounting store (`app/store/accounting/`, sliced like the warehouse store)

- `types/` (`index.ts` re-exports `ledger.ts`, `treasury.ts` and `navigation.ts`): the store type is an intersection of the slice types.
- `useAccounting.ts`: one `create()` that spreads the slices.
- `sections/`, each a `StateCreator`:
  - `ledger.ts`: entries and `postDocument`.
  - `treasury.ts`: `moneyAccounts` (seeded «صندوق اصلی», id '1'), add/update/deactivate (an account that has been used is never deleted), `transfers` and `saveTransfer`.
  - `categories.ts`: expense categories with a fixed-id seed: حقوق و دستمزد، اجاره، آب و برق و گاز، حمل و نقل، تعمیر و نگهداری، سوخت، پذیرایی، ملزومات مصرفی، سایر.
  - `purchases.ts`: `purchases` and `savePurchase(doc, id?) → SaveResult`, with the same shape as `saveInvoice`: validate first, then write.
  - `purchaseDraft.ts`: the editor's working doc and its line actions, including derive (area/volume/total).
  - `money.ts`: receipts and payments (`MoneyDoc`: person, date, instruments [cash | transfer | new cheque | endorse cheque], allocations [{ docId, amount }], notes) and `saveMoneyDoc`.
  - `cheques.ts`: `Cheque` (direction, sayadId, serial, bank, drawer, amount, dueDate, personId, status, an append-only `steps[]`) and `moveCheque(id, step)`. Only the moves valid for the current status are allowed.
  - `numbering.ts`: one counter per doc type; a blank number takes the next one, as invoices do.
  - `navigation.ts`: the active tab, each tab's view (`list | view | edit | create`), filters and page.
- `helpers/`:
  - `purchases.ts`: `purchaseProblems`, `purchaseLines`, `purchaseStock`.
  - `money.ts`, `cheques.ts`, `balances.ts`, `format.ts`.

### Links to the rest of the app

- **Warehouse** (Phase 3):
  - `setInvoiceStock` becomes `setDocumentStock(ref, changes)`, built on `restate`; the invoice call site keeps working.
  - `StockMovementRef.type` gains `'purchase' | 'opening' | 'consumption'`.
  - `StockCard` names the document and its number.
  - `ItemForm` hides `stock: true` fields when creating, and «اصلاح» renders only if `can('adjustStock')`.
- **Invoices:**
  - `saveInvoice` also calls `postDocument({ type: 'invoice', id }, invoiceLines(saved))`.
  - `InvoiceFormData` gains `receivedAccountId` (`''` means the default cash box), with a small account select next to «دریافتی».
  - The saved-invoice view gets «ثبت دریافت», which opens the receipt dialog with the customer and that invoice filled in.
- **Customers:**
  - A shared `PersonPicker` (`SuggestInput` over the customers) is used for suppliers and payees.
  - A new supplier is built with `customerFromBuyer`-style code, `accountRole: 'تامین‌کننده'`, ID optional (a supplier variant of `newCustomerProblems`).
- **Permissions:** `app/lib/permissions.ts` `Permission` gains `'adjustStock' | 'editAccountingDoc' | 'enterOpeningBalances'`.
- **Routing:**
  - an `ACCOUNTING = '/accounting'` constant;
  - a route in `app/routes.ts`;
  - the home card «حساب داری» in `HomeConst.tsx` points to it instead of `CARGO`.

## Page and design

The page uses the established look: the glass `PageHeader`, the scroll box with `pt-16 md:pt-20 lg:pt-24` (no sticky tabs), the cream tab track with a white bronze segment, gradient card title bars, floating rows with the segmented track header, the dark `TotalBar`, and the brand gold/bronze. In money is gold `#b7832a` and out money is blue `#3a6ea5` (both already validated).

- **خلاصه** (Overview):
  - Five KPI tiles: صندوق, بانک‌ها, چک‌های نزد ما, طلب از اشخاص, بدهی به اشخاص. They fade in staggered with `motion`.
  - «سررسید چک‌ها», the next 14 days in and out, with "N days left" badges.
  - This month's in/out bar chart (shadcn `chart`).
  - Quick action buttons: + خرید, + هزینه, + دریافت, + پرداخت.
  - Latest documents in a compact `DataTable`.
- **خرید و هزینه** (Purchases & expenses):
  - `ListHeader` with search, a segmented type filter, the existing `DateFilterPopover` and a «سند جدید» button.
  - The editor swaps in with `AnimatePresence`, as in the invoices tab. It has:
    - a type `SegmentedControl` (سنگ | کوپ | کالا و مواد | هزینه);
    - a header card (supplier, their number, date, target warehouse);
    - the items in `InvoiceTableCard` + `FloatingTable track`, with `STONE_COLUMNS` / `BLOCK_COLUMNS` reused and a goods/expense column set like the services table;
    - extra costs (freight);
    - the `TotalBar`;
    - a settlement card (paid now from an account, and the remainder owed).
  - Saving asks for confirmation because it changes stock.
  - New items: the line picker offers «کالای جدید», which opens the existing warehouse `ItemDialog` in create mode. A purchased block row creates its block item on save, because each block is unique.
- **دریافت و پرداخت** (Receipts & payments):
  - A list with a direction filter.
  - The dialog has a person, a date, and instrument rows, each picking cash, transfer or cheque with a segmented control.
  - It lists the person's open invoices or purchases with what remains on each, plus «تسویه خودکار» (oldest first). Whatever is left over stays علی‌الحساب (on account).
- **چک‌ها** (Cheques):
  - A list with a received/issued segmented filter, a status filter, coloured status `Badge`s and due chips.
  - The row dialog shows the details, a step timeline (staggered with `motion`), and only the actions valid now: واگذاری به بانک، وصول، برگشت، خرج، عودت.
- **صندوق و بانک** (Cash & banks):
  - A grid of account cards, each with its balance and last movement.
  - An account statement with a running balance, modelled on `StockCard`.
  - A transfer dialog and an add-account dialog.
- **Phones:**
  - `DataTable` cards and the existing mobile tab chips.
  - Forms in one column.
  - Purchase lines use the row-card pattern, reusing the generic `invoice/row-cards` pieces (`RowCard`, `NumberField`, `PriceStrip`) and generalising any piece that is invoice-bound rather than copying it.

### File layout (aim ≤ ~150 lines per file, one component per file)

```
app/components/page-tabs/      PageTabs.tsx, MobilePageTabs.tsx, AnimatedSections.tsx   (shared shell)
app/routes/accounting/index.tsx   thin: PageHeader + PageTabs + AnimatedSections
app/components/accounting/
  common.tsx                     ACCOUNTING_SECTIONS + icons
  shared/   PersonPicker, AccountSelect, MoneyAmount, DocTypeBadge, SettlementCard
  overview/ KpiTiles, KpiTile, DueCheques, MonthChart, QuickActions, RecentDocs
  purchases/ PurchasesSection, PurchasesList, columns, PurchaseEditor, PurchaseHeaderCard,
             lines/{StoneLines, BlockLines, GoodsLines, ExpenseLines, LineRow…}, PurchaseView
  money/    MoneySection, MoneyList, columns, MoneyDialog, InstrumentRow, AllocationList
  cheques/  ChequesSection, ChequesList, columns, ChequeDialog, ChequeTimeline, ChequeActions
  treasury/ TreasurySection, AccountCard, AccountDialog, AccountStatement, TransferDialog
app/store/accounting/  (as above)
app/lib/ledger.ts      restate()
```

The only new shadcn primitive is `chart`. It is added with the CLI, and the known quirks get cleaned up: restore `package.json`/`yarn.lock`, then add only `recharts`. Ask before adding any other primitive. Every new default export gets a line in `.design-sync/default-exports.ts`.

## Phase 0 outcome (approved 2026-11-20)

Canvas: https://claude.ai/artifact/RbCX6EAJepv8CBP9TXb5xs (18 artboards, desktop and phone). Build to it. Where it differs from the sections above, it wins:

- **Tabs:** desktop copies `receipt_issue/Tablist` (cream `#f6f1e7` track, equal tabs with icons), centred, `max-w` about 900px. Icons: LayoutDashboard, ShoppingCart, ArrowLeftRight, Banknote, Landmark. Phones copy `Tablist/mobile.tsx`.
- **Lists:** every list is `DataTable` with the segmented track header, floating rows and `TablePagination floating`. Phones use `DataTableCard` and the plain paginator. List headers are `ListHeader`. No visible scrollbars.
- **Colours:**
  - Gold `#b7832a` (in) and blue `#3a6ea5` (out) are **only** for amounts and the chart. As text they become `#7a531a` and `#2e5a88`.
  - Buttons, debt and settlement boxes, and dialog icons use bronze and cream: `#96733a`, `#f9f2e6`, `#5e4126`.
- **Units:** written in full words everywhere: «مترمربع», «مترمکعب», «سانتی‌متر».
- **Overview:** the 5 KPI tiles, then a strip of four buttons («خرید» filled bronze; هزینه، دریافت، پرداخت outlined with bronze icons), then due cheques and the 6-month chart, then the latest documents. It has no header dropdown, so `PageHeader` needs no change.
- **Purchases editor:** a type switch with four modes, sharing the header card, the settlement card, `TotalBar` and the confirmation. The header chip reads «شماره سند: خرید #۳۹ (خودکار)».
  - **Stone:** a warehouse select (main or secondary) and the stone columns with «بهای خرید».
  - **Block:** the warehouse is fixed to `block`. `BLOCK_COLUMNS` priced «بهای هر مترمکعب». Each row is a «کوپ جدید» with an automatic code. The totals show volume and weight.
  - **Goods:** a switch between misc and raw. Columns: کد، شرح کالا، واحد (from the item)، مقدار، بهای واحد، مبلغ کل.
  - **Expense:** no warehouse. The party and the bill number are optional. Columns: دسته هزینه، شرح، مبلغ. No freight or VAT. Without a party the expense must be paid in full now. It has its own number series (هزینه #n).
- **Receipts & payments:** the tab is a list (this month in/out, the unallocated total, two bronze «دریافت جدید / پرداخت جدید» buttons). The dialogs open from it.
  - The receipt dialog offers نقد / واریز / چک.
  - The payment dialog offers نقد / واریز / چک صادره / خرج چک. «خرج چک» picks a cheque «نزد ما», and its amount can't be edited.
  - Allocation fills itself oldest-first and stays editable. It has no «تسویه خودکار» button. The rest is علی‌الحساب.
  - On phones these are full-screen forms with a footer (summary and save) that stays on screen.
- **Cheques:** a list with a received/issued switch and the details: a dialog on desktop, a bottom `Sheet` on phones. The details show a timeline and only the actions valid now.
- **Cash & banks:**
  - Account cards, then a statement with a running balance, and a transfer.
  - The new-account dialog has a cash box / bank switch; the bank; the branch (optional); a display name; the account number; the card number (optional); and the IBAN (optional).
  - It has **no balance field**: balances come only from opening balances and documents.

## Phases (each one is a separate step the user reviews and approves)

0. **Mockups.** A Design canvas with the overview, purchase editor, receipt dialog, cheque list/timeline and cash & banks. The user picks and adjusts before any UI code.
1. **Shared tab shell.**
   - Build `page-tabs/`, then move receipts and warehouse onto it as two small diffs (settings only if the user wants; its track differs slightly).
   - Add the accounting route, the constant, the home card and five empty sections.
2. **Store foundations.**
   - Types, the ledger with `postDocument`, treasury, categories, numbering, navigation.
   - `restate` and the new permissions.
   - No UI.
3. **Warehouse rule.**
   - `setDocumentStock`.
   - Stock hidden on create.
   - «اصلاح» behind `can('adjustStock')`.
   - The new ref types and the stock-card labels.
4. **Purchases & expenses** tab: list, editor (4 types), view; posts stock and ledger; supplier auto-create. Decided in this phase: whether a purchase updates the item's `purchasePrice` (the last price).
5. **Cash & banks** tab: accounts, statement, transfers.
6. **Receipts & payments.**
   - Sales and pre-invoices post to the ledger, and «دریافتی» gets its account select.
   - Allocations.
   - «ثبت دریافت» on the saved-invoice view.
   - **A purchase's «پرداخت همین الان» becomes a linked payment** (user's choice, 2026-11-30), the mirror of «دریافتی» becoming a linked receipt:
     - Saving a purchase with a paid amount creates a payment document matched to that purchase. Editing the purchase updates it, and setting the amount to 0 empties it (documents are never deleted).
     - It shows in the payments list tagged «از خرید #n» and opens the purchase. It is changed only through the purchase.
     - The ledger effect is unchanged: the paid lines move from the purchase's ref to the payment's ref.
     - Later, the purchase's settlement card may offer a cheque as well.
     - Build it with the invoice «دریافتی» change, since both work the same way.
7. **Cheques**: received and issued, registered inside receipts and payments, the step actions, the due list.
8. **Overview**: KPI tiles, due cheques, chart, quick actions, recent docs.
9. **Opening balances and حواله مصرف** (consumption from misc/raw).
   - Opening balances: a one-time form for the highest access level, with the starting stock per item, cash box and bank balances, what each person owes or is owed, and the cheques in hand or issued.
   - Until this phase lands, admins can still enter starting stock through «اصلاح».

After each phase:
- update this file's status line,
- update CLAUDE.md (turn the «Accounting (in progress)» pointer into a real section),
- update the `accounting-design` memory,
- run `graphify update .`.

## Verification

- `yarn typecheck` after every phase. Format-check only the touched files: `yarn prettier --check --end-of-line auto <files>`.
- A vite-node script against the real stores (as for the stock log) that checks:
  - every document's entries sum to 0;
  - each account's balance equals the sum of its entries after save → edit → re-save;
  - each item's stock equals the sum of its movements;
  - editing a purchase returns its stock and takes it again;
  - a bounced cheque restores the person's balance;
  - a sales invoice with «دریافتی» moves the cash box.
- `yarn dev` (http://localhost:5173), click through:
  1. A purchase raises stock, and the stock card shows «خرید #n».
  2. A receipt with a cheque lowers the customer's balance, and clearing it raises the bank.
  3. The overview tiles match the statements.
  4. Repeat at phone width.
- `yarn build` once at the end of Phase 1 and Phase 8 (the chart is client-only, so check SSR).
