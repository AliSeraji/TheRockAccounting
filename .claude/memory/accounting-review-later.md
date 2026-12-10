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

**Receipts and payments, store (6a, 2026-12-04):**
- **A receipt or payment needs a person already in the people list.** It doesn't add one, as purchases do.
- **A pre-invoice's «دریافتی» is an advance** (a receipt on account). When the pre-invoice becomes a sales invoice, its receipt settles it.
- **An expense without a party has no linked payment**: it stays paid inside the expense, so it shows in the cash statement but not in the payments list.
- **Money on account isn't applied to later invoices by itself**; editing the receipt's allocation does that.
- **«دریافتی» or «پرداخت همین الان» larger than what is still owed** settles what is owed, and the rest stays on account rather than being refused.
- **A cleared «دریافتی» or «پرداخت همین الان» leaves its linked document empty** (amount ۰, same number), since documents are never deleted.
- **Sales tax on invoices goes into sales**, as VAT on purchases goes into cost; there is no VAT account. The invoice still applies tax before the discount, as the plan's open question for the accountant notes.

**Receipts and payments list (6b, 2026-12-04):**
- **«علی‌الحساب مشتریان» counts every receipt's unallocated part, all time**, advances on pre-invoices included. It isn't limited to the month like the two other tiles. The user will ask the accountants about this one ([[accountant-questions]]).
- **The month tiles cover the whole Jalali month by document date** (later-dated documents too) and count only documents that moved money.
- **Phones show only the two month tiles**, as in the mockup; the on-account tile is desktop only.
- **An emptied linked receipt or payment stays in the list** with «بدون مبلغ», so its number isn't missing.
- **The period filter is the lists' shared date filter**, not the mockup's month button (as on the treasury statement).
- **No eye button on rows**: the whole row opens, as on the other lists. Numbers show without «#», as on the purchases list.
- **The direction chips are gold and blue**, as in the mockup, although elsewhere gold and blue are kept for amounts.
- **The phone card's line under the name has labels** («تاریخ … · روش …»), as every list card does; the mockup had none.

**Receipt and payment dialogs (6c, 2026-12-04):**
- **The allocation fills itself oldest first until a share is typed.** After that, changing the amount doesn't re-fill; picking another person starts the auto-fill again. A saved document opens with its own allocation.
- **The table lists only documents still owing**, plus any this document already settles.
- **A row entered on the tab opens straight into the edit form**, with no read-only view first (editing needs `can('editAccountingDoc')`, like purchases).
- **Switching a method between نقد and واریز resets its account** to that method's default (the main cash box, or the first active bank account) and clears the tracking number.
- **An optional «شرح» field** was added; the mockup had none.
- **The number in the title badge is the next free number**, shown before saving.
- **The phone summary of a payment leaves out «پیش‌پرداخت»**, as the phone mockup does; desktop shows it.
- **Only نقد and واریز** until Phase 7 added cheques (7b).

**Receipts and payments on the invoice and purchase pages (6d, 2026-12-04):**
- **«ثبت پرداخت» on the purchase view** was added as the mirror of «ثبت دریافت»; the plan only named the invoice one.
- **«ثبت دریافت» / «ثبت پرداخت» sit in the view's header** beside «ویرایش», and show only while the document owes something (and, for a purchase, has a party). A pre-invoice gets neither the button nor «تسویه فاکتور».
- **The form they open is filled with what is still owed, paid by cash into the main cash box**, and pays that document first; a larger amount goes on to the person's oldest documents.
- **«تسویه فاکتور» is a new card under «خلاصه مالی»** on the saved invoice. «مبلغ قابل پرداخت» above it stays the printed figure from when the invoice was saved, so the two can differ after later receipts.
- **The invoice list's «قابل پرداخت» column is unchanged**: it still shows what was left after «دریافتی», not what later receipts left. Ask whether it should become «مانده».
- **The invoice form's account field is labelled «به صندوق یا حساب»** and sits beside «دریافتی» (under it on wide screens, where the card is narrow).
- **The purchase editor's «مانده بدهی» subtracts other payments** on the document being edited and says so («پس از … ریال پرداخت‌های دیگر»).
- **A form that opens filled in doesn't put the cursor in the person field**, so the suggestion list doesn't cover it; the cursor goes nowhere in particular.

