# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Rock Fact" (package `rock-fact`): a Persian (Farsi), RTL accounting front end for a stone business. It covers stone and block (کوپ) invoices with a saved-invoice list, printable receipts, customers, multi-warehouse stock and company settings. It is a React Router 7 framework-mode app (SSR on) built with React 19, Tailwind v4, shadcn/ui (Radix) and Zustand. There is **no backend yet**: no loaders or actions, no persistence, so a reload loses everything. All data lives in in-memory Zustand stores. `app/dummy_data/stones.json` seeds the main warehouse (`store/warehouse/sections/stones.ts`).

## Commands

The package manager is **yarn** (only `yarn.lock` is committed). The `Dockerfile` still runs `npm ci` and copies a `package-lock.json` that doesn't exist, so a Docker build fails until that is fixed.

```bash
yarn dev            # dev server with HMR, http://localhost:5173
yarn build          # react-router build -> build/client, build/server
yarn start          # serve the production build
yarn typecheck      # react-router typegen && tsc  (the only static check)
yarn format         # prettier --write app/**
yarn format:check
```

There is no test runner and no linter. Use `yarn typecheck` to verify changes. `react-router build` prints "Error when using sourcemap…" warnings for `ui/field.tsx`, `ui/separator.tsx` and `ui/switch.tsx`. These are harmless.

On a Windows checkout with `core.autocrlf=true`, git writes CRLF line endings while `.prettierrc` sets `endOfLine: lf`, so `yarn format:check` flags every file. To check formatting there, run `yarn prettier --check --end-of-line auto <files>`. Don't run `yarn format` to clear the warnings: it rewrites the line endings of every file.

## Architecture

- **Routing** is configured in `app/routes.ts`, not by file-system routes. Path strings live in `app/routes/constants.ts`, and some of them (CARGO, REPORTS, …) have no route yet. `app/root.tsx` renders the global `Header`, an `<Outlet />` and the sonner `Toaster`. Route modules are thin and compose components from `app/components/<feature>/`.
- **State** uses Zustand stores under `app/store/`. Page-level components take no props and read stores directly. Large stores are **sliced**: each `sections/*.ts` file is a `StateCreator` spread into one `create()`, and the combined type is an intersection in `types.ts`. Both `settings/useSettingStore.ts` and `warehouse/useWarehouse.ts` work this way. To add an area, add a slice and extend the store type.

### Invoices

