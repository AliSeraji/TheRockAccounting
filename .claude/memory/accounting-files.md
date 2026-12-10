---
name: accounting-files
description: Every file created for the accounting page, step by step (Phase 0 to the latest step), with what each one is; keep it up to date as steps add files
metadata:
  type: project
---

The files created for the accounting page, by the step that added them. The user asked on 2026-11-27 for this list, and for it to be kept up to date to the last step. Paths are from the repo root; `app/components/accounting/` is shortened to `acc/` and `app/store/accounting/` to `store-acc/`.

**Phase 0 (plan and mockups):**
- `.claude/plans/accounting-page.md`: the plan, decisions and status. The mockups are an artifact, not files.

**Phase 1 (shared tab shell, `/accounting`):**
- `app/components/page-tabs/PageTabs.tsx`: the desktop tab track.
- `app/components/page-tabs/MobilePageTabs.tsx`: the phone tab chips, moved from `warehouse/Tablist/mobile.tsx`.
- `app/components/page-tabs/AnimatedSections.tsx`: slides between tab sections.
- `app/components/page-tabs/types.ts`: `PageTab`.
- `app/routes/accounting/index.tsx`: the page.
- `acc/common.tsx`: `ACCOUNTING_SECTIONS`.
- `acc/overview/OverviewSection.tsx`, `acc/purchases/PurchasesSection.tsx`, `acc/money/MoneySection.tsx`, `acc/cheques/ChequesSection.tsx`, `acc/treasury/TreasurySection.tsx`: one section per tab.
- `acc/shared/SectionPlaceholder.tsx`: the card shown by a tab not built yet.

**Phase 2 (store foundations):**
- `app/lib/ledger.ts`: `restate`, shared with the stock log.
- `store-acc/useAccounting.ts`: the store.
- `store-acc/types/index.ts`, `ledger.ts`, `navigation.ts`, `treasury.ts`: the types.
- `store-acc/sections/ledger.ts`, `treasury.ts`, `categories.ts`, `numbering.ts`, `navigation.ts`: the slices.
- `store-acc/helpers/ledger.ts` (`entriesToPost`), `balances.ts`, `treasury.ts` (`DEFAULT_CASH_ID`).

**Phase 3 (warehouse rule):** no new files; existing ones changed.

**4a (purchase store):**
- `store-acc/types/purchases.ts`: purchase documents and the draft slice's type.
- `store-acc/sections/purchases.ts`: `savePurchase`.
- `store-acc/helpers/purchaseLines.ts` (line math, totals), `purchases.ts` (`purchaseProblems`), `purchasePosting.ts` (ledger lines, stock, block codes), `suppliers.ts` (`resolveSupplier`).

**4b (list):**
- `acc/purchases/PurchasesList.tsx`, `columns.tsx`, `common.tsx`: the list, its columns, and the kind labels and badge.
- `app/components/data-table/useDateFilter.tsx`: the shared date filter.
- `app/components/data-table/ListEmpty.tsx`: the shared empty state.
- Moved from `invoices/` to `data-table/`: `DateFilter.tsx`, `DateRangePicker.client.tsx`.

**4c (editor shell):**
- `store-acc/helpers/purchaseDraft.ts`: the draft's functions.
- `store-acc/sections/purchaseDraft.ts`: the draft slice.
- `app/components/invoice/DateInput.tsx`: the Jalali date field, also used by `InvoiceInfo`.
- `acc/shared/FormCard.tsx`, `FormField.tsx`, `AccountSelect.tsx`, `PersonPicker.tsx`, `format.ts` (`formatRials`): form pieces other tabs will reuse.
- `acc/purchases/editor/`:
  - `PurchaseEditor.tsx`: the page;
  - `PurchaseKindSwitch.tsx`, `PurchaseHeaderCard.tsx`, `WarehouseField.tsx`: the kind and the header card;
  - `PurchaseLinesCard.tsx`, `CostsCard.tsx`, `SettlementCard.tsx`, `PurchaseTotalBar.tsx`: the other cards;
  - `usePurchaseSaver.tsx` (save and confirm), `useLineReset.tsx` (asks before clearing rows), `saveNote.ts` (the line above the buttons).