**Cheques, store (7a, 2026-12-04):**
- **What a cheque must have:** a 16-digit Sayad ID, unique across all cheques; the serial; the bank, on a received cheque; the due date. The drawer is optional.
- **The moves allowed** (also in the plan's "Phase 7 decisions"):
  - a received cheque «نزد ما» can be deposited, cashed at the counter into any account, or handed back, which restores the debt;
  - one at the bank clears or bounces;
  - a bounced one can be handed back;
  - an issued cheque clears or bounces.
- **No move may be dated** before the cheque's receipt or payment, or before the previous move.
- **Moves need no permission**; only undoing one needs `can('editAccountingDoc')`.
- **A cheque that never moved can be removed from its receipt**, and it is dropped like any other line. One with history, even undone moves, stays.
- **The month tiles count a received cheque when it comes in**, not when it clears.
- **Not done yet:** a passed-on cheque bouncing at the supplier, and re-depositing a bounced cheque.

**Cheques in the receipt and payment forms (7b, 2026-12-04):**
- **The drawer field shows the person's name as its placeholder**; left blank, the cheque is the person's own.
- **«خرج چک» lists the cheques «نزد ما» by due date**, soonest first.
- **Cheque cards are tinted** as in the artboards: cream for a received or passed-on cheque, pale blue for an issued one.
- **«از دسته‌چک» starts at the first active bank account.**
- **A locked line** (its cheque has moved) shows the cheque's box and a note instead of its fields. The person field turns read-only with a note.
- **The form's summary adds «چک برگشتی»** when the document has a bounced or returned cheque.

**The چک‌ها tab (7c, 2026-12-10):**
- **One direction at a time:** the switch has no «همه» (the artboard has none).
- **The date filter is on the due date** (added in 7d), with «این هفته» and «این ماه» running to the end of the period, since due dates lie ahead. The receipt date isn't filterable here.
- **Order:** the cheques still waiting (in our hands, at the bank, issued) come first, soonest due first, so the overdue lead. The rest follow, latest due first.
- **The due chip** reads «امروز», «فردا», «۶ روز» or «۲ روز گذشته». It turns red from 3 days before the due date, and shows only on cheques still waiting.
- **On phones the due chip sits with the card's figures**, not in its corner as on the artboard.
- **Switching direction keeps a status both have** (برگشتی، عودت شد، …); otherwise the filter goes back to all.
- **Search** covers the drawer, the person, the Sayad ID, the serial and the bank.
- **The details** add «از دسته‌چک» for an issued cheque. The timeline says what each step did to a balance («بدهی … کم شد», «… برگشت») and ends with what the cheque waits on.

**The cheque moves (7d, 2026-12-10):**
- **A move's form is its confirmation:** no second dialog. Undo asks with a warning Alert.
- **The form starts at today's date**; a deposit at the first active bank, cashing from our hands at the main cash box.
- **Clearing after a deposit, and an issued cheque's «پاس شد», ask no account:** they use the deposit's bank or the cheque's own account, and the form's sentence names it.
- **The submit reads «ثبت …»** («ثبت وصول چک») like the other forms.
- **Buttons:** the move the cheque waits on is filled bronze, «برگشت خورد» red outline, the rest outlined. Cashing from our hands is «وصول», after the bank «وصول شد».
- **A spent cheque** shows only a note naming its payment, with no link to open it.

**The overview (Phase 8, 2026-12-10):**
- **The tiles' second lines count people** («n شخص بدهکار», «n شخص طلبکار»), not the artboard's «مشتری بدهکار» / «تامین‌کننده»: a customer who paid on account is owed money too. The cash tile names the box when there is one, else counts the boxes.
- **Overdue cheques stay on «سررسید چک‌ها»** and lead it. Desktop shows six, then a link to the rest; phones three.
- **«آخرین اسناد» leaves invoices out**, as the artboard does; their receipts are in. Only documents that moved money carry a sign. A party-less expense's party is its categories, without the line description the artboard shows.
- **«همه اسناد» goes to the money tab**, though the rows also include purchases, cheque moves and transfers.
- **A transfer row opens the statement of the account it left**, not the transfer dialog.
- **Quick «خرید» / «هزینه» over an editor with unsaved changes asks first** (a warning Alert).
- **The phone shows this month's two bars**, not the six-month chart.
- **The printed sales receipt has no «مبلغ مشمول مالیات» row** (the VAT fix added it on screen only).

**The opening balances and حواله مصرف (Phase 9, 2026-12-10):**
- **One opening document, correctable at any time** by whoever has `can('enterOpeningBalances')`. A correction reverses and posts again; it is never deleted.
- **Old debts are settleable** as «مانده افتتاحیه», so a customer paying a paper-era debt isn't left «علی‌الحساب». A settled opening balance can't be lowered below what settled it.
- **An opening cheque that bounces** only puts its amount back on the person's account (there is no receipt to reopen).
- **Opening stock has an optional unit cost.** Without one the stock adds nothing to the warehouse's value.
- **A stock correction restates every item** the opening holds (each gets a reversal and a new line on its stock card), as invoices and purchases do.
- **The last purchase price** for a حواله مصرف is the newest purchase row's unit price, without freight or VAT; then the opening unit cost; then zero. It is fixed on the row when the item is picked.
- **A حواله مصرف** has one warehouse (misc or raw), one expense category (default «ملزومات مصرفی»), no party and no payment, and can't take more than an item holds.

**The opening form (9b, 2026-12-10):**
- **No mockup** (the user's choice): cards in the accounting forms' style, one per kind of balance, and a dark totals strip.
- **A new opening is dated today.**
- **The unsaved form survives a switch to another settings tab** (it lives in the store), and «بازگرداندن تغییرات» asks before dropping it.
- **People must already be in the people list**, as on receipts and payments. The form doesn't add them.
- **A person's balance is one amount with a بدهکار / بستانکار switch**, rather than two columns.
- **Stock shows one warehouse at a time**, and an item can be on only one row.
- **Picking a block fills in its full volume.**
- **«افزودن چک» starts a received cheque**; the line's switch turns it into an issued one.
- **«سرمایه اول دوره»** is shown: money, receivables, stock value and cheques in hand, minus payables and issued cheques.
- **Saving always asks first**, even when only a date changed.
- **Without the permission the form is shown read-only** (with a note), not hidden.

**The حواله مصرف store (9c, 2026-12-10):**
- **The last purchase price is as of the حواله's date**: a purchase dated after it doesn't count. On the same day, the purchase saved later wins.
- **Only goods purchases of the same warehouse count** toward the price (an item lives in one warehouse).
- **The price changes only when the item is picked again.** Changing the date doesn't re-price a line, and an edited line keeps its saved price even after newer purchases.
- **A zero price is allowed** (an item never bought, with no opening cost). The حواله still moves the stock but posts nothing.
- **An item on several lines counts once, in all**, against what the warehouse holds; on an edit, what the حواله already took counts as available.
- **Switching to «مصرف» drops a typed supplier, bill number and payment.** Switching back doesn't restore them.
- **Any category may be picked**, an inactive one too (as on expense lines).

**The حواله مصرف screens (9d, 2026-12-10):**
- **Its chip is teal**, beside the expense's violet and the purchases' cream.
- **It has an optional «شرح» field** (the document's `notes`) in place of the supplier and bill number, with «مثلاً مصرف کارگاه» as its hint.
- **The list's «پرداخت‌شده» and «مانده بدهی» show «—»** for a حواله, and its party column shows the category.
- **The price is read-only everywhere**, and a حواله offers no «کالای جدید» (an item that was never stocked can't be consumed).
- **The view's summary is one «جمع سند» row** plus a sentence on where the money went, not the purchase's items/freight/VAT rows.
- **In the overview's latest documents it is unsigned**, since it moved no money, and its account column names the warehouse.
- **Saving a new حواله returns to the list** with a toast, as purchases do; it doesn't open the saved document.

**Why:** these were judgement calls, not the user's decisions. Users of the real business may want them otherwise.
**How to apply:** when the accounting page is done (after Phase 9) and has been tested, bring this list to the user. Add any new default of this kind here as later phases make them. Related: [[accounting-design]].