- There are two invoice kinds (`InvoiceKind = 'stone' | 'block'` in `store/types.ts`). Each kind has a store factory that is instantiated twice: a **draft** for the creation tab (`useInvoiceStore`, `useBlockInvoiceStore`) and an **editor** for a saved invoice opened from the list (`stoneInvoiceEditor`, `blockInvoiceEditor`).
- `store/invoiceFormSlice.ts` holds what both kinds share: header fields, notes, services, discount/tax/received. It takes a `withTotals` callback, so each kind recomputes its own totals (`computeTotals` / `computeBlockTotals` in `store/helper.ts`) whenever a money field changes. VAT is on the items and services **after** the discount (the accountants' rule); `invoiceTax` in `store/helper.ts` is the one place that computes it. Each kind's store adds `items`, its own `updateItem` (stone: area = w×l×qty; block: volume via `calcBlockVolume`, priced per m³), `getInvoiceData`, `loadInvoice` and `resetInvoice`.
- `store/useInvoiceForm.ts` decides which store a component edits. `InvoiceStoreContext` carries an `InvoiceStoreKey` (`{ kind, mode }`, default stone/draft). Shared cards (`components/invoice/*`) read through `useInvoiceForm(selector)`. Kind-specific tables use `useStoneInvoice` / `useBlockInvoice`. Never import a store directly into a shared invoice card, or the editor view will edit the draft. `readInvoice`, `loadInvoice` and `resetInvoice` act on a key from outside React.
- `components/invoice/index.tsx` (`InvoiceBody`) composes the cards. Its `itemsTable` prop swaps the stone `Table` for `invoice/block/BlockTable`.
- **Saved invoices** live in `store/invoices/useInvoicesStore.ts`. `saveInvoice(snapshot, id?)` validates with `invoiceProblems` and the accounting store's `invoiceMoneyProblems`, assigns the next number from the numbering settings when the number field is blank, and strips blank rows (`finalizeInvoice`). The store also holds the list tab's view (`list | view | edit`), filters and page. Every saved invoice stays editable, and **no invoice is ever deleted**. Editing a `فاکتور فروش` (sales invoice) needs `canEditInvoice`, which asks `can('editSalesInvoice')` in `lib/permissions.ts`. That allows everyone until users and access levels exist, and then only the highest level. `components/invoices/useInvoiceSaver.tsx` wraps saving with the error dialog, and with a confirmation whenever the save changes stock (the draft or the saved invoice is a sales invoice).
- **Buyer and customers**: every saved invoice belongs to a customer (`customerId`), and its buyer fields keep a copy of the details as typed. While the user writes, `invoice/BuyerInput` (name) and `invoice/NationalIdInput` (national ID or economic code) suggest active customers. Picking one calls `pickCustomer`, which links them and copies their details. Leaving either field with an exact match also links, but keeps a typed phone and address (`findCustomerByName`, where `normalizeName` folds ي/ی, ك/ک, half-spaces and spacing; `findCustomerByNationalId`). Editing the name (`setBuyer`) unlinks and clears the national ID, which is read-only while linked. On save, `resolveBuyer` (`store/invoices/helpers.ts`) handles an unlinked buyer:
  - `findCustomerForBuyer` links an existing customer, inactive ones included, by ID first, then by exact name, skipping a customer whose ID differs. Several matches refuse the save.
  - Otherwise `customerFromBuyer` builds a new customer. It must pass the customer form's own rules in `store/customers/validate.ts` (`newCustomerProblems`). Those rules require a national ID or economic code, on `/customers` too.
  - Every check runs before anything is written. `saveInvoice` then adds the customer, and `useInvoiceSaver` toasts it.

  A customer named on a saved invoice, purchase, receipt or payment, or in the opening balances, can't be deleted (`CustomerForm`).
- **Invoices and money**: after writing, `saveInvoice` calls the accounting store's `postInvoice`. A sales invoice charges its customer in the ledger (person + total, sales − total; `invoiceTotal` in `invoices/helpers.ts`); a pre-invoice charges nothing. «دریافتی» goes into `receivedAccountId` ('' means the main cash box), picked beside it in `InvoiceSummary` («به صندوق یا حساب»), and becomes the invoice's linked receipt: it settles the invoice, and on a pre-invoice it is an advance on account until the pre-invoice becomes a sales invoice. Receipts that settle an invoice keep it from dropping below what they settled, changing customer, or becoming a pre-invoice.
  - A saved sales invoice (`InvoiceDetails`) shows «تسویه فاکتور»: the receipts that settled it (`accounting/money/SettlementList`) and what is left (`invoiceSettlement`). While it owes, «ثبت دریافت» opens the receipt form for its customer with what is left, paying this invoice first.
- Invoice rows pick stock from the warehouse store: `selectInvoiceStones` (main warehouse only) and `selectInvoiceBlocks` (empty while the block warehouse is disabled). A picked row keeps the item's id in `stockId`. Every save calls the warehouse's `setDocumentStock({ type: 'invoice', id }, changes)`, with `stockSales(invoice)` for a sales invoice (stone rows take pieces from `main`, block rows m³ from `block`, as negative changes, positive amounts only) and `[]` for a pre-invoice. It reads what the invoice holds from its movements. If that differs, it returns all of it and takes the rows again, so a removed row, a lower quantity or a changed type gives stock back.

### Warehouse

- `/warehouse` has five warehouses (`WarehouseId`): `main` and `secondary` (stone, transfers between them merge by code), `block`, `misc` and `raw`. `main` can never be disabled. The others can be switched off through `enabled`, and `WarehouseGate` hides a disabled warehouse's content without deleting its items.
- One `editor` slice (`closed | view | edit | create`) drives the item dialog for whichever warehouse is on screen. Each warehouse's dialog is its own component: `StoneItemDialog`, `MiscItemDialog` and `RawItemDialog` (blocks use `ItemDialog` directly). They take `prefill` and `onCreated` (`NewItemProps`), so another page can open the form to create an item and get its id back. A purchase row's «کالای جدید» works this way.
- Misc and raw items have a required `code` and `unit`; purchase rows pick goods by code and show the unit.
- **Stock log**: the `movements` slice is an append-only list of `StockMovement`s (the کاردکس, or stock card), modelled on the future database table. An item's quantity (a block's volume) is a cached balance. Any action that changes it must append matching movements (`makeMovement` in `helpers.ts`) in the **same** `set()`, and must never edit or delete a movement.
  - **Stock changes only through documents.** `add*` starts every item at zero and logs nothing; the create form hides the `stock: true` field. `update*` keeps the stored stock.
  - `setDocumentStock(ref, changes)` is the one way a document moves stock. `ref` is a `StockDocumentRef` (`invoice | purchase | opening | consumption`), and each `StockChange` is signed (+ in, − out). It is built on `lib/ledger.ts` `restate`: when the document's per-item totals change, it logs a 'reversal' per item the document held, then one movement per change under the document's reason (`sale`, `purchase`, `opening`, `consumption`). All carry the `ref`, and the stock card names the document and its number (only invoices have numbers so far).
  - `transferStone` logs an out/in pair. `adjustStock` logs an 'adjustment' with a required reason, and needs `can('adjustStock')`: the edit form's «اصلاح» button renders only then, and it unlocks the stock field with a required reason box. Saving calls `update*` and then, if the stock changed, `adjustStock`.
  - Deleting an item leaves its movements. A full transfer keeps the source row at zero. The item dialog's view has two tabs: مشخصات (details) and کاردکس (`StockCard`: the item's movements with a running balance).

