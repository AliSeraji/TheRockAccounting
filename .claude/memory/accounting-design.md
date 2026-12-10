---
name: accounting-design
description: "Accounting page: plan in .claude/plans/accounting-page.md; branch accounting; Phases 0–8 committed (6 is 46c03f2, 7+8 are 0da2347); Phase 9 (9a–9d) done, uncommitted; next is the review-later list with the user"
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
- **4a (store) done 2026-11-26:** `savePurchase` and its helpers, a 92-check script (`verify-phase4a.ts` in the session scratchpad).
- **Branch:** from 2026-11-26 the accounting work lives on **`accounting`** (branched from `receipts`, pushed to `origin/accounting`). Phase 3 and 4a are commit `be18b73` there. Commit and push there when the user asks.
- **4b (list) done 2026-11-26, uncommitted:** the purchases list, the shared `useDateFilter` and `ListEmpty`. Rows can't be seen in the browser until 4c's editor saves documents; the columns were checked by rendering them in a vite-node script (`verify-phase4b.tsx`).
- **4c (editor shell) done 2026-11-27, uncommitted** (4b is also still uncommitted): the draft slice, the editor cards, shared form pieces, and the expense rows, pulled forward from 4d so a whole document can be saved in the browser. A 58-check script (`verify-phase4c.tsx`) passed; not clicked through in a browser yet. Details are in the plan's "4c notes".
  - **Script trick:** a server render reads a zustand store's *initial* state. Patch `React.useSyncExternalStore = (_s, get) => get()` at the top of a vite-node script to render the live state.
  - `convertToPersianDigits` turns «.» into «/» (the Persian decimal sign), so never run it over a whole sentence ending in a full stop.
