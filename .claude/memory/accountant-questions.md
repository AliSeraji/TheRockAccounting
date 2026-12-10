---
name: accountant-questions
description: Questions the user will take to the business's accountants; each says what the app does now and where to change it
metadata:
  type: project
---

The user will ask the accountants about these and then tell me what to change. Until then the app keeps its current behaviour.

1. **«علی‌الحساب مشتریان» counts all time** (asked to save 2026-12-04). On the دریافت و پرداخت tab, the third tile adds up every receipt's unallocated part, from the first receipt on, advances on pre-invoices included. The two tiles beside it count only this Jalali month. Alternatives: count only this month's receipts, or show what customers have on account net of what they owe (their negative ledger balances). Code: `onAccountTotal` in `app/store/accounting/helpers/money.ts`, used by `app/components/accounting/money/MoneyTiles.tsx`.
2. **The invoice list's «قابل پرداخت» column** (asked to save 2026-12-04). It shows what was left after the invoice's own «دریافتی», as printed at save time. Receipts entered later don't lower it, though the saved invoice's «تسویه فاکتور» card does show what is still owed. The alternative is to turn the column into «مانده», what is left after every receipt (`invoiceSettlement` in `app/store/accounting/helpers/allocations.ts`). Code: the invoice list's columns in `app/components/invoices/`.

**Why:** these are accounting rules, not design choices, so the accountants decide them.
**How to apply:** don't change these on my own. When the user brings answers, change the code named here and remove the item. Add new questions of this kind here. Related: [[accounting-review-later]], [[accounting-design]].