### Tabbed pages and tables

- **Tabbed pages** (receipt issue at `/issue_receipt`, warehouse, accounting) share the shell in `components/page-tabs/`. Each page has:
  - a `*_SECTIONS` array in its `common.tsx`, turned into `PageTab`s (`{ id, title, icon, badge?, muted? }`);
  - a store holding the active tab;
  - a route that renders `PageTabs` (desktop track, which switches itself to `MobilePageTabs` on phones; `className` boxes the desktop track) and `AnimatedSections`, which maps ids to `SECTION_COMPONENTS` and slides between them with `motion`.

  The warehouse marks a disabled warehouse through `badge`/`muted`. The receipt-issue tabs are `invoice` (stone draft), `block` (block draft, wrapped in `InvoiceStoreContext`) and `list` (`InvoicesSection`: list, detail or editor). Settings still has its own `settings/Tablist`, whose track differs.
- **Lists** (customers, warehouse, invoices) use the generic `components/data-table/DataTable`. Each feature defines `DataTableColumn<T>[]` in its own `columns.tsx`. The `mobile` role on each column places its value on the stacked card that replaces the table on phones.
- Their card header is `data-table/ListHeader` (title, count, search, `ListFilter[]`, optional add button). Below `md` the filters move into `FilterSheet`, a bottom sheet, with chips for the active ones. A filter's first option means "all".
- The date filter is shared, and every list gets one. `data-table/useDateFilter(value, onChange, { label?, wholePeriods? })` returns today, the range it lets through and the `ListFilter` (presets plus a custom range, from `data-table/DateFilter.tsx`), and `inDateRange(date, range)` tests one Jalali date against that range. `label` names the date it filters on («سررسید»); `wholePeriods` runs «این هفته» and «این ماه» to their end, for dates that lie ahead (`presetRange(preset, now, whole)`). An empty list shows `data-table/ListEmpty` (icon, title, optional hint).
- Confirmation and error dialogs across features reuse `components/warehouse/Alert.tsx` (`variant`, `onConfirm`). Every delete asks for confirmation first with a `warning` Alert, as `warehouse/ItemDialog.tsx` and `customers/CustomerForm.tsx` do.

### Printing and platform

- **Printing**: `components/receipts/{sales,delivery,request}` render paginated A4/A5 pages (`receipt-page receipt-page-a4|a5`) inside a `.print-receipt` wrapper. `receipts/dialogs/receiptOutputDialog.tsx` clones that node, injects a temporary `@media print` stylesheet and calls `window.print()`. Pagination helpers are in `app/helper/helper.tsx` (`receiptPager`, `salesReceiptPager`, which lets services share the last items page).
- **Client-only code**: SSR is on, so browser-only libraries go in `*.client.tsx` files and load via `React.lazy`. `invoice/PersianDatePicker.client.tsx` is an example.
- `components/ui/` is shadcn (new-york style, config in `components.json`). Add primitives with the shadcn CLI rather than by hand.

## Persian / RTL conventions