- **4d (line tables) done 2026-11-27, uncommitted:** the stone, block and goods tables, «کالای جدید» through the warehouse's own dialog (`onCreated`), and misc/raw `code` and `unit`. A 39-check script (`verify-phase4d.tsx`) passed; the «کالای جدید» round trip isn't browser-tested. Details are in the plan's "4d notes".
- **2026-11-27:** Phase 2 through 4d were pushed as `4d4c4b5` on `origin/accounting`.
- **4e (phones and the read-only view) done 2026-11-27, committed by the user as `04f57a5`:** phone row cards for the four kinds, the phone totals box, and `PurchaseView`. A 29-check script (`verify-phase4e.tsx`) passed, and `yarn build` passes. **Phase 4 is complete.** Details are in the plan's "4e notes".
- **2026-11-30, user's decision for Phase 6:** a purchase's «پرداخت همین الان» becomes a linked payment that shows in the payments list, the mirror of «دریافتی» becoming a linked receipt. Details are in the plan under Phase 6.
- **Phase 5 (صندوق و بانک) done 2026-12-01, committed and pushed by the user as `df051ca`:** account cards, the statement, the new-account and transfer dialogs, and `saveMoneyAccount` with checks. A 51-check script (`verify-phase5.tsx`) passed, the Phase 2–4 scripts still pass (2 and 4a were updated to `saveMoneyAccount`), and `yarn build` passes. Not clicked through in a browser yet. Details are in the plan's "Phase 5 notes".
- **2026-12-01:** the user tried Phase 5 and three fixes followed (bank list clicks and scrolling in the dialog, the purchase calendar under the rows card, the transfer dialog's clipped calendar); see the plan's "Phase 5 notes". They are part of `df051ca`.
- **Phase 6** (receipts and payments) started 2026-12-04, in four steps (6a store → 6b list → 6c dialogs → 6d invoice and purchase screens), listed in the plan's "Phase 6 steps".
  - **6a (store) done 2026-12-04, uncommitted:** `MoneyDoc` and `saveMoneyDoc`, allocations, sales invoices posting to the ledger, linked receipts from «دریافتی» and linked payments from «پرداخت همین الان». A 67-check script (`verify-phase6a.ts`) passed, and every earlier script still passes (Phase 5's was updated for the linked payment). Details in the plan's "6a notes".
  - **6b (the tab's list) done 2026-12-04, uncommitted:** tiles, the list with its filters, phone cards, and linked documents opening their invoice or purchase (pulled forward from 6d). A 41-check script (`verify-phase6b.tsx`) and a headless Chrome check (`browser/money-list.mjs`, seeding through the page's own store modules with `import('/app/store/…')`) passed. Details in the plan's "6b notes".
  - **6c (the receipt and payment dialogs) done 2026-12-04, uncommitted:** `MoneyDialog` and `money/dialog/`, built to the Receipt, Payment, PhoneReceipt and PhonePayment artboards, full screen on phones. A 26-check headless Chrome run (`browser/money-dialog.mjs`: receipt and payment, desktop and phone, with screenshots) passed, the earlier scripts still pass, and `yarn build` passes. Details in the plan's "6c notes".
  - **6d (the other tabs) done 2026-12-04:** the «دریافتی» account select, «تسویه فاکتور» and «ثبت دریافت» on the saved invoice, the purchase view's payments and «ثبت پرداخت», the purchases list and editor counting payments, and the statement opening tab-entered receipts and payments (`useMoneyDialog`). A 44-check script (`verify-phase6d.tsx`) and a 25-check Chrome run (`browser/money-6d.mjs`) passed. Details in the plan's "6d notes". **Phase 6 is complete**, committed by the user as `46c03f2` (6a–6d together).
- **Phase 7 (cheques) started 2026-12-04.** The plan has four steps: 7a store, 7b forms, 7c list and details, 7d moves ("Phase 7 steps"). The user's answers that day:
  - **A bounced cheque reopens the invoice it paid**, rather than becoming a separate debt. The amount comes first from the receipt's on-account part, then from its newest invoice. Payments and purchases work the same way.
  - **The last move can be undone**, with `can('editAccountingDoc')`. The timeline keeps it, crossed out.
  - The defaults I chose for the moves are in the plan's "Phase 7 decisions".
  - **7a (cheque store) done 2026-12-04, uncommitted:** the `cheques` slice, cheque lines in receipts and payments, moves with undo, bounces reopening documents. An 80-check script (`verify-phase7a.ts`) passed, and every earlier script still passes. Details in the plan's "7a notes".
  - **7b (the forms) done 2026-12-04, uncommitted:** cheque lines in the receipt and payment form (fields, «خرج چک» picker, locked lines). A 27-check headless Chrome run (`browser/money-7b.mjs`) passed. Details in the plan's "7b notes".
  - **7c (the چک‌ها tab) done 2026-12-10, uncommitted:** the list (direction switch, status filter, search, due chips) and the details dialog / phone sheet with the timeline. A 33-check headless Chrome run (`browser/cheques-7c.mjs`) passed. Details in the plan's "7c notes".
  - **7d (the moves) done 2026-12-10, uncommitted:** the action buttons and their inline form, «لغو آخرین مرحله» with a warning Alert, the statement's cheque lines opening the cheque, and the due-date filter on the cheques list (the user's rule, [[lists-need-date-filter]]). A 39-check headless Chrome run (`browser/cheques-7d.mjs`) passed. Details in the plan's "7d notes". **Phase 7 is complete.**
  - **VAT fixed 2026-12-10** (before Phase 8, the user's choice): discount before VAT, `invoiceTax` in `app/store/helper.ts`.
  - **Phase 8 (the overview) done 2026-12-10, uncommitted.** The user asked: "implement the summary page as it is in the design". It has tiles, quick actions, due cheques, the six-month chart (shadcn `chart`, recharts plus `react-is`) and the latest documents. A 47-check headless Chrome run (`browser/overview-8.mjs`) passed. Details are in the plan's "Phase 8 notes".
    - **The user decided on 2026-12-10:** the overview gets no date filter or period choice, as in the artboard. See [[lists-need-date-filter]].
    - **Phases 7, 8 and the VAT fix were committed by the user as `0da2347`** ("phase 8 done").
  - **Phase 9 started 2026-12-10.** The user's answers that day:
    - the opening balances are a «افتتاحیه» section on `/settings`;
    - حواله مصرف is a fifth kind («مصرف») on «خرید و هزینه»;
    - it books goods at their **last purchase price**, worked out automatically;
    - **no mockups**: build in the existing style, and the user reviews the result.

    The steps are 9a opening store, 9b opening form, 9c consumption store and 9d consumption screens. They and my defaults (old debts settleable, one editable opening document) are in the plan under "Phase 9 decisions".
    - **9a (the opening store) done 2026-12-10, uncommitted:** `saveOpening`, opening cheques, old debts settleable as «مانده افتتاحیه». The store script `verify-phase9a.ts` passed, and every earlier one still passes. Details are in the plan's "9a notes".
    - **9b (the opening form) done 2026-12-10, uncommitted:** the «افتتاحیه» section in `/settings` (date, cash and banks, people, stock per warehouse, cheques, totals, a confirmation before saving), its working copy kept in the store (`openingDraft`), and statement rows opening it. A 37-check headless Chrome run (`browser/opening-9b.mjs`) passed. Details are in the plan's "9b notes".
    - **9c (the consumption store) done 2026-12-10, uncommitted:** the `consumption` kind of `PurchaseDraft`, the last purchase price picked onto each line, its checks (no item below zero), its ledger lines and stock under `{ type: 'consumption', id }`, and its own number series. A 67-check store script (`verify-phase9c.ts`) passed. Details are in the plan's "9c notes".
    - **9d (the consumption screens) done 2026-12-10, uncommitted:** «مصرف» in the kind switch and list filter (teal chip), the header's category and «شرح» fields, the read-only last-purchase-price rows (desktop and phone), its own view cards, and the overview row opening it. A 44-check headless Chrome run (`browser/consumption-9d.mjs`) passed. Details are in the plan's "9d notes". **That completes the plan's phases.** Next: go through [[accounting-review-later]] with the user, then commit 9a–9d when they ask.
- Defaults I chose without asking are listed in [[accounting-review-later]]; add new ones there.

**Build quirk:** in this environment, `yarn build` run from a lowercase `d:\…` working directory fails with "Rollup failed to resolve import ~/components/ui/PageHeader". It's Windows drive-letter case. Run it from `D:\…` (PowerShell `Set-Location 'D:\…'`) and it passes. The code is fine.
- The same goes for `yarn dev` on the desktop PC (`E:\therock\TheRockAccounting`). Started from Git Bash (`/e/…`), every page is a 500: "Cannot find module '~/assets/modern_stone_logo.svg'". Start it from PowerShell with `Set-Location 'E:\…'` and the pages load (checked 2026-11-26).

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

**Settled 2026-11-27:** the thickness unit is «سانتی‌متر» everywhere. The invoice column (`invoice/common.tsx`), the printed request receipt and the warehouse placeholder were changed at the user's request.

**Why:** the user will build the backend from this frontend ([[backend-readiness]]). Documents are never deleted ([[invoices-editable-never-deleted]]).
**How to apply:** follow the phases in order, one reviewed step at a time; the user approves every diff ([[review-diffs-before-writing]]). Update the plan's status line and this file as phases land. Reuse shadcn and the shared components ([[prefer-shadcn-components]], [[invoice-table-restyle]], [[page-header-glass-scroll]]).
