---
name: accounting-design
description: "Accounting page: plan in .claude/plans/accounting-page.md; Phase 0 mockups APPROVED 2026-11-20 (canvas RbCX6EAJepv8CBP9TXb5xs); next is Phase 1 (shared tab shell) when the user says go"
metadata:
  type: project
---

**Where things are:**
- **The plan** is `.claude/plans/accounting-page.md`. It is the source of truth for the design, the architecture and the phase order. Its status line says which phase is next.
- **The approved design** is the canvas https://claude.ai/artifact/RbCX6EAJepv8CBP9TXb5xs (18 artboards: desktop and phone for every tab, the four purchase modes, the receipt, payment and new-account dialogs). The plan's "Phase 0 outcome" section lists the design rules that came out of the review. Build to the canvas.

**Status (2026-11-26):** Phases 0 and 1 are done and pushed to `origin/receipts`.
- Phase 1 added the `page-tabs/` shell, moved receipt issue and warehouse onto it, and added `/accounting` with five `SectionPlaceholder` tabs and `store/accounting` (navigation only).
- The tab slide now uses 0.15 s per half (`AnimatedSections`). The user asked for faster switching, and that's the agreed timing.
- **Next: Phase 2** (store foundations, no UI). The user will start it on their desktop PC with "start Phase 2".

**Phase 2 checklist** (details in the plan's Architecture section):
1. `app/lib/ledger.ts`: a generic `restate(held, wanted)` diff.
2. `store/accounting/types.ts`: `LedgerAccount`, `DocRef`, `LedgerEntry`, `MoneyAccount`, `ExpenseCategory`, and the slice types.
3. New slices under `store/accounting/sections/`:
   - `ledger.ts` (`entries`, `postDocument(ref, lines)`, which refuses unbalanced lines);
   - `treasury.ts` (`moneyAccounts` seeded with «صندوق اصلی» id '1'; add/update/deactivate; `transferMoney`);
   - `categories.ts` (the fixed-id seed list);
   - `numbering.ts` (one counter per doc type);
   - extend `navigation.ts` with each tab's view, filters and page.
4. `helpers/balances.ts` selectors.
5. `lib/permissions.ts` gains `'adjustStock' | 'editAccountingDoc' | 'enterOpeningBalances'`.
6. Verify: `yarn typecheck`, plus a vite-node script that checks every document sums to 0 and balances equal the sum of entries after save → edit → re-save.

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
