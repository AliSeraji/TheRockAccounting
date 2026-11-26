---
name: accounting-design
description: "Accounting page: plan in .claude/plans/accounting-page.md; Phases 0–2 done (Phase 2 store foundations built 2026-11-26, uncommitted); next is Phase 3 (warehouse rule)"
metadata:
  type: project
---

**Where things are:**
- **The plan** is `.claude/plans/accounting-page.md`. It is the source of truth for the design, the architecture and the phase order. Its status line says which phase is next.
- **The approved design** is the canvas https://claude.ai/artifact/RbCX6EAJepv8CBP9TXb5xs (18 artboards: desktop and phone for every tab, the four purchase modes, the receipt, payment and new-account dialogs). The plan's "Phase 0 outcome" section lists the design rules that came out of the review. Build to the canvas.

**Status (2026-11-26):**
- Phases 0 and 1 are done and pushed to `origin/receipts`. The tab slide uses 0.15 s per half (`AnimatedSections`): the user asked for faster switching, and that's the agreed timing.
- **Phase 2 is done**, built on the desktop PC and not committed yet: `lib/ledger.ts` `restate`, the permissions, `store/accounting/types/`, the slices (ledger, treasury, categories, numbering, navigation) and `helpers/` (ledger, balances, treasury). It passed typecheck and a 52-check vite-node script.
  - The script was in the session scratchpad, not the repo. To rerun it, import the store files by absolute path and run `yarn vite-node <file>`.
  - Where the build differs from the plan's sketch, it is listed in the plan's "Phase 2 notes": one `money` account kind, entries carry the doc date, `saveTransfer`, always-automatic numbers.
- **Next: Phase 3** (warehouse rule), when the user says go.

**Phase 3 checklist** (details in the plan's "Links to the rest of the app"):
1. Turn `setInvoiceStock` into `setDocumentStock(ref, changes)`, built on `lib/ledger.ts` `restate` (key = warehouse + item). Keep the invoice call site in `useInvoicesStore.saveInvoice` working and its behaviour unchanged: a reversal for what was held, then a sale per row; deleted items skipped; disabled warehouses still apply.
2. Add `'purchase' | 'opening' | 'consumption'` to `StockMovementRef.type`. `StockCard` names the document and its number.
3. `ItemForm` (`warehouse/ItemDialog.tsx`) hides `stock: true` fields when creating, so new items start at 0. «اصلاح» renders only if `can('adjustStock')`.
4. Verify with typecheck and a vite-node script: the ledger sum equals the stock for every item; an invoice edit still returns and resells.

**Build quirk:** in this environment, `yarn build` run from a lowercase `d:\…` working directory fails with "Rollup failed to resolve import ~/components/ui/PageHeader". It's Windows drive-letter case. Run it from `D:\…` (PowerShell `Set-Location 'D:\…'`) and it passes. The code is fine.

**Corrections the user made during the review** (avoid repeating them):
- Tab bars must copy the app's real tablists: desktop centred and wider, phone in the `Tablist/mobile.tsx` shape.
- No visible scrollbars.
- Table headers use the app's segmented track. The paginator is the app's `TablePagination`.
- No blue on buttons or in settlement and debt boxes. Gold and blue are for amounts and the chart only.
- Units are written in full words, phones included ([[units-written-out]]).
- No "empty number = automatic" wording. No «تسویه خودکار» button: allocation fills itself.
- The overview shortcut buttons stay as a strip under the KPI tiles, not in a header dropdown.
- Fields in a row must line up: keep «(اختیاری)» on the label line.
- The user didn't recognise «خرج چک» at first: explain it as paying a supplier with a customer's cheque held «نزد ما».
- The receipts & payments tab needs its own list page, not just dialogs.

**Earlier decisions, still valid:**
- One balanced, append-only ledger with `postDocument`.
- Stock changes only through documents. «اصلاح» needs `can('adjustStock')`.
- A received cheque lowers the debt at once; a bounce restores it.
- «دریافتی» on an invoice becomes a linked receipt.
- Suppliers live in the customer list.
- Charts use shadcn `chart`.
- Opening balances are a one-time admin form.
- Income is counted as cash received. Payments come later, can be partial and never block anything.
- Every invoice buyer becomes a customer. Overpayment stays علی‌الحساب.

**Open question:** the desktop invoice column in `invoice/common.tsx` still has `unit: 'سانت'`. Should it become «سانتی‌متر», as the phone cards now say? Ask when touching invoices.

**Why:** the user will build the backend from this frontend ([[backend-readiness]]). Documents are never deleted ([[invoices-editable-never-deleted]]).
**How to apply:** follow the phases in order, one reviewed step at a time; the user approves every diff ([[review-diffs-before-writing]]). Update the plan's status line and this file as phases land. Reuse shadcn and the shared components ([[prefer-shadcn-components]], [[invoice-table-restyle]], [[page-header-glass-scroll]]).