- The document is `lang="en"` with no global direction. Apply `dir="rtl"` on each page or container, including `DialogContent`.
- Numbers show Persian digits. Amounts are in Rial with `٬` separators. Use the helpers in `app/lib/utils.ts`: `convertToPersianDigits`, `convertToEnDigits` (normalize input before `parseFloat`), `formatRialAmount`, `persianNumberToText`/`numberToWords`, and `cleanTrailingZeros`. Store fields for numeric inputs are **strings**.
  - The decimal separator is «/». `convertToPersianDigits` turns a «.» into «/» only between two digits («۲/۵»), so whole sentences can go through it and keep their full stops. A numeric field shows what is being typed with `toPersianNumberInput`, which turns every «.» into «/», a trailing one included («۲/»).
- Dates are Jalali (`date-fns-jalali`, `@hassanmojab/react-modern-calendar-datepicker`).
- Fonts: Samim is the body font. Use `font-vazirmatn` for printed receipts and invoices.

## Styling

- Tailwind v4 is configured in CSS only (`app/app.css`: `@theme`, `@utility`). There is no `tailwind.config`.
- The theme **remaps `slate-*` and `gray-*` to warm tones** and adds a gold/bronze `brand-*` scale (and utilities such as `bg-gold-gradient`). Existing `slate-*` classes are intentionally beige/brown, not blue.
- `--destructive-foreground` is white, so `variant="destructive"` buttons get white text and icons (lucide strokes use `currentColor`). Don't add `text-white`/`stroke-white` per button.
- Tailwind v4 buttons use the default arrow cursor, so every clickable control needs `hover:cursor-pointer`. The shared dialog close button in `ui/dialog.tsx` has it.
- Prettier: single quotes, semicolons, `trailingComma: es5`, width 80, LF line endings.

## Build tooling

- `vite.config.ts` runs `babel-plugin-react-compiler` through `vite-plugin-babel` on all JS/TS. Manual `memo`/`useMemo` is usually unnecessary, and code must follow the Rules of React or the compiler skips it.
- Import alias: `~/*` → `app/*`.

## Project memory (`.claude/memory/`)

The project's working notes travel with the repo, because the work moves between machines and the per-user memory folder doesn't. At the start of a session, read `.claude/memory/MEMORY.md` (the index) and then the notes that matter for the task. Several hold the user's standing preferences: `review-diffs-before-writing`, `units-written-out` and `prefer-shadcn-components`. Save new memories there too, in the same format: one fact per file with frontmatter, and a one-line pointer in `MEMORY.md`.

## Accounting (in progress)

Read `.claude/plans/accounting-page.md` before working on the accounting page. It holds the agreed design, the architecture and the phase order, its status line says which phase is next, and its "Phase 0 outcome" section links the approved design canvas.

