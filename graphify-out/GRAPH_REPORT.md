# Graph Report - TheRockAccounting  (2026-11-27)

## Corpus Check
- 365 files · ~105,491 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .css 1, .ico 1)

## Summary
- 1800 nodes · 7360 edges · 80 communities (70 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 215 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `be18b730`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- convertToEnDigits
- warehouse/helpers.ts
- index.ts
- package.json
- @radix-ui/react-label
- InvoiceDetails.tsx
- receipts/index.tsx
- cn
- TableBody
- summary.ts
- toggle-group.tsx
- lucide-react
- The ledger (`app/store/accounting/sections/ledger.ts`)
- FilterSheet.tsx
- Modern Stone Logo (Rock Fact brand mark)
- TableCell
- StockCard.tsx
- sections/treasury.ts
- useWarehouse.ts
- store/types.ts
- ServiceItem
- useSettingsStore
- Alert
- shadcn components.json
- ServiceCardBody.tsx
- TypeScript Config
- CustomerForm.tsx
- PersianCalendar.tsx
- Toast Hook
- useWarehouseStore
- devDependencies
- Design-sync Previews
- Tooling & Theme Docs
- useIsMobile
- receipt.tsx
- Invoice Architecture Concepts
- Design-sync Bundle Rules
- graphify
- useInvoiceForm.ts
- InvoicesList.tsx
- sections/purchases.ts
- gen-types Script
- accounting/index.tsx
- root.tsx
- Stock Ledger Concepts
- Design-sync Pipeline
- convertToPersianDigits
- lucide-react
- Design-sync Conventions
- useAccountingStore
- Invoice Saving Concepts
- Package Scripts
- jalali.ts
- Fonts & Printing
- graphify Rules
- Persian Digits & Rial
- Client-only Code & Jalali Dates
- alphaAgent Template
- React Compiler Plugin
- motion
- Button
- services/ServicesTable.tsx
- default-exports.ts
- invoice-table-restyle.md
- Accounting page (حسابداری) — plan
- warehouse/types.ts
- segmented-control.tsx
- PersonPicker.tsx
- routes/constants.ts
- delivery/index.tsx
- invoice/common.tsx
- invoices/types.ts
- RowCard.tsx
- helpers/purchaseDraft.ts
- DateFilter.tsx
- invoice/Table.tsx
- PageHeader
- FieldTypes
- @radix-ui/react-tooltip@^1.1.4

## God Nodes (most connected - your core abstractions)
1. `cn()` - 245 edges
2. `react` - 222 edges
3. `convertToPersianDigits()` - 183 edges
4. `lucide-react` - 71 edges
5. `Button` - 59 edges
6. `convertToEnDigits()` - 55 edges
7. `useWarehouseStore` - 52 edges
8. `useAccountingStore` - 51 edges
9. `Input` - 49 edges
10. `Card` - 46 edges

## Surprising Connections (you probably didn't know these)
- `Context` --references--> `DataTable()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/data-table/DataTable.tsx
- `Phases (each one is a separate step the user reviews and approves)` --references--> `restate()`  [INFERRED]
  .claude/plans/accounting-page.md → app/lib/ledger.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `DocView`  [INFERRED]
  .claude/plans/accounting-page.md → app/store/accounting/types/navigation.ts
- `Accounting page (حسابداری) — plan` --references--> `PurchasesList()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/purchases/PurchasesList.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `PurchasesSection()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/purchases/PurchasesSection.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **design-sync bundle build inputs** — _design_sync_notes_synth_entry_mode, _design_sync_notes_default_exports_module, _design_sync_notes_gen_types_mjs, _design_sync_notes_cfg_cssentry, _design_sync_notes_cfg_extrafonts [EXTRACTED 1.00]
- **Invoice store selection via InvoiceStoreKey** — claude_invoicestorecontext, claude_useinvoiceform, claude_draft_editor_stores, claude_invoiceformslice, claude_invoicebody [EXTRACTED 1.00]
- **Append-only stock ledger (کاردکس)** — claude_stock_movements_ledger, claude_makemovement, claude_adjuststock, claude_stockcard [EXTRACTED 1.00]
- **Rock Fact business domains depicted in logo (stone products, warehouse stock, invoicing, accounting)** — app_assets_modern_stone_logo_stone_slabs_motif, app_assets_modern_stone_logo_warehouse_motif, app_assets_modern_stone_logo_invoice_document_motif, app_assets_modern_stone_logo_calculator_motif [INFERRED 0.85]

## Communities (80 total, 10 thin omitted)

### Community 0 - "convertToEnDigits"
Cohesion: 0.18
Nodes (21): DateRangePicker, DateRangePicker(), DateRangePickerProps, fromDay(), RangeCalendar, toDay(), DateInput(), PersianDatePicker (+13 more)

### Community 1 - "warehouse/helpers.ts"
Cohesion: 0.12
Nodes (29): renderStock(), stoneFormFields, TransferDialogProps, can(), AREA_INPUTS, calcStoneArea(), deriveStone(), formatQuantity() (+21 more)

### Community 2 - "index.ts"
Cohesion: 0.12
Nodes (24): PurchaseColumnContext, PurchaseContext, createCategoriesSlice(), isTaken(), SEED_NAMES, seedCategories, createLedgerSlice(), createNavigationSlice() (+16 more)

### Community 3 - "package.json"
Cohesion: 0.03
Nodes (84): dependencies, add@^2.0.6, clsx@^2.1.1, @fontsource-variable/vazirmatn@^5.2.8, @hassanmojab/react-modern-calendar-datepicker@^3.1.7, lucide-react@^0.562.0, next-themes@^0.4.6, @radix-ui/react-accordion@^1.2.0 (+76 more)

### Community 5 - "InvoiceDetails.tsx"
Cohesion: 0.17
Nodes (24): Field(), InvoiceDetails(), SummaryRow(), InvoicesSection(), newCustomerProblems(), BLOCK_INPUTS, BuyerResolution, canEditInvoice() (+16 more)

### Community 6 - "receipts/index.tsx"
Cohesion: 0.17
Nodes (14): TRANSITION, PageTab, ACCENT, IconComponent, ICONS_BY_NAME, RECEIPT_SECTIONS, PlaceholderSection(), PlaceholderSectionProps (+6 more)

### Community 7 - "cn"
Cohesion: 0.10
Nodes (34): FieldGroup(), FieldLegend(), FieldSeparator(), FieldSet(), SelectLabel, SelectSeparator, Separator(), SidebarContent() (+26 more)

### Community 8 - "TableBody"
Cohesion: 0.23
Nodes (11): ReceiptTableProps, DeliveryTableBody(), DeliveryTableBodyProps, Body(), Row(), TableProps, UpperTable(), SalesTableProps (+3 more)

### Community 9 - "summary.ts"
Cohesion: 0.20
Nodes (22): BLOCK_ROW_FIELDS, BlockRowField, BLOCK_MEASURE_UNIT, BLOCK_PRICE_LABEL, BLOCK_SIZE_FIELDS, SERVICE_PRICE_LABEL, STONE_MEASURE_UNIT, STONE_PRICE_LABEL (+14 more)

### Community 10 - "toggle-group.tsx"
Cohesion: 0.31
Nodes (8): ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants, class-variance-authority@^0.7.1, radix-ui@^1.4.3, class-variance-authority, radix-ui

### Community 11 - "lucide-react"
Cohesion: 0.33
Nodes (8): PURCHASE_KIND_OPTIONS, matches(), normalize(), PurchasesList(), PurchasesSection(), ListEmpty(), ListEmptyProps, lucide-react

### Community 12 - "The ledger (`app/store/accounting/sections/ledger.ts`)"
Cohesion: 0.20
Nodes (22): BlockLines(), ExpenseLines(), GoodsLines(), amount(), goodsOptions(), LineChange, linkChange(), SIZE_FIELDS (+14 more)

### Community 13 - "FilterSheet.tsx"
Cohesion: 0.32
Nodes (12): FilterSheet(), Sheet(), SheetClose(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay() (+4 more)

### Community 14 - "Modern Stone Logo (Rock Fact brand mark)"
Cohesion: 0.32
Nodes (8): Modern Stone Logo (Rock Fact brand mark), Calculator icon (accounting), Dark hexagonal shield frame, Embedded base64 PNG raster (1174x1254 RGBA), Gold/bronze swoosh accent, Invoice document icon, Marble and stone slab motif, Warehouse with shelved stone blocks motif

### Community 15 - "TableCell"
Cohesion: 0.08
Nodes (56): BlockRow(), NumberField, BLOCK_LINE_COLUMNS, BLOCK_TABLE, EXPENSE_COLUMNS, EXPENSE_TABLE, GOODS_COLUMNS, GOODS_TABLE (+48 more)

### Community 16 - "StockCard.tsx"
Cohesion: 0.31
Nodes (11): formatDateTime(), formatNumber(), isolateNegative(), stockUnit(), amountClass(), COLUMNS, describe(), isDocument() (+3 more)

### Community 17 - "sections/treasury.ts"
Cohesion: 0.11
Nodes (34): restate(), Restatement, RestateOptions, Reversal, sameTotals(), totals(), balanceOf(), balances() (+26 more)

### Community 18 - "useWarehouse.ts"
Cohesion: 0.15
Nodes (18): newId(), canBeDisabled(), createBlocksSlice(), createEditorSlice(), createMiscSlice(), emptyMisc, createNavigationSlice(), createRawSlice() (+10 more)

### Community 19 - "store/types.ts"
Cohesion: 0.17
Nodes (19): InvoiceTableItem, RECEIPT_ROW_NUMBER, RECEIPT_ROW_NUMBER_CELL, blockDeliveryTableItems, BlockDeliveryTableProps, ReceiptPageProps, blockSalesTableItems, BlockSalesTableProps (+11 more)

### Community 20 - "ServiceItem"
Cohesion: 0.16
Nodes (17): ReceiptProps, CustomerInfoBox(), CustomerInfoBoxProps, RequestProduct(), Body(), Row(), LowerTable(), RequestReceiptHeader() (+9 more)

### Community 21 - "useSettingsStore"
Cohesion: 0.11
Nodes (21): ACCENT, ACCENTS, ALERT, DANGER, IconComponent, SectionCard(), SectionCardProps, Segmented() (+13 more)

### Community 22 - "Alert"
Cohesion: 0.25
Nodes (14): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogMedia() (+6 more)

### Community 23 - "shadcn components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 24 - "ServiceCardBody.tsx"
Cohesion: 0.25
Nodes (14): normalize(), PersianNumericInput(), PersianNumericInputProps, toPersianDisplay(), BlockCardBody(), NumberField(), PriceStrip(), ServiceCardBody() (+6 more)

### Community 25 - "TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, baseUrl, esModuleInterop, jsx, lib, module, moduleResolution, noEmit (+9 more)

### Community 26 - "CustomerForm.tsx"
Cohesion: 0.05
Nodes (84): customerColumns, ACCOUNT_ROLE_OPTIONS, PERSON_TYPE_OPTIONS, roleColors, SALE_RATE_OPTIONS, DigitsField, TextField, ToggleField (+76 more)

### Community 27 - "PersianCalendar.tsx"
Cohesion: 0.15
Nodes (15): dashboardItems, DashboardCard(), DashboardCardProps, PersianCalendar(), getHolidays(), hijriFormatter, HOLIDAY_OVERRIDES, isFriday() (+7 more)

### Community 28 - "Toast Hook"
Cohesion: 0.11
Nodes (23): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle, toastVariants (+15 more)

### Community 29 - "useWarehouseStore"
Cohesion: 0.18
Nodes (23): BlockWarehouseSection(), blockColumns, IconComponent, ICONS_BY_NAME, WAREHOUSE_SECTIONS, WarehouseSectionDescriptor, blockFormFields, ItemsCard() (+15 more)

### Community 30 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, @babel/core@^7.22.0, babel-plugin-react-compiler@^1.0.0, @babel/preset-typescript@^7.22.0, @locator/babel-jsx@^0.5.1, prettier@^3.7.4, @react-router/dev@^7.10.1, tailwindcss@^4.1.13 (+25 more)

### Community 31 - "Design-sync Previews"
Cohesion: 0.12
Nodes (4): columns, customers, invoiceItems, roleColors

### Community 32 - "Tooling & Theme Docs"
Cohesion: 0.19
Nodes (10): Direct slate/teal/emerald palette usage, Theme token classes, cfg.cssEntry (compiled root-*.css), Tailwind v4 CSS-only config (app/app.css), Warm slate/gray remap and brand-* scale, yarn package manager, yarn typecheck (only static check), Docker deployment (+2 more)

### Community 33 - "useIsMobile"
Cohesion: 0.27
Nodes (11): MobilePageTabs(), PageTabsProps, ICONS_BY_NAME, SETTINGS_SECTIONS, SettingsTopBar(), SettingsMobileTablist(), SettingsSectionDescriptor, TabsList (+3 more)

### Community 34 - "receipt.tsx"
Cohesion: 0.15
Nodes (21): AdditionalNote(), InfoBox(), InfoRow(), Props, Note(), ReceiptPage(), Divider(), MetaRow() (+13 more)

### Community 35 - "Invoice Architecture Concepts"
Cohesion: 0.17
Nodes (12): Prop-less page-level components, Draft and editor invoice store instances, InvoiceBody (components/invoice/index.tsx), invoiceFormSlice (withTotals), InvoiceKind (stone | block), InvoiceStoreContext / InvoiceStoreKey, Config-based routing (app/routes.ts), selectInvoiceStones / selectInvoiceBlocks (+4 more)

### Community 36 - "Design-sync Bundle Rules"
Cohesion: 0.18
Nodes (10): Sidebar parts require SidebarProvider, componentSrcMap pins, dtsPropsFor overrides for shadcn wrappers, Folder-qualified exports for colliding names, gen-types.mjs prop-contract generator, package.json publishConfig.types, lib/source-kit.mjs component derivation, tsconfigPathsPlugin (lib/bundle.mjs) (+2 more)

### Community 38 - "useInvoiceForm.ts"
Cohesion: 0.15
Nodes (26): BlockTable(), blockTableItems, InvoiceActions(), BlockRowCards(), blockTotalStats(), InvoiceEditor(), InvoiceViewHeader(), Saved (+18 more)

### Community 39 - "InvoicesList.tsx"
Cohesion: 0.26
Nodes (13): TodayButton(), inDateRange(), invoiceColumns(), INVOICE_KIND_LABELS, InvoiceTypeBadge(), InvoicesList(), KIND_OPTIONS, matches() (+5 more)

### Community 40 - "sections/purchases.ts"
Cohesion: 0.13
Nodes (34): measure(), PurchaseTotalBar(), purchaseTotalStats(), BLOCK_INPUTS, deriveBlockLine(), deriveGoodsLine(), deriveLines(), deriveStoneLine() (+26 more)

### Community 41 - "gen-types Script"
Cohesion: 0.20
Nodes (6): files, lines, out, root, specifier(), srcDir

### Community 42 - "accounting/index.tsx"
Cohesion: 0.30
Nodes (9): ChequesSection(), ACCOUNTING_SECTIONS, AccountingSection, MoneySection(), OverviewSection(), SectionPlaceholder(), TreasurySection(), SECTION_COMPONENTS (+1 more)

### Community 43 - "root.tsx"
Cohesion: 0.10
Nodes (13): Header(), Toaster(), streamTimeout, App(), RFC-9110, isbot@^5.1.32, react-dom@^19.2.3, react-router@^7.10.1 (+5 more)

### Community 44 - "Stock Ledger Concepts"
Cohesion: 0.25
Nodes (8): Rock Fact design system, adjustStock (adjustment with reason), makeMovement helper, Rock Fact (rock-fact) app, Sliced Zustand stores, Append-only stock movements (کاردکس), StockCard (کاردکس tab), Warehouse editor slice

### Community 45 - "Design-sync Pipeline"
Cohesion: 0.31
Nodes (5): .design-sync/default-exports.ts re-export module, /design-login upload authorization, design-sync pipeline, [EXPORT_COLLISION] synth-entry artifact, window.RockFact bundle global

### Community 46 - "convertToPersianDigits"
Cohesion: 0.12
Nodes (33): totalAmountStat(), amount(), PaymentSummary(), rial(), BlockSalesTable(), SalesTableFooter(), SalesInvoice(), salesPages() (+25 more)

### Community 47 - "lucide-react"
Cohesion: 0.06
Nodes (95): AccountSelect(), CustomersList(), ROLE_FILTER_OPTIONS, DigitsFieldProps, FieldShell(), SelectField, SelectFieldProps, TextFieldProps (+87 more)

### Community 48 - "Design-sync Conventions"
Cohesion: 0.29
Nodes (7): Button variant and size props, Customer card example (Card + Table), dir=rtl on each Persian container, Destructive button dark-text render warn, Preview story format, Undefined --destructive-foreground, Per-container dir=rtl

### Community 49 - "useAccountingStore"
Cohesion: 0.15
Nodes (31): detailOf(), partyOf(), purchaseColumns(), documentName(), PURCHASE_KIND_LABELS, PURCHASE_KIND_SWITCH, PURCHASE_LINES_TITLE, PurchaseKindBadge() (+23 more)

### Community 50 - "Invoice Saving Concepts"
Cohesion: 0.29
Nodes (7): Shared Alert dialog (warehouse/Alert.tsx), Generic DataTable with DataTableColumn, Sales invoice locking (isLocked), InvoicesSection (list / detail / editor), saveInvoice (validate, number, finalize), useInvoiceSaver, useInvoicesStore (saved invoices)

### Community 51 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, format:check, start, typecheck

### Community 52 - "jalali.ts"
Cohesion: 0.22
Nodes (15): DATE_OPTIONS, DateFilterPopover(), DateRangePanel(), dateRange(), useDateFilter(), useToday(), DatePreset, dayLabel() (+7 more)

### Community 53 - "Fonts & Printing"
Cohesion: 0.33
Nodes (5): Samim body font and font-vazirmatn for print, cfg.extraFonts (Samim, Vazirmatn), Samim body font, font-vazirmatn for print, receiptPager / salesReceiptPager, Receipt printing (receiptOutputDialog, window.print)

### Community 61 - "Button"
Cohesion: 0.16
Nodes (31): CustomerForm(), PersianDatePicker(), PersianDatePickerProps, SingleCalendar, previewTitle(), ReceiptOutputDialog(), switchTriggerClass, Button (+23 more)

### Community 62 - "services/ServicesTable.tsx"
Cohesion: 0.33
Nodes (11): RowCardList(), RowCardTotals(), SavedRowCards(), SavedServiceCards(), ServiceRowCards(), serviceTotalStats(), servicesTableItems, InvoiceServices() (+3 more)

### Community 63 - "default-exports.ts"
Cohesion: 0.15
Nodes (20): IdentityField(), IdentityFieldProps, IdentityPart, INPUT, CARD_TEXT_SIZE, StoneCodeInputProps, StoneTypeInputProps, SuggestInputProps (+12 more)

### Community 64 - "invoice-table-restyle.md"
Cohesion: 0.09
Nodes (32): LIST_NUMBER_COLUMN, DataTable(), DataTableProps, DataTableCard(), DataTableCardProps, roleOf(), DataTableFooter(), DataTableRow() (+24 more)

### Community 65 - "Accounting page (حسابداری) — plan"
Cohesion: 0.25
Nodes (7): Accounting page (حسابداری) — plan, Context, Decisions (the user's answers, 2026-11-13), File layout (aim ≤ ~150 lines per file, one component per file), Page and design, Phases (each one is a separate step the user reviews and approves), Verification

### Community 66 - "warehouse/types.ts"
Cohesion: 0.14
Nodes (19): goodsCodeColumn, goodsUnitColumn, miscColumns, rawColumns, stoneColumns, categoryColors, goodsCodeField, goodsUnitField (+11 more)

### Community 67 - "segmented-control.tsx"
Cohesion: 0.23
Nodes (14): IconTitle(), SEGMENT_ON, SEGMENT_TRACK, SEGMENT_TRANSITION, SegmentedControl(), SegmentedControlProps, SegmentedOption, SidebarMenuButton() (+6 more)

### Community 68 - "PersonPicker.tsx"
Cohesion: 0.42
Nodes (12): PersonPicker(), BuyerInput(), buyerInputClass, CustomerOption(), matchesCustomer(), useActiveCustomers(), SuggestInput(), Permission (+4 more)

### Community 69 - "routes/constants.ts"
Cohesion: 0.27
Nodes (11): ACCOUNTING, CARGO, CUSTOMER_REGISTER, DOC_REQUEST, INFO, PRIVATE_INVOICE, PURCHASE_REG, RECEIPT_ISSUE (+3 more)

### Community 70 - "delivery/index.tsx"
Cohesion: 0.33
Nodes (9): BlockDeliveryTable(), deliveryPages(), DeliveryReceipt(), ReceiptTable(), DeliveryTableFooter(), DeliveryTableFooterProps, TableFooter(), receiptPager() (+1 more)

### Community 71 - "invoice/common.tsx"
Cohesion: 0.26
Nodes (15): FloatingHeader(), deliveryTableItems, ReceiptColumnLabel(), requestLowerTableItems, requestUpperTableItems, salesTableItems, DeliveryTableHeader(), DeliveryTableHeaderProps (+7 more)

### Community 72 - "invoices/types.ts"
Cohesion: 0.19
Nodes (11): DateFilterPopoverProps, DateFilterValue, DocTabId, DocView, ListFilters, ListTabId, InvoiceDateFilter, InvoiceFilters (+3 more)

### Community 73 - "RowCard.tsx"
Cohesion: 0.26
Nodes (10): BODY_VARIANTS, EditingLabel(), RowCard(), RowCardProps, SummaryLine(), CARD_TRANSITION, RowCardListProps, EASE (+2 more)

### Community 74 - "helpers/purchaseDraft.ts"
Cohesion: 0.15
Nodes (28): baseOf(), blankBlock(), blankExpense(), blankGoods(), blankStone(), DraftBase, draftFromSaved(), draftOfKind() (+20 more)

### Community 75 - "DateFilter.tsx"
Cohesion: 0.18
Nodes (10): DateRangePanelProps, TodayButtonProps, filterTriggerActiveClass, filterTriggerClass, Popover(), PopoverDescription(), PopoverHeader(), PopoverTitle() (+2 more)

### Community 76 - "invoice/Table.tsx"
Cohesion: 0.36
Nodes (9): invoiceTableItems, InvoiceItemsCard(), StoneCardBody(), StoneRowCards(), stoneTotalStats(), InvoiceTable(), useAddInvoiceItem(), useInvoiceItemCount() (+1 more)

### Community 77 - "PageHeader"
Cohesion: 0.33
Nodes (8): AnimatedSections(), PageTabs(), PageHeader(), Accounting(), HOME, Customers(), ReceiptIssue(), Warehouse()

### Community 78 - "FieldTypes"
Cohesion: 0.33
Nodes (6): FieldTypes, CALCULATED, NUMBER, PRICE, TEXT, FormFieldProps

## Ambiguous Edges - Review These
- `Direct slate/teal/emerald palette usage` → `Warm slate/gray remap and brand-* scale`  [AMBIGUOUS]
  .design-sync/conventions.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER`, `TEXT`, `CALCULATED` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 299 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `receipt.tsx` to `convertToEnDigits`, `warehouse/helpers.ts`, `package.json`, `InvoiceDetails.tsx`, `receipts/index.tsx`, `cn`, `TableBody`, `summary.ts`, `toggle-group.tsx`, `lucide-react`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `FilterSheet.tsx`, `TableCell`, `StockCard.tsx`, `store/types.ts`, `ServiceItem`, `useSettingsStore`, `Alert`, `ServiceCardBody.tsx`, `CustomerForm.tsx`, `PersianCalendar.tsx`, `Toast Hook`, `useWarehouseStore`, `useIsMobile`, `useInvoiceForm.ts`, `InvoicesList.tsx`, `sections/purchases.ts`, `accounting/index.tsx`, `root.tsx`, `convertToPersianDigits`, `lucide-react`, `useAccountingStore`, `jalali.ts`, `Button`, `services/ServicesTable.tsx`, `default-exports.ts`, `invoice-table-restyle.md`, `warehouse/types.ts`, `segmented-control.tsx`, `PersonPicker.tsx`, `delivery/index.tsx`, `invoice/common.tsx`, `RowCard.tsx`, `DateFilter.tsx`, `invoice/Table.tsx`, `PageHeader`?**
  _High betweenness centrality (0.182) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `convertToPersianDigits()` (e.g. with `accounting-design.md` and `accounting-review-later.md`) actually correct?**
  _`convertToPersianDigits()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `warehouse/helpers.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `convertToEnDigits`, `InvoiceDetails.tsx`, `receipts/index.tsx`, `TableBody`, `toggle-group.tsx`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `FilterSheet.tsx`, `TableCell`, `StockCard.tsx`, `useSettingsStore`, `Alert`, `ServiceCardBody.tsx`, `CustomerForm.tsx`, `PersianCalendar.tsx`, `Toast Hook`, `useIsMobile`, `receipt.tsx`, `InvoicesList.tsx`, `convertToPersianDigits`, `lucide-react`, `useAccountingStore`, `jalali.ts`, `Button`, `services/ServicesTable.tsx`, `default-exports.ts`, `invoice-table-restyle.md`, `segmented-control.tsx`, `PersonPicker.tsx`, `delivery/index.tsx`, `invoice/common.tsx`, `RowCard.tsx`, `DateFilter.tsx`, `PageHeader`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12043010752688173 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Direct slate/teal/emerald palette usage` and `Warm slate/gray remap and brand-* scale`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._