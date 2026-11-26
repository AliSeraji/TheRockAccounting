---
name: accounting-design
description: "Accounting page: plan in .claude/plans/accounting-page.md; Phases 0–3 done (Phase 3 warehouse rule built 2026-11-26, uncommitted); Phase 4 (purchases & expenses tab) started 2026-11-26"
metadata:
  type: project
---

**Where things are:**
- **The plan** is `.claude/plans/accounting-page.md`. It is the source of truth for the design, the architecture and the phase order. Its status line says which phase is next.
- **The approved design** is the canvas https://claude.ai/artifact/RbCX6EAJepv8CBP9TXb5xs (18 artboards: desktop and phone for every tab, the four purchase modes, the receipt, payment and new-account dialogs). The plan's "Phase 0 outcome" section lists the design rules that came out of the review. Build to the canvas.

**Status (2026-11-26):**
- Phases 0 and 1 are done and pushed to `origin/receipts`. The tab slide uses 0.15 s per half (`AnimatedSections`): the user asked for faster switching, and that's the agreed timing.
- **Phase 2** (store foundations) is pushed as `3460a25`. Where it differs from the plan's sketch is in the plan's "Phase 2 notes".
- **Phase 3 is done**, built on the desktop PC and not committed yet: `setDocumentStock` replaced `setInvoiceStock`, `add*` starts every item at zero in the store, «اصلاح» and `adjustStock` need `can('adjustStock')`, and the stock card names documents. It passed typecheck and a 52-check vite-node script over the warehouse and invoice stores. Details are in the plan's "Phase 3 notes".
  - The verification scripts lived in the session scratchpad, not the repo. To write another, import the store files by absolute path (`E:/therock/…/app/store/…`) and run `yarn vite-node <file>`.
  - Not browser-tested yet: the create dialog at `/warehouse` without the stock field.
- **Phase 4** (purchases & expenses tab) started 2026-11-26 at the user's go. The user didn't ask to commit Phase 3 first, so it is still in the working tree: commit only when asked.

**Phase 4 starting points:**
- A purchase posts stock with `setDocumentStock({ type: 'purchase', id }, changes)` (+ deltas) and money with the ledger in the same save.
- Add the purchase number to `StockCard`'s `documentNumber`.
- A purchased block row creates its block (`addBlock`, which starts at 0 m³), then the purchase brings its volume in.
- **User's Phase 4 answers (2026-11-26):**
  - a purchase never touches the item's `purchasePrice`;
  - misc and raw items get a `code` and a `unit`;
  - VAT is part of the goods' cost (no VAT account);
  - a block removed from an edited purchase stays in the warehouse at 0 m³.
- **Steps 4a–4e** (store → list → editor shell → line tables → phones and view) are listed in the plan under "Phase 4 decisions".
- **4a (store) done 2026-11-26, uncommitted:** `savePurchase` and its helpers, a 92-check script (`verify-phase4a.ts` in the session scratchpad). Next is 4b, the list.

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