- `/accounting` (`ACCOUNTING` in `routes/constants.ts`, linked from the home card «حساب داری») is a tabbed page on the `page-tabs/` shell. Its tabs, defined by `ACCOUNTING_SECTIONS` in `components/accounting/common.tsx`, are `overview`, `purchases`, `money`, `cheques` and `treasury`. The desktop track is centred and capped at 900px.
- Each tab's section is `components/accounting/<tab>/<Tab>Section.tsx`. All five are built; `shared/SectionPlaceholder` is left for tabs still to come.
- `store/accounting/` is sliced like the warehouse store. Its types are in `types/`, with `index.ts` re-exporting `ledger`, `treasury`, `navigation`, `purchases`, `money`, `cheques` and `opening`. It has ten slices.
  - **Ledger** (`entries`, `postDocument(ref, date, lines)`). The money ledger is append-only, like the stock log:
    - Each entry is a signed `delta` on a `LedgerAccount`: `money`, `person`, `expense`, `inventory`, `chequesReceived`, `chequesIssued`, `sales` or `opening`.
    - Each entry carries a `DocRef`, the document's Jalali `date` and a `reversal` flag.
    - A document's lines must sum to zero, or nothing is written.
    - Re-posting a document goes through `restate` (`lib/ledger.ts`): it reverses what the document held, per account and date, then appends the new lines. Entries are never edited or deleted.
    - A document this store saves builds its entries with `helpers/ledger.ts` `entriesToPost` and writes them in the **same** `set()` as the document and its number (see `saveTransfer`).
  - **Treasury**: `moneyAccounts`, a cash box or bank whose `kind` is fixed once created, saved through `saveMoneyAccount(draft, id?)`, which checks first (`moneyAccountProblems`). `DEFAULT_CASH_ID` «صندوق اصلی» can't be deactivated, an account holding money can't either, and accounts are never deleted. Also `transfers` and `saveTransfer(draft, id?)`; editing a transfer needs `can('editAccountingDoc')`.
  - **Expense categories**: a fixed-id seed; `normalizeName` refuses duplicates.
  - **Numbering**: `counters` per `NumberSeries`, always automatic (`takeNumber`).
  - **Navigation**: `activeTab`, and per tab `views` (`list | view | edit | create`), `filters` (search and date so far) and `pages`, plus `statementAccountId`.
  - **Purchases**: `purchases` and `savePurchase(draft, id?)`. A `PurchaseDraft` is one of five kinds: `stone` (main or secondary), `block`, `goods` (misc or raw), `expense` or `consumption` (a حواله مصرف, below). Expenses and consumptions have their own number series (`numberSeries`). Saving works like `saveInvoice`:
    - It runs every check first (`helpers/purchases.ts` `purchaseProblems`, then `helpers/suppliers.ts` `resolveSupplier`), so a refused save writes nothing.
    - Then it writes:
      - a new supplier (role تامین‌کننده, no ID needed);
      - a block purchase's blocks (`addBlock` with codes «ک-n», and an edit updates their details);
      - the document, its number and its ledger entries (`helpers/purchasePosting.ts`), and its «پرداخت همین الان» as its linked payment, in one `set()`. An expense without a party has no one to pay, so it pays itself from the money account and gets no linked payment;
      - its stock, through `setDocumentStock({ type: 'purchase', id })` (`purchaseRef`).
    - Line math and totals are in `helpers/purchaseLines.ts`. VAT is a percentage of the items, and freight and VAT are part of the inventory cost. A purchase never changes an item's own `purchasePrice`. An edit needs `can('editAccountingDoc')` and keeps the kind and number.
    - A customer named on a purchase can't be deleted.
    - **حواله مصرف** (`kind: 'consumption'`, rules in `helpers/consumption.ts`): goods leaving misc or raw for the company's own use. It has goods lines, one expense `categoryId` (new ones start at «ملزومات مصرفی», `SUPPLIES_CATEGORY_ID`), and no party, bill or payment (`cleanConsumption` blanks them). Its ledger entries and stock movements are filed under `{ type: 'consumption', id }` (`purchaseRef`), though the document is kept in `purchases`. It posts the expense category +cost and `inventory` −cost, takes its goods out under the 'consumption' reason, and can't take more than an item holds (`consumptionProblems`; an edit counts what it already took, `heldByDocument`).
      - Each line's price is the item's last purchase price, never typed: `lastPurchasePrice` (the newest goods purchase row of that warehouse dated on or before the document, without freight or VAT; else the opening unit cost; else 0). `updateDraftLine` puts it on the line when the item is picked (`withPickedPrice`), and an edit keeps it.
  - **Purchase draft**: the editor's working document (`draft`, `draftTouched`), built by `helpers/purchaseDraft.ts`.
    - «سند جدید» calls `startDraft` (a stone purchase dated today; `startDraft(kind)` starts another kind, as the overview's «هزینه» does), and «ویرایش» calls `loadDraft`.
    - Changing the kind or the warehouse starts the rows over. The editor asks first when rows are filled in.
    - Save through `settledDraft(draft)`: an expense without a party is paid in full.
  - **Receipts and payments** (`moneyDocs`, types in `types/money.ts`). A `MoneyDoc` is a receipt or a payment with one person (already in the people list), instruments (`cash` into or out of a cash box, `transfer` through a bank account, and cheques: a receipt's `cheque`, a payment's `issuedCheque` drawn on a bank account or `endorsedCheque` passing on a cheque «نزد ما»; `DIRECTION_METHODS`) and allocations to the documents it settles (`SettledDocRef`): a receipt settles the person's sales invoices, a payment their purchases and expenses, and either one their opening balance («مانده افتتاحیه», `{ type: 'opening', id: personId }`). Whatever isn't allocated stays علی‌الحساب, on the person's account.
    - `saveMoneyDoc(draft, id?)` checks first (`helpers/money.ts` `moneyDocProblems`, and `helpers/chequeDocs.ts` `chequeLineProblems` for the cheque lines), then writes the document, its number (receipt or payment series), its cheques (`writeCheques`) and its ledger lines in one `set()`: a receipt puts each instrument's amount into its account (a cheque into `chequesReceived`) and takes the total off the person's balance; a payment mirrors that (`chequesIssued` for an issued cheque, out of `chequesReceived` for a passed-on one).
    - A **linked** document has a `source` (`SourceRef`): an invoice's «دریافتی» or a purchase's «پرداخت همین الان» (`writeLinkedDoc`). It settles its source as far as other documents left it open, changes only through its source, and is emptied, never deleted, when the amount is cleared.
    - `helpers/allocations.ts`: `allocatedTo`, `settleableDocs` (what a person can settle, oldest first, with what each still owes), `autoAllocate` (oldest first, or a given document first) and `settledDocProblems` (an invoice or purchase that others settle can't drop below them, change person or stop owing). For showing settlement: `settlingDocs` (the receipts or payments on one document), `purchaseSettlement` (paid and owed; an expense without a party pays itself) and `invoiceSettlement`.
  - **Cheques** (`cheques`, types in `types/cheques.ts`). Each received or issued cheque is a record (details, person, `origin` receipt, payment or the opening, `spentBy`, append-only `steps`), written by its document's save; its line there holds `chequeId`. `helpers/cheques.ts` `chequeStatus` works out where it stands (نزد ما، نزد بانک، وصول شد، برگشتی، خرج شد، عودت شد; issued: صادر شده، پاس شد …) and `chequeMoves` what may happen next.
    - `moveCheque(id, draft)` adds a step (deposit, clear, bounce, return) after `chequeMoveProblems`, posting it under `{ type: 'chequeStep', id: step.id }` (`chequeStepLines`). `undoChequeStep(id)` (`can('editAccountingDoc')`) marks the last step `undoneAt` and reverses its lines.
    - A bounce, or a received cheque returned from our hands, reopens what it paid: `releaseAllocations` takes its amount off its document's allocations (on account first, then the newest document) and the step keeps `released` for undo. Its amount no longer counts in the document (`lostChequesTotal`, which `unallocated` and `onAccountTotal` take).
    - Once a cheque has moved or been passed on, its line in the receipt or payment is locked: amount, details and person.
  - **Opening balances** (`opening`, types in `types/opening.ts`): one document, `{ type: 'opening', id: 'opening' }`, holding where the company stood on the day it started: cash and bank balances, what each person owed (+) or was owed (−), warehouse stock with an optional unit cost, and cheques in hand or issued. `saveOpening(draft)` needs `can('enterOpeningBalances')`.
    - It cleans the draft (`helpers/opening.ts` `cleanOpening`; amounts through `helpers/ledger.ts` `cleanAmount`, cheque numbers through `digitsOnly`) and checks everything first (`openingProblems`, `helpers/openingCheques.ts` `openingChequeProblems`, and its settled balances).
    - Then it writes the opening, its cheques (`writeOpeningCheques`, `origin` the opening) and its ledger lines (`openingLedgerLines`, the `opening` account taking the other side) in one `set()`, and its stock through `setDocumentStock({ type: 'opening', id: 'opening' })`. A correction restates both, like any document.
    - A person's opening balance is settleable (`settleableDocs` lists it by the opening date) and, once settled, can't drop below what settled it. An opening cheque with history stays in it, and one that has moved can't change. An opening cheque moves like any other (`moveCheque` dates it from the opening day); its bounce has no allocations to reopen.
    - A person named in it can't be deleted (`openingNames` in `CustomerForm`).
    - Its form is the «افتتاحیه» section in `/settings`, in `components/settings/sections/opening/`. The form edits the store's `openingDraft` (`setOpeningDraft`; `null` means no unsaved changes), so it outlives a settings tab switch, and saving clears it. `useOpeningForm` reads it, or else the saved opening (`draftOf`), or else `emptyOpening(today)`; `useOpeningSaver` asks before saving. Each card is a `FormCard`. Cheque lines reuse the money form's `ChequeFields` and `ChequeSummary`. Without the permission, the cards sit in a disabled `fieldset`.
- The purchases editor is `components/accounting/purchases/editor/`. Its cards read the draft from the store and take no props, except the saved document when editing.
  - Each kind's rows are a table in `editor/lines/`. Stone and block reuse the invoice column sets.
  - Stone and goods rows link to warehouse items through `StockPicker`, using the rules in `lines/stockLink.ts`. Its `onNewItem` («کالای جدید») is optional.
  - On phones each table renders its cards from `purchases/cards/`. These are built on the invoice `row-cards` pieces, with `IdentityFrame` holding the `StockPicker` fields. The same cards are read-only without `edit`.
  - A حواله مصرف reuses the goods rows: `GoodsLines` with `CONSUMPTION_TABLE`, `GoodsRow fixedPrice` (the price is a read-only result) and `GoodsCards kind="consumption"`, without «کالای جدید». `ConsumptionFields` («دسته هزینه» through `CategorySelect`, and «شرح») replaces the party and bill fields, and it has no costs or settlement cards.
  - A saved document opens in `purchases/view/PurchaseView`, laid out like a saved invoice. Its header, fields and money rows are the shared `components/record-view/` pieces, which the invoice page uses too. With a party, it lists the payments that settled it (`money/SettlementList`), and «ثبت پرداخت» opens a payment for what is still owed. The list's «پرداخت‌شده» / «مانده بدهی» and the editor's settlement box count those payments too. A حواله مصرف shows `view/ConsumptionDetails` and `ConsumptionSummary` instead, and its paid columns stay empty.
  - Form pieces other tabs will reuse are in `components/accounting/shared/`: `FormCard` (`icon` before the title, `aside` in the title bar, `bodyClassName` for the overview's cream lists), `FormField` («(اختیاری)» stays on the label line), `AccountSelect`, `PersonPicker` and `formatRials`.
  - Jalali dates are entered with `invoice/DateInput`. On desktop its calendar opens beside the field, so the card holding it needs `relative z-9` to open over the cards below (as `InvoiceInfo` and `PurchaseHeaderCard` do). Inside a dialog, pass `inDialog`: the calendar then opens in a dialog of its own, as it always does on phones, since the dialog would clip it.
  - A React Aria popover (`ui/popover`, e.g. `SuggestInput`'s list) is portalled to `<body>`, outside a Radix dialog. `ui/popover` adds `pointer-events-auto` and `SuggestInput` keeps its list's wheel and touchmove events from Radix's scroll lock, so these lists work inside dialogs.
- The صندوق و بانک tab is `components/accounting/treasury/`: a card per account (`AccountsPanel`, `AccountCard`), the picked account's statement (`AccountStatement`, a `DataTable` whose rows come from `useStatementRows`), and `AccountDialog` and `TransferDialog`, both on `shared/FormDialog`. `shared/documents.ts` `documentTitle` names any ledger document («خرید #۱۲», «انتقال #۴»). Amounts in and out use `text-money-in` / `text-money-out` (`shared/MoneyAmount` shows a signed one), and otherwise only the receipt and payment chips.
- The دریافت و پرداخت tab is `components/accounting/money/`: `MoneyTiles` (this month's receipts and payments, customers' money on account; each a `shared/StatTile`), `MoneyList` (rows from `useMoneyRows`, filtered by direction, date and search) and `MoneyDialog`, the receipt and payment form for a new document or a row entered on the tab.
  - The form's state is `dialog/useMoneyForm`: the allocation fills itself oldest first (`autoAllocate`) until a share is typed, and picking another person starts it again. Its wording per direction is `dialog/texts.ts`; its pieces are `InstrumentCard`/`InstrumentList`, `AllocationList`, `MoneySummary` and `PersonBalance`.
  - Each instrument card offers its direction's methods. A cheque line shows `dialog/ChequeFields` (a received cheque's bank through `shared/BankInput`), and «خرج چک» shows `dialog/ChequePicker`, a Select over the cheques «نزد ما» whose trigger becomes the picked cheque's box. `dialog/ChequeSummary` is one cheque in a box with its `cheques/common` `ChequeStatusBadge`, built of spans so it fits in a button.
  - A line whose cheque has moved (`hasMoved`) is locked: it shows the box, has no switch, and the person turns read-only. A line whose cheque has any history (`hasHistory`) can't be removed. Bounced or returned cheques (`lost`) are left out of what the allocations can use.
  - It is a `shared/FormDialog` with `badge` (the number), `summary` (the dark totals strip above the buttons), `fullScreenOnPhone`, and `focusFields` off when the person is already filled in. `AccountSelect kind` limits it to cash boxes or bank accounts, and `PersonPicker allowNew={false}` since a receipt or payment needs someone already in the people list.
  - Open it through `money/useMoneyDialog` (`openNew(direction, prefill?)`, `openDoc(doc)`, and the `dialog` to render once): the money tab, the cash and bank statement, the saved invoice and the purchase view all do. A `MoneyPrefill` starts it from the document it settles.
- The چک‌ها tab is `components/accounting/cheques/`: `ChequesList` (rows from `useChequeRows`, columns from `chequeColumns(direction, phone)`) and `ChequeDialog`, a dialog from md up and a bottom `Sheet` on phones, holding `ChequeFacts` and `ChequeTimeline` (built by `timeline.ts` `chequeTimeline`).
  - The list shows one direction at a time (`filters.cheques.type`, `received` or `issued`). Its switch is `ListHeader`'s `titleAction`, so it stays on screen on phones. `filters.status` is its status filter, and its date filter is on the due date (whole periods). The cheques still waiting (`isAwaiting`) come first, soonest due first, with a `DueBadge` from `lib/jalali` `daysUntil`.
  - Below the timeline, `ChequeActions` offers the moves `chequeMoves` allows (texts in `moves.ts`). A move opens `ChequeMoveForm` in place of the buttons: the date, the account where the move picks one (`movePicks`), a note and what it will do (`moveEffect`); saving calls `moveCheque` and toasts with `shared/documents` `STEP_TITLES`. «لغو آخرین مرحله» (`can('editAccountingDoc')`) asks with a warning Alert, then calls `undoChequeStep`. A spent cheque only says which payment to take it off.
  - The open cheque is `views.cheques` (`{ mode: 'view', id }`): set it, with `setActiveTab('cheques')`, to open a cheque from elsewhere. The cash and bank statement and the overview do this (`findChequeStep` finds the cheque from a move's step id).
- The خلاصه tab is `components/accounting/overview/`, built as the `Main` and `Phone` artboards show it:
  - `KpiTiles`: five `shared/StatTile`s with a `glyph` (cash, banks, cheques in hand, owed to us, owed by us; `personTotals` also counts `debtors` and `creditors`). Phones lead with a dark cash-plus-banks tile.
  - `QuickActions`: «خرید» and «هزینه» start a draft and open the purchases editor, asking first if an open editor has changes; «دریافت» and «پرداخت» open the money form.
  - `DueCheques`: the cheques still waiting that fall due within 14 days, overdue included, rows from `DueChequeRow` with `DueBadge long` («n روز مانده»).
  - `MoneyFlow`: six Jalali months of `moneyInOut` (`useMonthFlows`) as paired bars. The chart is `MonthChart.client.tsx`, lazy, on the shadcn `ui/chart` (recharts, with its peer `react-is`; `vite.config.ts` pre-bundles recharts because only the lazy chart imports it). Its colours are `--color-chart-in` / `--color-chart-out` (`bg-chart-in`, `flowSeries.ts`). An sr-only table carries the figures. Phones show this month's `MonthBars`.
  - `RecentDocs`: the latest receipts, payments, purchases, expenses, حواله‌های مصرف, cheque moves and transfers (`recentRows`, columns in `recentColumns`); only documents that moved money are signed.
- `shared/useOpenDocument` opens an invoice or purchase where it lives: a purchase in its tab, an invoice in the invoice list on `/issue_receipt`. A linked receipt or payment opens its source this way, from the list and from the statement, so rendering those needs a router. Any other receipt or payment opens its form. `shared/useOpenRef({ openMoneyDoc, openTransfer })` opens whatever a ledger `DocRef` names, on top of it (the opening in its settings section, a `consumption` ref as the purchase it is); the statement and the overview's latest documents use it.
- Balances are never stored. `helpers/balances.ts` (`balanceOf`, `personBalance`, `moneyTotals`, `personTotals`, `chequesInHand`, `moneyInOut`) and `helpers/statement.ts` (`accountStatement`: one line per document and date, with the running balance) are plain functions over `entries`: select `entries` and call them in render.

## design-sync (`.design-sync/`)

The components are also exported as a design-system bundle (`window.RockFact`). Read `.design-sync/NOTES.md` before touching that pipeline. The main rule for app work: **when you add a default-exported component, add a re-export line to `.design-sync/default-exports.ts`**, or it is missing from the bundle. `.ds-sync/`, `ds-bundle/` and `.design-sync/.cache/` are generated and gitignored.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
