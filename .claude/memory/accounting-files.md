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

**Memory notes:** `accountant-questions.md` is new in 6b. `accounting-design.md` existed before; `accounting-review-later.md` and this file are new.

**Not in the repo:** the verification scripts (`verify-phase2.ts` … `verify-phase6d.tsx`) and the browser tests (`browser/`) live in the session scratchpad.

**Why:** the user wants to see the whole footprint of the accounting work at a glance.
**How to apply:** when a step adds or moves a file, add it here under that step. `git diff --name-status --diff-filter=AR d4b8d73..HEAD` plus `git status` rebuilds the list. Related: [[accounting-design]], [[accounting-review-later]].