- `acc/purchases/editor/lines/columns.ts` (the tables' columns) and `ExpenseRow.tsx`.

**4d (line tables):**
- `acc/purchases/editor/lines/`:
  - `ExpenseLines.tsx`, `StoneLines.tsx`, `StoneRow.tsx`, `BlockLines.tsx`, `BlockRow.tsx`, `GoodsLines.tsx`, `GoodsRow.tsx`: a table and row per kind;
  - `StockPicker.tsx` (code or name field), `stockLink.ts` (linking rules), `useNewStockItem.tsx` («کالای جدید»).
- `app/components/warehouse/MiscItemDialog.tsx`, `RawItemDialog.tsx`: the warehouses' item dialogs, also opened from purchase rows.

**4e (phones and the read-only view):**
- `acc/purchases/cards/StoneCards.tsx`, `BlockCards.tsx`, `GoodsCards.tsx`, `ExpenseCards.tsx`: phone row cards, editable or read-only.
- `acc/purchases/cards/summary.ts`: what a closed card shows.
- `acc/purchases/totals.ts`: `purchaseTotalStats`, moved out of `PurchaseTotalBar`.
- `acc/purchases/view/PurchaseView.tsx` (the read-only page), `ViewLines.tsx` (its rows), `columns.tsx` (its table columns).
- `app/components/record-view/ViewHeader.tsx`, `ViewField.tsx`, `SummaryRow.tsx`: shared with the saved-invoice page.
- `app/components/invoice/row-cards/IdentityFrame.tsx`: the type-and-code frame, split out of `IdentityField`.

**Phase 5 (صندوق و بانک):**
- `store-acc/helpers/statement.ts`: `accountStatement`, a money account's lines with the running balance.
- `acc/shared/documents.ts` (`documentTitle`, «خرید #۱۲») and `acc/shared/FormDialog.tsx` (the dialog frame the accounting forms share).
- `acc/treasury/`:
  - `AccountsPanel.tsx` (heading, buttons, card grid) and `AccountCard.tsx`;
  - `AccountStatement.tsx`, `statementColumns.tsx`, `useStatementRows.ts`: the statement;
  - `AccountDialog.tsx`, `AccountFields.tsx`, `banks.ts`: the account form;
  - `TransferDialog.tsx`.
- No file moved. `DigitsInput` was split out inside `app/components/customers/fields.tsx`.

**6a (receipts and payments store):**
- `store-acc/types/money.ts`: `MoneyDoc`, `MoneyDraft`, `MoneySlice`.
- `store-acc/helpers/allocations.ts`: what each document still owes, what a person can settle, the oldest-first auto-fill, and the checks on settled documents.
- `store-acc/helpers/money.ts`: totals, ledger lines, `moneyDocProblems`, `writeLinkedDoc`.
- `store-acc/sections/money.ts`: `saveMoneyDoc`, `invoiceMoneyProblems`, `postInvoice`.

**6b (receipts and payments list):**
- `acc/money/`:
  - `MoneyTiles.tsx` (the month's figures), `NewDocButtons.tsx` («دریافت جدید», «پرداخت جدید»);
  - `MoneyList.tsx`, `useMoneyRows.ts` (rows, filters, order), `columns.tsx`, `common.tsx` (method labels, direction filter and chip).
- `acc/shared/StatTile.tsx` (a summary tile), `MoneyAmount.tsx` (a signed, coloured amount, moved out of `treasury/statementColumns.tsx`), `useOpenDocument.ts` (opens an invoice or purchase where it lives).

**6c (receipt and payment dialogs):**
- `acc/money/MoneyDialog.tsx`: the form, for both directions, new or edit.
- `acc/money/dialog/`:
  - `useMoneyForm.ts` (the form's state and derived figures), `texts.ts` (wording per direction);
  - `InstrumentCard.tsx`, `InstrumentList.tsx` (how the money moved);
  - `AllocationList.tsx` (the open invoices or purchases and this document's share);
  - `MoneySummary.tsx` (the dark totals), `PersonBalance.tsx` (the person's balance under the picker).
- Changed, not new: `acc/shared/FormDialog.tsx`, `AccountSelect.tsx`, `PersonPicker.tsx`; `acc/money/MoneySection.tsx`, `MoneyList.tsx`, `NewDocButtons.tsx`.

**6d (receipts and payments on the other pages):**
- `acc/money/useMoneyDialog.tsx` (opens the form from any page), `acc/money/SettlementList.tsx` (the receipts or payments on one document).
- Changed, not new: `store-acc/helpers/allocations.ts`; `acc/money/` `MoneyDialog`, `MoneySection`, `useMoneyRows`, `dialog/useMoneyForm`; `acc/shared/FormDialog.tsx`; `acc/treasury/AccountStatement.tsx`; `acc/purchases/` `columns.tsx`, `PurchasesList.tsx`, `view/PurchaseView.tsx`, `editor/SettlementCard.tsx`; outside accounting, `app/components/invoice/InvoiceSummary.tsx` and `app/components/invoices/InvoiceDetails.tsx`.

**7a (cheque store):**
- `store-acc/types/cheques.ts`: `Cheque`, `ChequeStep`, `ChequeStatus`, `ChequeMove`, `ChequesSlice`.
- `store-acc/helpers/cheques.ts`: status, allowed moves, what a move posts, move checks, releasing and restoring allocations.
- `store-acc/helpers/chequeDocs.ts`: a receipt's or payment's cheque lines (prepare, check, write).
- `store-acc/sections/cheques.ts`: `moveCheque`, `undoChequeStep`.
- Changed, not new:
  - `store-acc/types/money.ts`, `types/index.ts`, `helpers/money.ts`, `sections/money.ts`, `useAccounting.ts`;
  - `acc/money/common.tsx`, `dialog/texts.ts`, `dialog/InstrumentCard.tsx`, `useMoneyRows.ts`, `MoneyTiles.tsx`;
  - `acc/shared/documents.ts`, `acc/treasury/AccountCard.tsx`, `useStatementRows.ts`.

**7b (cheques in the receipt and payment forms):**
- `acc/shared/BankInput.tsx` (the bank name with suggestions), `acc/cheques/common.tsx` (`chequeStatusLabel`, `ChequeStatusBadge`).
- `acc/money/dialog/` `ChequeSummary.tsx`, `ChequeFields.tsx`, `ChequePicker.tsx`.
- Changed, not new: `acc/money/` `MoneyDialog.tsx`, `useMoneyRows.ts`, `dialog/` `InstrumentCard.tsx`, `InstrumentList.tsx`, `MoneySummary.tsx`, `useMoneyForm.ts`; `acc/treasury/AccountFields.tsx`; `store-acc/helpers/cheques.ts` (`hasHistory`), `helpers/chequeDocs.ts`; `.design-sync/default-exports.ts`.

**7c (the چک‌ها tab, list and details):**
- `acc/cheques/` `ChequesList.tsx`, `columns.tsx`, `useChequeRows.ts`, `ChequeDialog.tsx`, `ChequeFacts.tsx`, `ChequeTimeline.tsx`, `timeline.ts`.
- Changed, not new: `acc/cheques/ChequesSection.tsx` (was the placeholder) and `common.tsx`; `app/lib/jalali.ts` (`daysUntil`); `store-acc/types/navigation.ts` and `sections/navigation.ts` (`ListFilters.status`); `.design-sync/default-exports.ts`.

**7d (the moves, undo, statement links, due-date filter):**
- `acc/cheques/` `moves.ts`, `ChequeActions.tsx`, `ChequeMoveForm.tsx`.
- Changed, not new: `acc/cheques/ChequeDialog.tsx`, `ChequesList.tsx`, `useChequeRows.ts` (due-date filter); `acc/shared/documents.ts` (`STEP_TITLES` exported, `findChequeStep`); `acc/treasury/AccountStatement.tsx`, `useStatementRows.ts`; `store-acc/helpers/cheques.ts` (`findChequeStep`); `app/components/data-table/useDateFilter.tsx`, `DateFilter.tsx` (`label`, `wholePeriods`); `app/lib/jalali.ts` (`presetRange` `whole`); `app/lib/utils.ts` (`convertToPersianDigits` keeps full stops, new `toPersianNumberInput`) with `invoice/PersianNumericInput.tsx` and `invoice/InvoiceSummary.tsx` using it; `.design-sync/default-exports.ts`.

**The VAT fix (2026-12-10):** changed, not new: `app/store/helper.ts` (`invoiceTax`), `invoices/InvoiceDetails.tsx` («مبلغ مشمول مالیات»), `receipts/sales/Note.tsx`.

**Phase 8 (the overview, 2026-12-10):**
- `acc/overview/` `KpiTiles.tsx`, `QuickActions.tsx`, `DueCheques.tsx`, `DueChequeRow.tsx`, `MoneyFlow.tsx`, `MonthChart.client.tsx`, `MonthBars.tsx`, `useMonthFlows.ts`, `flowSeries.ts`, `RecentDocs.tsx`, `recentRows.ts`, `recentColumns.tsx`.
- `acc/shared/useOpenRef.ts` (taken out of `AccountStatement`); `app/components/ui/chart.tsx` (shadcn CLI, `cn` from `~/lib/utils`).
- Changed, not new: `acc/overview/OverviewSection.tsx` (was the placeholder); `acc/shared/StatTile.tsx` (`glyph`), `FormCard.tsx` (`bodyClassName`); `acc/money/common.tsx` (`MoneyDirectionBadge` `label`); `acc/cheques/common.tsx` (`DueBadge` `long`); `acc/treasury/AccountStatement.tsx`; `store-acc/helpers/balances.ts` (`personTotals` counts), `helpers/cheques.ts` (`MOVE_STATUS` exported), `types/purchases.ts` and `sections/purchaseDraft.ts` (`startDraft(kind?)`); `app/app.css` (`--color-chart-in/out`); `vite.config.ts` (`optimizeDeps`); `package.json`, `yarn.lock` (`recharts`, `react-is`); `.design-sync/default-exports.ts`.
- **Name clash:** on Windows `RecentDocs.tsx` and a `recentDocs.ts` are the same file to TypeScript, hence `recentRows.ts`.

**9a (the opening store, 2026-12-10):**
- `store-acc/types/opening.ts`: `OpeningDraft`, `OpeningBalances`, `OpeningSlice`.
- `store-acc/helpers/opening.ts` (cleaning, checks, ledger lines, stock changes, `openingAmount`, `openingNames`, `openingUnitCost`) and `helpers/openingCheques.ts` (its cheque lines: prepare, check, write).
- `store-acc/sections/opening.ts`: `saveOpening`.
- Changed, not new: `store-acc/useAccounting.ts`, `types/index.ts`, `types/money.ts` (`SourceRef`, `SettledDocRef` with `opening`), `types/cheques.ts` (`origin` may be the opening); `helpers/allocations.ts` (the opening in `settleableDocs`), `helpers/ledger.ts` (`cleanAmount`, `digitsOnly`, moved from `helpers/money.ts`), `helpers/money.ts`; `sections/money.ts`, `sections/cheques.ts` (opening cheques move); `app/store/warehouse/helpers.ts` (`itemNameOf`); `acc/money/SettlementList.tsx`, `useMoneyRows.ts`, `dialog/useMoneyForm.ts`; `acc/shared/useOpenDocument.ts`; `acc/cheques/timeline.ts`, `ChequeTimeline.tsx`; `app/components/customers/CustomerForm.tsx`.

**9b (the opening form, 2026-12-10):**
- `app/components/settings/sections/opening/`:
  - `OpeningSection.tsx` (the section, its save bar), `useOpeningForm.ts` (the working copy and its actions), `useOpeningSaver.tsx` (confirm, refusal, toast);
  - `OpeningHeader.tsx`, `OpeningMoneyCard.tsx`, `OpeningPeopleCard.tsx` with `PersonLine.tsx`, `OpeningStockCard.tsx` with `StockLine.tsx` and `itemOptions.ts`, `OpeningChequesCard.tsx` with `ChequeLine.tsx`, `OpeningSummary.tsx`.
- Changed, not new: `store-acc/types/opening.ts` (line `id`s, `openingDraft`), `sections/opening.ts`, `helpers/opening.ts` (`emptyOpening`, `draftOf`, `openingTotals`); `app/components/settings/types.ts`, `common.tsx`; `app/routes/settings/index.tsx`; `acc/shared/FormCard.tsx` (`icon`), `useOpenRef.ts` (opening); `.design-sync/default-exports.ts`.

**9c (the consumption store, 2026-12-10):**
- `store-acc/helpers/consumption.ts`: `lastPurchasePrice`, `withPickedPrice`, `cleanConsumption`, `consumptionProblems`.
- Changed, not new: `store-acc/types/purchases.ts` (the `consumption` kind); `helpers/purchaseLines.ts`, `purchases.ts` (`numberSeries`, `purchaseRef`, `available` in the context), `purchasePosting.ts`, `purchaseDraft.ts`; `sections/purchases.ts` (`payNow`), `purchaseDraft.ts`, `categories.ts` (`SUPPLIES_CATEGORY_ID`); `app/store/warehouse/helpers.ts` (`heldByDocument`); `app/components/warehouse/StockCard.tsx`; `acc/shared/documents.ts`; `acc/purchases/common.tsx`, `totals.ts`, `editor/CostsCard.tsx`, `view/PurchaseView.tsx`.

**9d (the consumption screens, 2026-12-10):**
- `acc/purchases/editor/CategorySelect.tsx` (also used by `ExpenseRow`), `editor/ConsumptionFields.tsx`; `acc/purchases/view/ConsumptionDetails.tsx`, `view/ConsumptionSummary.tsx`.
- Changed, not new: `acc/purchases/common.tsx` (`PURCHASE_KIND_OPTIONS`, `KIND_CHIP`), `columns.tsx`, `cards/GoodsCards.tsx`, `cards/summary.ts`; `editor/PurchaseHeaderCard.tsx`, `WarehouseField.tsx`, `PurchaseEditor.tsx`, `PurchaseLinesCard.tsx`, `PurchaseKindSwitch.tsx`, `saveNote.ts`, `usePurchaseSaver.tsx`, `lines/ExpenseRow.tsx`, `lines/GoodsLines.tsx`, `lines/GoodsRow.tsx`, `lines/StockPicker.tsx`, `lines/columns.ts` (`CONSUMPTION_TABLE`); `view/PurchaseView.tsx`, `view/ViewLines.tsx`, `view/columns.tsx`; `acc/overview/recentRows.ts`; `acc/shared/useOpenRef.ts`; `store-acc/helpers/allocations.ts` (`purchaseSettlement`); `.design-sync/default-exports.ts`.

**Memory notes:** `accountant-questions.md` is new in 6b. `accounting-design.md` existed before; `accounting-review-later.md` and this file are new.

**Not in the repo:** the verification scripts (`verify-phase2.ts` … `verify-phase7a.ts`, `verify-phase9a.ts`, `verify-phase9c.ts`) and the browser tests (`browser/`, with its own playwright-core install; 7b's is `money-7b.mjs`, 7c's `cheques-7c.mjs`, 7d's `cheques-7d.mjs`, Phase 8's `overview-8.mjs`, 9b's `opening-9b.mjs` with `shots-9b.mjs` for screenshots, 9d's `consumption-9d.mjs`) live in a session scratchpad. Up to Phase 6 that is `C:\Users\Ali\AppData\Local\Temp\claude\7513e6b283e0c72d\1ff5a47a-c46d-452e-af58-709e85aa3903\scratchpad` on the desktop PC. It is a temp folder and may be cleared; a new session can still read or copy from it while it exists.

**Why:** the user wants to see the whole footprint of the accounting work at a glance.
**How to apply:** when a step adds or moves a file, add it here under that step. `git diff --name-status --diff-filter=AR d4b8d73..HEAD` plus `git status` rebuilds the list. Related: [[accounting-design]], [[accounting-review-later]].
