# Graph Report - TheRockAccounting  (2026-12-10)

## Corpus Check
- 449 files · ~151,349 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .css 1, .ico 1)

## Summary
- 2191 nodes · 10228 edges · 96 communities (76 shown, 20 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 368 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `46c03f20`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/settings/types.ts
- react
- InstrumentCard.tsx
- helpers/ledger.ts
- cheques/columns.tsx
- useIsMobile
- allocations.ts
- cn
- dependencies
- row-cards/summary.ts
- segmented-control.tsx
- MoneyFlow.tsx
- useBlockInvoiceStore.ts
- Accounting page (حسابداری) — plan
- fields.tsx
- utils.ts
- useAccountingStore
- package.json
- useWarehouse.ts
- restate
- InvoicesList.tsx
- settings/common.tsx
- Alert
- shadcn components.json
- receipts/index.tsx
- TypeScript Config
- InvoiceEditor.tsx
- receipts/index.tsx
- Toast Hook
- useWarehouseStore
- devDependencies
- Design-sync Previews
- Tooling & Theme Docs
- InvoiceDetails.tsx
- convertToPersianDigits
- Invoice Architecture Concepts
- Design-sync Bundle Rules
- graphify
- warehouse/helpers.ts
- Button
- helpers/purchaseDraft.ts
- gen-types Script
- invoices/helpers.ts
- root.tsx
- Stock Ledger Concepts
- Design-sync Pipeline
- TablePagination.tsx
- AllocationList.tsx
- Design-sync Conventions
- Invoice Saving Concepts
- Package Scripts
- jalali.ts
- Fonts & Printing
- graphify Rules
- Persian Digits & Rial
- Client-only Code & Jalali Dates
- alphaAgent Template
- React Compiler Plugin
- store/types.ts
- formatRials
- useInvoiceForm.ts
- routes/constants.ts
- root.tsx
- helpers/money.ts
- MoneyList.tsx
- customers/helpers.ts
- PageTabs.tsx
- field.tsx
- The ledger (`app/store/accounting/sections/ledger.ts`)
- NumberingSection.tsx
- DataTable.tsx
- Modern Stone Logo (Rock Fact brand mark)
- recentRows.ts
- warehouse/constants.ts
- StockCard.tsx
- home.tsx
- DateRangePicker.client.tsx
- SectionPlaceholder.tsx
- ListHeader.tsx
- BulletTextarea.tsx
- ItemDialog.tsx
- clsx
- @hassanmojab/react-modern-calendar-datepicker
- motion
- warehouse/columns.tsx
- @radix-ui/react-checkbox@^1.1.1
- @radix-ui/react-collapsible@^1.1.0
- @radix-ui/react-popover@^1.1.1
- react-is@19.2.3
- @react-router/serve@^7.10.1
- samim-font@^4.0.5
- table@^6.9.0
- tailwind-merge
- tailwindcss-animate@^1.0.7

## God Nodes (most connected - your core abstractions)
1. `cn()` - 304 edges
2. `react` - 275 edges
3. `convertToPersianDigits()` - 266 edges
4. `The ledger (`app/store/accounting/sections/ledger.ts`)` - 145 edges
5. `useAccountingStore` - 125 edges
6. `lucide-react` - 90 edges
7. `Button` - 81 edges
8. `convertToEnDigits()` - 62 edges
9. `Input` - 61 edges
10. `Card` - 58 edges

## Surprising Connections (you probably didn't know these)
- `Context` --references--> `DataTable()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/data-table/DataTable.tsx
- `Links to the rest of the app` --references--> `Permission`  [INFERRED]
  .claude/plans/accounting-page.md → app/lib/permissions.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `DocView`  [INFERRED]
  .claude/plans/accounting-page.md → app/store/accounting/types/navigation.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `ChequeActions()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/cheques/ChequeActions.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `ChequeDialog()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/cheques/ChequeDialog.tsx

## Import Cycles
- 3-file cycle: `app/store/accounting/sections/cheques.ts -> app/store/invoices/useInvoicesStore.ts -> app/store/accounting/useAccounting.ts -> app/store/accounting/sections/cheques.ts`
- 3-file cycle: `app/store/accounting/sections/money.ts -> app/store/invoices/useInvoicesStore.ts -> app/store/accounting/useAccounting.ts -> app/store/accounting/sections/money.ts`

## Hyperedges (group relationships)
- **design-sync bundle build inputs** — _design_sync_notes_synth_entry_mode, _design_sync_notes_default_exports_module, _design_sync_notes_gen_types_mjs, _design_sync_notes_cfg_cssentry, _design_sync_notes_cfg_extrafonts [EXTRACTED 1.00]
- **Invoice store selection via InvoiceStoreKey** — claude_invoicestorecontext, claude_useinvoiceform, claude_draft_editor_stores, claude_invoiceformslice, claude_invoicebody [EXTRACTED 1.00]
- **Append-only stock ledger (کاردکس)** — claude_stock_movements_ledger, claude_makemovement, claude_adjuststock, claude_stockcard [EXTRACTED 1.00]
- **Rock Fact business domains depicted in logo (stone products, warehouse stock, invoicing, accounting)** — app_assets_modern_stone_logo_stone_slabs_motif, app_assets_modern_stone_logo_warehouse_motif, app_assets_modern_stone_logo_invoice_document_motif, app_assets_modern_stone_logo_calculator_motif [INFERRED 0.85]

## Communities (96 total, 20 thin omitted)

### Community 0 - "store/settings/types.ts"
Cohesion: 0.12
Nodes (32): IdentityInput, SettingsSectionDescriptor, useCompanyDataErrors(), useCompanyFieldError(), createBackupSection(), initialBackupSettings, createCompanySection(), initialCompany (+24 more)

### Community 1 - "react"
Cohesion: 0.12
Nodes (24): AdditionalNote(), deliveryPages(), DeliveryReceipt(), InfoBox(), InfoRow(), Props, Note(), ReceiptPage() (+16 more)

### Community 2 - "InstrumentCard.tsx"
Cohesion: 0.08
Nodes (48): ChequeFields(), AMOUNT_CLASS, CARD_CLASS, InstrumentCard(), InstrumentList(), FORM_TEXT, MoneyFormText, EMPTY_CHEQUE (+40 more)

### Community 3 - "helpers/ledger.ts"
Cohesion: 0.13
Nodes (29): count(), KpiTiles(), balanceOf(), balances(), chequesInHand(), moneyInOut(), moneyTotals(), NOT_IN_OR_OUT (+21 more)

### Community 4 - "cheques/columns.tsx"
Cohesion: 0.10
Nodes (37): ChequeFacts(), EMPTY_TITLES, amount, bank, chequeColumns(), dueDate, party(), PARTY_LABELS (+29 more)

### Community 5 - "useIsMobile"
Cohesion: 0.17
Nodes (26): AllocationList(), COLUMNS, NUMBER_COLUMN, MoneyForm, BlockLines(), ExpenseLines(), GoodsLines(), amount() (+18 more)

### Community 6 - "allocations.ts"
Cohesion: 0.12
Nodes (42): ChequeActions(), moveClass(), ChequeMoveForm(), ChequeTimeline(), DOT_CLASS, moveEffect(), moveLabel(), movePicks() (+34 more)

### Community 7 - "cn"
Cohesion: 0.09
Nodes (42): FieldGroup(), FieldLegend(), FieldSeparator(), FieldSet(), PopoverDescription(), PopoverHeader(), PopoverTitle(), SelectLabel (+34 more)

### Community 8 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, add@^2.0.6, class-variance-authority@^0.7.1, date-fns-jalali@^4.1.0-0, lucide-react@^0.562.0, radix-ui@^1.4.3, @radix-ui/react-accordion@^1.2.0, @radix-ui/react-alert-dialog@^1.1.1 (+33 more)

### Community 9 - "row-cards/summary.ts"
Cohesion: 0.06
Nodes (96): BlockCards(), ExpenseCards(), TEXT_INPUT, GoodsCards(), StoneCards(), blockLineSummary(), digits(), expenseLineSummary() (+88 more)

### Community 10 - "segmented-control.tsx"
Cohesion: 0.16
Nodes (19): IconTitle(), SEGMENT_ON, SEGMENT_TRACK, SEGMENT_TRANSITION, SegmentedControlProps, SegmentedOption, SidebarMenuButton(), sidebarMenuButtonVariants (+11 more)

### Community 11 - "MoneyFlow.tsx"
Cohesion: 0.12
Nodes (25): FLOW_SERIES, Legend(), MoneyFlow(), MonthChart, MonthBars(), CONFIG, MonthChart(), MonthTick() (+17 more)

### Community 12 - "useBlockInvoiceStore.ts"
Cohesion: 0.14
Nodes (24): computeBlockTotals(), computePaymentTotals(), computeTotals(), createInvoiceFormSlice(), emptyService(), initialFormState, PaymentInputs, selectFormData() (+16 more)

### Community 13 - "Accounting page (حسابداری) — plan"
Cohesion: 0.15
Nodes (13): PageHeader(), HOME, Customers(), Accounting page (حسابداری) — plan, Architecture, Context, Decisions (the user's answers, 2026-11-13), File layout (aim ≤ ~150 lines per file, one component per file) (+5 more)

### Community 14 - "fields.tsx"
Cohesion: 0.16
Nodes (22): ACCOUNT_ROLE_OPTIONS, DigitsField, DigitsFieldProps, DigitsInputProps, SelectField, SelectFieldProps, TextField, TextFieldProps (+14 more)

### Community 15 - "utils.ts"
Cohesion: 0.17
Nodes (33): BlockRow(), NumberField, ExpenseRow(), GoodsRow(), LineChange, linkChange(), SIZE_FIELDS, StockLine (+25 more)

### Community 16 - "useAccountingStore"
Cohesion: 0.06
Nodes (57): ChequesList(), ChequesSection(), useMoneyDialog(), OverviewSection(), Action, QuickActions(), RecentDocs(), PURCHASE_KIND_OPTIONS (+49 more)

### Community 17 - "package.json"
Cohesion: 0.06
Nodes (31): @fontsource-variable/vazirmatn@^5.2.8, next-themes@^0.4.6, @radix-ui/react-dropdown-menu@^2.1.1, @radix-ui/react-menubar@^1.1.1, @radix-ui/react-navigation-menu@^1.2.0, @radix-ui/react-progress@^1.1.0, @radix-ui/react-select@^2.1.1, @radix-ui/react-separator@^1.1.0 (+23 more)

### Community 18 - "useWarehouse.ts"
Cohesion: 0.11
Nodes (30): newId(), canBeDisabled(), createBlocksSlice(), emptyBlock, createEditorSlice(), createMiscSlice(), emptyMisc, DOCUMENT_REASON (+22 more)

### Community 19 - "restate"
Cohesion: 0.28
Nodes (7): restate(), Restatement, RestateOptions, Reversal, sameTotals(), totals(), Phases (each one is a separate step the user reviews and approves)

### Community 20 - "InvoicesList.tsx"
Cohesion: 0.17
Nodes (19): TodayButton(), invoiceColumns(), INVOICE_KIND_LABELS, InvoiceTypeBadge(), InvoicesList(), KIND_OPTIONS, matches(), normalize() (+11 more)

### Community 21 - "settings/common.tsx"
Cohesion: 0.11
Nodes (23): ACCENT, ACCENTS, ALERT, DANGER, IconComponent, ICONS_BY_NAME, SectionCard(), SectionCardProps (+15 more)

### Community 22 - "Alert"
Cohesion: 0.21
Nodes (13): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogMedia() (+5 more)

### Community 23 - "shadcn components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 24 - "receipts/index.tsx"
Cohesion: 0.16
Nodes (16): AnimatedSections(), TRANSITION, PageTab, ACCENT, IconComponent, ICONS_BY_NAME, RECEIPT_SECTIONS, PlaceholderSection() (+8 more)

### Community 25 - "TypeScript Config"
Cohesion: 0.12
Nodes (16): compilerOptions, esModuleInterop, jsx, lib, module, moduleResolution, noEmit, paths (+8 more)

### Community 26 - "InvoiceEditor.tsx"
Cohesion: 0.19
Nodes (19): BlockTable(), InvoiceBody(), InvoiceActions(), InvoiceEditor(), Saved, useInvoiceSaver(), BLOCK_DRAFT, BlockInvoiceSection() (+11 more)

### Community 27 - "receipts/index.tsx"
Cohesion: 0.31
Nodes (9): PersianCalendar(), getHolidays(), hijriFormatter, HOLIDAY_OVERRIDES, isFriday(), isHoliday(), LUNAR_HOLIDAYS, SOLAR_HOLIDAYS (+1 more)

### Community 28 - "Toast Hook"
Cohesion: 0.11
Nodes (23): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle, toastVariants (+15 more)

### Community 29 - "useWarehouseStore"
Cohesion: 0.25
Nodes (18): useNewStockItem(), BlockWarehouseSection(), ICONS_BY_NAME, WAREHOUSE_SECTIONS, ItemsCard(), ListItem, MiscItemDialog(), MiscWarehouseSection() (+10 more)

### Community 30 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, @babel/core@^7.22.0, babel-plugin-react-compiler@^1.0.0, @babel/preset-typescript@^7.22.0, @locator/babel-jsx@^0.5.1, prettier@^3.7.4, @react-router/dev@^7.10.1, tailwindcss@^4.1.13 (+25 more)

### Community 31 - "Design-sync Previews"
Cohesion: 0.12
Nodes (4): columns, customers, invoiceItems, roleColors

### Community 32 - "Tooling & Theme Docs"
Cohesion: 0.19
Nodes (10): Direct slate/teal/emerald palette usage, Theme token classes, cfg.cssEntry (compiled root-*.css), Tailwind v4 CSS-only config (app/app.css), Warm slate/gray remap and brand-* scale, yarn package manager, yarn typecheck (only static check), Docker deployment (+2 more)

### Community 33 - "InvoiceDetails.tsx"
Cohesion: 0.21
Nodes (27): SectionPlaceholder(), CustomersList(), ROLE_FILTER_OPTIONS, InvoiceTableCard(), RowCountBadge(), CREAM_BODY, AddRowFooter(), ExplanationCard() (+19 more)

### Community 34 - "convertToPersianDigits"
Cohesion: 0.07
Nodes (53): expenseViewColumns(), ReceiptProps, amount(), blockItemColumns, code(), hasValue(), serviceColumns, stoneItemColumns (+45 more)

### Community 35 - "Invoice Architecture Concepts"
Cohesion: 0.17
Nodes (12): Prop-less page-level components, Draft and editor invoice store instances, InvoiceBody (components/invoice/index.tsx), invoiceFormSlice (withTotals), InvoiceKind (stone | block), InvoiceStoreContext / InvoiceStoreKey, Config-based routing (app/routes.ts), selectInvoiceStones / selectInvoiceBlocks (+4 more)

### Community 36 - "Design-sync Bundle Rules"
Cohesion: 0.18
Nodes (10): Sidebar parts require SidebarProvider, componentSrcMap pins, dtsPropsFor overrides for shadcn wrappers, Folder-qualified exports for colliding names, gen-types.mjs prop-contract generator, package.json publishConfig.types, lib/source-kit.mjs component derivation, tsconfigPathsPlugin (lib/bundle.mjs) (+2 more)

### Community 38 - "warehouse/helpers.ts"
Cohesion: 0.15
Nodes (24): renderStock(), sectionTitle(), TransferDialogProps, AREA_INPUTS, calcStoneArea(), deriveStone(), isNegativeVolume(), makeMovement() (+16 more)

### Community 39 - "Button"
Cohesion: 0.19
Nodes (28): ChequeDialog(), FormDialog(), CustomerForm(), PersianDatePicker(), PersianDatePickerProps, SingleCalendar, previewTitle(), ReceiptOutputDialog() (+20 more)

### Community 40 - "helpers/purchaseDraft.ts"
Cohesion: 0.11
Nodes (36): baseOf(), blankBlock(), blankExpense(), blankGoods(), blankStone(), DraftBase, draftFromSaved(), draftOfKind() (+28 more)

### Community 41 - "gen-types Script"
Cohesion: 0.20
Nodes (6): files, lines, out, root, specifier(), srcDir

### Community 42 - "invoices/helpers.ts"
Cohesion: 0.23
Nodes (18): BLOCK_INPUTS, BuyerResolution, canEditInvoice(), finalizeInvoice(), invoiceProblems(), isBlank(), isFilledBlock(), isFilledService() (+10 more)

### Community 43 - "root.tsx"
Cohesion: 0.15
Nodes (10): streamTimeout, RFC-9110, isbot@^5.1.32, react-dom@^19.2.3, react-router@^7.10.1, @react-router/node@^7.10.1, isbot, react-dom (+2 more)

### Community 44 - "Stock Ledger Concepts"
Cohesion: 0.25
Nodes (8): Rock Fact design system, adjustStock (adjustment with reason), makeMovement helper, Rock Fact (rock-fact) app, Sliced Zustand stores, Append-only stock movements (کاردکس), StockCard (کاردکس tab), Warehouse editor slice

### Community 45 - "Design-sync Pipeline"
Cohesion: 0.31
Nodes (5): .design-sync/default-exports.ts re-export module, /design-login upload authorization, design-sync pipeline, [EXPORT_COLLISION] synth-entry artifact, window.RockFact bundle global

### Community 46 - "TablePagination.tsx"
Cohesion: 0.28
Nodes (13): DataTableFooter(), FLOATING, TablePagination(), TablePaginationProps, SURFACE, Pagination(), PaginationContent(), PaginationEllipsis() (+5 more)

### Community 47 - "AllocationList.tsx"
Cohesion: 0.11
Nodes (23): BLOCK_LINE_COLUMNS, BLOCK_TABLE, EXPENSE_COLUMNS, EXPENSE_TABLE, GOODS_COLUMNS, GOODS_TABLE, STONE_LINE_COLUMNS, STONE_TABLE (+15 more)

### Community 48 - "Design-sync Conventions"
Cohesion: 0.29
Nodes (7): Button variant and size props, Customer card example (Card + Table), dir=rtl on each Persian container, Destructive button dark-text render warn, Preview story format, Undefined --destructive-foreground, Per-container dir=rtl

### Community 50 - "Invoice Saving Concepts"
Cohesion: 0.29
Nodes (7): Shared Alert dialog (warehouse/Alert.tsx), Generic DataTable with DataTableColumn, Sales invoice locking (isLocked), InvoicesSection (list / detail / editor), saveInvoice (validate, number, finalize), useInvoiceSaver, useInvoicesStore (saved invoices)

### Community 51 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, format:check, start, typecheck

### Community 52 - "jalali.ts"
Cohesion: 0.13
Nodes (25): DATE_OPTIONS, DateFilterPopover(), DateFilterPopoverProps, DateRangePanel(), DateRangePanelProps, DateRangePicker, TodayButtonProps, filterTriggerActiveClass (+17 more)

### Community 53 - "Fonts & Printing"
Cohesion: 0.33
Nodes (5): Samim body font and font-vazirmatn for print, cfg.extraFonts (Samim, Vazirmatn), Samim body font, font-vazirmatn for print, receiptPager / salesReceiptPager, Receipt printing (receiptOutputDialog, window.print)

### Community 60 - "store/types.ts"
Cohesion: 0.10
Nodes (49): FloatingHeader(), deliveryTableItems, InvoiceTableItem, RECEIPT_ROW_NUMBER, RECEIPT_ROW_NUMBER_CELL, ReceiptColumnLabel(), salesTableItems, BlockDeliveryTable() (+41 more)

### Community 61 - "formatRials"
Cohesion: 0.10
Nodes (45): LINKED, NONE, SettlementList(), detailOf(), partyOf(), PurchaseColumnContext, purchaseColumns(), documentName() (+37 more)

### Community 62 - "useInvoiceForm.ts"
Cohesion: 0.21
Nodes (12): InvoiceItemsCard(), BlockInvoiceState, InvoiceFormState, InvoiceState, BLOCK_STORES, InvoiceMode, STONE_STORES, useAddInvoiceItem() (+4 more)

### Community 63 - "routes/constants.ts"
Cohesion: 0.27
Nodes (11): ACCOUNTING, CARGO, CUSTOMER_REGISTER, DOC_REQUEST, INFO, PRIVATE_INVOICE, PURCHASE_REG, RECEIPT_ISSUE (+3 more)

### Community 64 - "root.tsx"
Cohesion: 0.25
Nodes (3): Header(), Toaster(), App()

### Community 65 - "helpers/money.ts"
Cohesion: 0.09
Nodes (57): defaultAccount(), FormState, initialState(), newInstrument(), ownsCheque(), switchMethod(), useMoneyForm(), allocatedTo() (+49 more)

### Community 66 - "MoneyList.tsx"
Cohesion: 0.09
Nodes (25): amount, date, direction, method, MONEY_CARD_COLUMNS, MONEY_COLUMNS, number, person (+17 more)

### Community 67 - "customers/helpers.ts"
Cohesion: 0.08
Nodes (64): PersonPicker(), customerColumns, PERSON_TYPE_OPTIONS, roleColors, SALE_RATE_OPTIONS, BuyerInput(), buyerInputClass, CustomerOption() (+56 more)

### Community 68 - "PageTabs.tsx"
Cohesion: 0.38
Nodes (8): MobilePageTabs(), PageTabs(), PageTabsProps, SettingsTopBar(), SettingsMobileTablist(), TabsList, TabsTrigger, Settings()

### Community 69 - "field.tsx"
Cohesion: 0.47
Nodes (9): FieldShell(), LogoHandler, StampUploader(), StampUploaderProps, Field(), FieldDescription(), FieldError(), FieldLabel() (+1 more)

### Community 70 - "The ledger (`app/store/accounting/sections/ledger.ts`)"
Cohesion: 0.20
Nodes (16): MoneySummary(), PersonBalance(), MoneyPrefill, MoneyDialog(), MoneyList(), MoneySection(), MoneyTiles(), NewDocButtons() (+8 more)

### Community 71 - "NumberingSection.tsx"
Cohesion: 0.19
Nodes (16): ChequePicker(), AccountSelect(), NONE, ToggleRow(), BackupSection(), CURRENT_JALALI_YEAR, Months, Years (+8 more)

### Community 72 - "DataTable.tsx"
Cohesion: 0.29
Nodes (11): LIST_NUMBER_COLUMN, DataTableProps, DataTableCard(), DataTableCardProps, roleOf(), DataTableRow(), DataTableRowProps, rowStateClass() (+3 more)

### Community 73 - "Modern Stone Logo (Rock Fact brand mark)"
Cohesion: 0.32
Nodes (8): Modern Stone Logo (Rock Fact brand mark), Calculator icon (accounting), Dark hexagonal shield frame, Embedded base64 PNG raster (1174x1254 RGBA), Gold/bronze swoosh accent, Invoice document icon, Marble and stone slab motif, Warehouse with shelved stone blocks motif

### Community 74 - "recentRows.ts"
Cohesion: 0.14
Nodes (32): methodText(), newestFirst(), purposeText(), useMoneyRows(), chequeRows(), moneyRows(), nameOf(), newestFirst() (+24 more)

### Community 75 - "warehouse/constants.ts"
Cohesion: 0.13
Nodes (17): blockFormFields, FieldTypes, CALCULATED, NUMBER, PRICE, TEXT, goodsCodeField, goodsUnitField (+9 more)

### Community 76 - "StockCard.tsx"
Cohesion: 0.39
Nodes (8): stockUnit(), amountClass(), COLUMNS, describe(), isDocument(), sectionTitle(), signedDelta(), StockCard()

### Community 77 - "home.tsx"
Cohesion: 0.32
Nodes (4): dashboardItems, DashboardCard(), DashboardCardProps, Home()

### Community 78 - "DateRangePicker.client.tsx"
Cohesion: 0.47
Nodes (5): DateRangePicker(), DateRangePickerProps, fromDay(), RangeCalendar, toDay()

### Community 79 - "SectionPlaceholder.tsx"
Cohesion: 0.70
Nodes (3): ACCOUNTING_SECTIONS, AccountingSection, AccountingTabId

### Community 80 - "ListHeader.tsx"
Cohesion: 0.40
Nodes (10): clearFilters(), isFilterActive(), resetFilter(), FilterSheet(), FilterSheetProps, ListHeader(), ListHeaderProps, ListFilter (+2 more)

### Community 81 - "BulletTextarea.tsx"
Cohesion: 0.48
Nodes (6): BulletTextarea(), BulletTextareaProps, displayCaret(), fromDisplay(), toDisplay(), TextareaProps

### Community 82 - "ItemDialog.tsx"
Cohesion: 0.27
Nodes (10): TabsContent, Textarea, FormFieldConfig, DialogItem, ItemDialogProps, ItemForm(), ItemFormProps, WarehouseGateProps (+2 more)

### Community 86 - "warehouse/columns.tsx"
Cohesion: 0.14
Nodes (19): EMPTY, ViewHeader(), FieldContent(), FieldTitle(), blockColumns, goodsCodeColumn, goodsUnitColumn, miscColumns (+11 more)

## Ambiguous Edges - Review These
- `Direct slate/teal/emerald palette usage` → `Warm slate/gray remap and brand-* scale`  [AMBIGUOUS]
  .design-sync/conventions.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER`, `TEXT`, `CALCULATED` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 359 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `useIsMobile` to `store/settings/types.ts`, `react`, `InstrumentCard.tsx`, `helpers/ledger.ts`, `cheques/columns.tsx`, `allocations.ts`, `cn`, `dependencies`, `row-cards/summary.ts`, `segmented-control.tsx`, `MoneyFlow.tsx`, `Accounting page (حسابداری) — plan`, `fields.tsx`, `utils.ts`, `useAccountingStore`, `package.json`, `InvoicesList.tsx`, `settings/common.tsx`, `Alert`, `receipts/index.tsx`, `InvoiceEditor.tsx`, `receipts/index.tsx`, `Toast Hook`, `useWarehouseStore`, `InvoiceDetails.tsx`, `convertToPersianDigits`, `warehouse/helpers.ts`, `Button`, `root.tsx`, `TablePagination.tsx`, `AllocationList.tsx`, `jalali.ts`, `store/types.ts`, `formatRials`, `useInvoiceForm.ts`, `root.tsx`, `helpers/money.ts`, `MoneyList.tsx`, `customers/helpers.ts`, `PageTabs.tsx`, `field.tsx`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `NumberingSection.tsx`, `DataTable.tsx`, `warehouse/constants.ts`, `StockCard.tsx`, `DateRangePicker.client.tsx`, `SectionPlaceholder.tsx`, `ListHeader.tsx`, `BulletTextarea.tsx`, `ItemDialog.tsx`, `warehouse/columns.tsx`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `cn()` (e.g. with `accounting-files.md` and `prefer-shadcn-components.md`) actually correct?**
  _`cn()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/settings/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11707317073170732 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `store/settings/types.ts`, `react`, `InstrumentCard.tsx`, `cheques/columns.tsx`, `useIsMobile`, `allocations.ts`, `row-cards/summary.ts`, `segmented-control.tsx`, `MoneyFlow.tsx`, `fields.tsx`, `utils.ts`, `useAccountingStore`, `InvoicesList.tsx`, `settings/common.tsx`, `Alert`, `receipts/index.tsx`, `Toast Hook`, `InvoiceDetails.tsx`, `convertToPersianDigits`, `Button`, `TablePagination.tsx`, `invoice-table-restyle.md`, `jalali.ts`, `store/types.ts`, `formatRials`, `MoneyList.tsx`, `customers/helpers.ts`, `PageTabs.tsx`, `field.tsx`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `NumberingSection.tsx`, `DataTable.tsx`, `recentRows.ts`, `StockCard.tsx`, `home.tsx`, `ListHeader.tsx`, `ItemDialog.tsx`, `warehouse/columns.tsx`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `convertToPersianDigits()` (e.g. with `accounting-design.md` and `accounting-files.md`) actually correct?**
  _`convertToPersianDigits()` has 4 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Direct slate/teal/emerald palette usage` and `Warm slate/gray remap and brand-* scale`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._