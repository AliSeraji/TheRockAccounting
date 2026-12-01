---
name: accounting-review-later
description: Defaults I chose on my own while building the accounting page; revisit them with the user once the page is finished and users have tested it
metadata:
  type: project
---

Defaults I picked for the accounting page without asking. The user asked on 2026-11-27 to keep them: once the page is finished and users have tested it, go through them again with the user.

**Purchase editor (4c, 2026-11-27):**
- **VAT starts at 0%.** The mockups show 10%, which I read as sample data. Many mine and supplier bills carry no VAT.
- **Changing the kind or the destination warehouse clears the rows**, after a confirmation when rows are filled in, because each row points at an item of the old warehouse. Re-linking the rows by code in the new warehouse would be friendlier.
- **An expense saves without a confirmation**, since it doesn't touch stock. Stock purchases ask first, as sales invoices do.
- **The confirmation comes before the checks**, as on the invoices: a refused save shows its problems after «ثبت».
- **After saving**, a new document goes back to the list and an edited one to its view.
- **Decimals show «/»** (e.g. «۲۱/۶ مترمربع»), like the rest of the app (`convertToPersianDigits`). The mockups used «٫».

**Purchase rows (4d, 2026-11-27):**
- **Picking a stone fills its size** (thickness, width, length) into the size fields the row leaves blank. Invoices don't do this.
- **A name links a row only when exactly one item has it.** Several stones can share a name at different thicknesses; invoices link the first match.
- **Misc and raw items require a code and a unit.** Their stock field is now labelled «مقدار» instead of «تعداد», since a unit can be کیلوگرم.
- **Block rows preview their codes** («ک-n») before saving. If another block is added meanwhile, saving gives the next free code instead.

**Phones and the read-only view (4e, 2026-11-27):**
- **The saved document's page had no mockup.** I modelled it on the saved-invoice page: header, «مشخصات سند», rows, «خلاصه مالی».
- **The phone totals box shows every figure**, two to a row with the total across the bottom (up to six for a block purchase). It could show just the measure and the total instead.

**Cash and banks (Phase 5, 2026-12-01):**
- **The statement is newest first** on desktop and phones. The desktop mockup listed oldest first, like a printed bank statement.
- **One line per document and date, at its net amount.** An edited purchase shows only what it holds now; the reversals stay in the ledger.
- **The period filter is the lists' shared date filter** (presets and a custom range) instead of the mockup's month select. A range adds a «مانده از قبل» row with the balance before it.
- **Editing an account had no mockup:** a pencil «ویرایش حساب» beside the statement's title opens the form, which then has an «حساب فعال است» switch (not for the main cash box). The kind can't change.
- **An account still holding money can't be deactivated**; its balance must be transferred out first.
- **A new bank account names itself** «بانک · last four digits» (as in the mockups) until a name is typed.
- **The bank field is free text with suggestions** from a list of Iranian banks; the mockup showed a dropdown.
- **The transfer dialog had no mockup:** from, to, amount, date and an optional note. It starts from the account whose statement is open, shows that account's balance, and doesn't stop a transfer larger than it.
- **Negative balances show in red** on cards and statements.

**Why:** these were judgement calls, not the user's decisions. Users of the real business may want them otherwise.
**How to apply:** when the accounting page is done (after Phase 9) and has been tested, bring this list to the user. Add any new default of this kind here as later phases make them. Related: [[accounting-design]].
