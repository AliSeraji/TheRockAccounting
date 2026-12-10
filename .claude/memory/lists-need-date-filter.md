---
name: lists-need-date-filter
description: Every table and list of records (accounting and beyond) needs the shared date filter; build it in from the start
metadata:
  type: feedback
---

Every table and every list of records needs a date filter. The user said so on 2026-12-10 when the cheques list shipped without one: "all of these tables and information will for sure need datefilter as well."

**Why:** the business reads its records by period (this month's cheques, last week's receipts). A list without a date filter is incomplete to them, even when the artboard left it out.

**How to apply:**
- Give each new list or table the shared `data-table/useDateFilter` from the start, whatever the mockup shows. Existing ones: invoices, purchases, receipts and payments, the cash and bank statement, and the cheques (on the due date).
- Pick the date the list is read by. Where that date can lie ahead (a due date), pass `wholePeriods: true` so «این هفته» and «این ماه» run to their end, and name it with `label` (e.g. «سررسید»).
- "Information" counts too: summary tiles and charts may want a period choice, so ask before building them.
- **Exception: the overview (خلاصه) tab.** The user said on 2026-12-10 that it needs no date filter: "no need to add date filter for the summary page". Its short «آخرین اسناد» list and six-month chart stay as the artboard draws them.

Related: [[accounting-design]], [[invoice-table-restyle]].
