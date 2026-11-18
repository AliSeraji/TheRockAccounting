---
name: accounting-design
description: "Accounting page: plan approved 2026-11-18, kept in .claude/plans/accounting-page.md (balanced money ledger, docs-only stock, 5 tabs, cheque lifecycle, phases 0–9); next step Phase 0 mockups"
metadata:
  type: project
---

**The plan lives in the repo:** `.claude/plans/accounting-page.md`. It was approved on 2026-11-18 and pushed to `receipts` so the user can continue on their laptop. That file is the source of truth for the design, the architecture and the phase order. Its status line says which phase is next. **Next: Phase 0 (mockups on a Design canvas).** Nothing has been built yet.

**Decisions** (2026-11-13; the user chose every recommended option):
- **Money:** one balanced, append-only ledger (`postDocument(ref, lines)`, sums to 0, edits are reversal + new lines, like `setInvoiceStock`). Balances are selectors.
- **Stock:** stock changes only through documents. New warehouse items start at 0. «اصلاح» is only for `can('adjustStock')`.
- **Cheques:** a received cheque lowers the debt at once; the bank grows on clearing; a bounce restores the debt.
- **«دریافتی»:** the sales invoice field becomes a linked receipt (an account select next to it).
- **Tabs:** خلاصه · خرید و هزینه · دریافت و پرداخت · چک‌ها · صندوق و بانک.
- **Purchase documents:** one type per doc (stone / block / goods / expense).
- **Suppliers:** in the customer list, ID optional.
- **Charts:** shadcn `chart`.
- **Opening balances:** kept, as a one-time admin form.

**User misunderstanding to avoid (2026-11-13):** "bank accounts" and "opening balances" first read as *opening a bank account in the app*. Explain them as records of the company's existing accounts, and as the starting figures on day one.

**Earlier decisions, still valid:**
- Income is counted as cash received.
- Payments come later against saved invoices, can be partial or split, and must never block, lock or flag anything.
- Every invoice buyer becomes a customer; ثابت/گذری was removed and must not return.
- Overpayment stays علی‌الحساب.

**Why:** the user will build the backend from this frontend ([[backend-readiness]]). Documents are never deleted ([[invoices-editable-never-deleted]]).
**How to apply:** follow the plan file's phases in order, one reviewed step at a time ([[review-diffs-before-writing]]). Update the plan's status line and this file as phases land. Reuse shadcn and the shared components ([[prefer-shadcn-components]], [[invoice-table-restyle]], [[page-header-glass-scroll]]).
