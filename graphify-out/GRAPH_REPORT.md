# Graph Report - TheRockAccounting  (2026-11-26)

## Corpus Check
- 325 files · ~93,460 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .css 1, .ico 1)

## Summary
- 1656 nodes · 6286 edges · 90 communities (67 shown, 23 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 171 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3460a255`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StockCard.tsx
- zustand
- root.tsx
- dependencies
- package.json
- useBlockInvoiceStore.ts
- details/columns.tsx
- cn
- routes/constants.ts
- summary.ts
- toast.tsx
- InvoicesList.tsx
- RowCard.tsx
- ListHeader.tsx
- Modern Stone Logo (Rock Fact brand mark)
- BlockTableRow.tsx
- ServiceCardBody.tsx
- sections/treasury.ts
- warehouse/types.ts
- segmented-control.tsx
- default-exports.ts
- Button
- Alert
- shadcn components.json
- Card
- TypeScript Config
- customers/helpers.ts
- lucide-react
- Toast Hook
- DataTable.tsx
- devDependencies
- Design-sync Previews
- Tooling & Theme Docs
- accounting/index.tsx
- receipt.tsx
- Invoice Architecture Concepts
- Design-sync Bundle Rules
- graphify
- useInvoiceForm.ts
- index.ts
- purchaseLines.ts
- gen-types Script
- toggle-group.tsx
- SSR Entry Points
- Stock Ledger Concepts
- Design-sync Pipeline
- convertToPersianDigits
- TableCell
- Design-sync Conventions
- receipts/index.tsx
- Invoice Saving Concepts
- Package Scripts
- convertToEnDigits
- Fonts & Printing
- graphify Rules
- Persian Digits & Rial
- Client-only Code & Jalali Dates
- alphaAgent Template
- React Compiler Plugin
- invoices/helpers.ts
- fields.tsx
- block/BlockTable.tsx
- StoneCardBody.tsx
- invoice-table-restyle.md
- purchasePosting.ts
- ItemDetails.tsx
- TablePagination.tsx
- invoices/types.ts
- @radix-ui/react-toggle-group@^1.1.0
- InvoiceDataType
- NumberingSection.tsx
- StoneCardBody.tsx
- InvoiceDetails.tsx
- sections/purchases.ts
- types/navigation.ts
- DateRangePicker.client.tsx
- @radix-ui/react-collapsible@^1.1.0
- @fontsource-variable/vazirmatn@^5.2.8
- next-themes@^0.4.6
- @radix-ui/react-checkbox@^1.1.1
- @radix-ui/react-context-menu@^2.2.1
- @radix-ui/react-slider@^1.2.0
- @radix-ui/react-dialog@^1.1.2
- @radix-ui/react-hover-card@^1.1.1
- @radix-ui/react-tooltip@^1.1.4
- @radix-ui/react-label
- @radix-ui/react-slot
- @radix-ui/react-switch@^1.1.0
- @radix-ui/react-toggle@^1.1.0

## God Nodes (most connected - your core abstractions)
1. `cn()` - 227 edges
2. `react` - 192 edges
3. `convertToPersianDigits()` - 149 edges
4. `lucide-react` - 65 edges
5. `Button` - 55 edges
6. `convertToEnDigits()` - 49 edges
7. `Card` - 42 edges
8. `zustand` - 40 edges
9. `Input` - 39 edges
10. `TableCell()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `Context` --references--> `DataTable()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/data-table/DataTable.tsx
- `Links to the rest of the app` --references--> `Permission`  [INFERRED]
  .claude/plans/accounting-page.md → app/lib/permissions.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `DocView`  [INFERRED]
  .claude/plans/accounting-page.md → app/store/accounting/types/navigation.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `PurchasesSection()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/purchases/PurchasesSection.tsx
- `Page and design` --references--> `DataTable()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/data-table/DataTable.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **design-sync bundle build inputs** — _design_sync_notes_synth_entry_mode, _design_sync_notes_default_exports_module, _design_sync_notes_gen_types_mjs, _design_sync_notes_cfg_cssentry, _design_sync_notes_cfg_extrafonts [EXTRACTED 1.00]
- **Invoice store selection via InvoiceStoreKey** — claude_invoicestorecontext, claude_useinvoiceform, claude_draft_editor_stores, claude_invoiceformslice, claude_invoicebody [EXTRACTED 1.00]
- **Append-only stock ledger (کاردکس)** — claude_stock_movements_ledger, claude_makemovement, claude_adjuststock, claude_stockcard [EXTRACTED 1.00]
- **Rock Fact business domains depicted in logo (stone products, warehouse stock, invoicing, accounting)** — app_assets_modern_stone_logo_stone_slabs_motif, app_assets_modern_stone_logo_warehouse_motif, app_assets_modern_stone_logo_invoice_document_motif, app_assets_modern_stone_logo_calculator_motif [INFERRED 0.85]

## Communities (90 total, 23 thin omitted)

### Community 0 - "StockCard.tsx"
Cohesion: 0.28
Nodes (15): FloatingHeader(), deliveryTableItems, ReceiptColumnLabel(), requestLowerTableItems, requestUpperTableItems, salesTableItems, DeliveryTableHeader(), DeliveryTableHeaderProps (+7 more)

### Community 1 - "zustand"
Cohesion: 0.13
Nodes (28): Header(), IdentityInput, useCompanyDataErrors(), useCompanyFieldError(), HOME, AnimatedSection, createBackupSection(), initialBackupSettings (+20 more)

### Community 3 - "dependencies"
Cohesion: 0.06
Nodes (36): dependencies, add@^2.0.6, @hassanmojab/react-modern-calendar-datepicker@^3.1.7, lucide-react@^0.562.0, radix-ui@^1.4.3, @radix-ui/react-accordion@^1.2.0, @radix-ui/react-alert-dialog@^1.1.1, @radix-ui/react-avatar@^1.1.0 (+28 more)

### Community 4 - "package.json"
Cohesion: 0.07
Nodes (27): clsx@^2.1.1, motion@^13.1.0, @radix-ui/react-aspect-ratio@^1.1.0, @radix-ui/react-menubar@^1.1.1, @radix-ui/react-progress@^1.1.0, @radix-ui/react-scroll-area@^1.1.0, @radix-ui/react-select@^2.1.1, @radix-ui/react-tabs@^1.1.0 (+19 more)

### Community 5 - "useBlockInvoiceStore.ts"
Cohesion: 0.10
Nodes (32): ReceiptPageProps, SalesReceiptPageProps, computeBlockTotals(), computePaymentTotals(), computeTotals(), createInvoiceFormSlice(), emptyService(), initialFormState (+24 more)

### Community 6 - "details/columns.tsx"
Cohesion: 0.13
Nodes (20): DELETE_COLUMN, FloatingColumn, ROW_NUMBER_COLUMN, RowCountBadge(), CODE_CHIP, BLOCK_COLUMNS, blockTableItems, STONE_COLUMNS (+12 more)

### Community 7 - "cn"
Cohesion: 0.09
Nodes (41): FieldGroup(), FieldLegend(), FieldSeparator(), FieldSet(), PopoverDescription(), PopoverHeader(), PopoverTitle(), SelectLabel (+33 more)

### Community 8 - "routes/constants.ts"
Cohesion: 0.10
Nodes (26): dashboardItems, DashboardCard(), DashboardCardProps, PersianCalendar(), getHolidays(), hijriFormatter, HOLIDAY_OVERRIDES, isFriday() (+18 more)

### Community 9 - "summary.ts"
Cohesion: 0.19
Nodes (27): BLOCK_ROW_FIELDS, BlockRowField, BlockCardBody(), BLOCK_MEASURE_UNIT, BLOCK_PRICE_LABEL, BLOCK_SIZE_FIELDS, STONE_MEASURE_UNIT, STONE_PRICE_LABEL (+19 more)

### Community 10 - "toast.tsx"
Cohesion: 0.25
Nodes (8): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport

### Community 11 - "InvoicesList.tsx"
Cohesion: 0.13
Nodes (28): filterTriggerActiveClass, filterTriggerClass, invoiceColumns(), DATE_OPTIONS, DateFilterPopover(), DateRangePanel(), DateRangePanelProps, TodayButton() (+20 more)

### Community 12 - "RowCard.tsx"
Cohesion: 0.20
Nodes (16): BODY_VARIANTS, EditingLabel(), RowCard(), RowCardProps, SummaryLine(), CARD_TRANSITION, RowCardList(), RowCardListProps (+8 more)

### Community 13 - "ListHeader.tsx"
Cohesion: 0.15
Nodes (23): clearFilters(), isFilterActive(), resetFilter(), FilterSheet(), FilterSheetProps, ListHeader(), ListHeaderProps, ListFilter (+15 more)

### Community 14 - "Modern Stone Logo (Rock Fact brand mark)"
Cohesion: 0.32
Nodes (8): Modern Stone Logo (Rock Fact brand mark), Calculator icon (accounting), Dark hexagonal shield frame, Embedded base64 PNG raster (1174x1254 RGBA), Gold/bronze swoosh accent, Invoice document icon, Marble and stone slab motif, Warehouse with shelved stone blocks motif

### Community 15 - "BlockTableRow.tsx"
Cohesion: 0.31
Nodes (15): DeleteCell(), FloatingRow(), NumberCell(), CELL, CODE_INPUT, CREAM_BODY, FIELD_INPUT, RESULT_INPUT (+7 more)

### Community 16 - "ServiceCardBody.tsx"
Cohesion: 0.27
Nodes (10): SERVICE_PRICE_LABEL, serviceOptions(), TEXT_INPUT, CARD_FIELD_LABEL, CARD_INPUT, CARD_LABEL, CARD_VALUE, SERVICE_OPTIONS (+2 more)

### Community 17 - "sections/treasury.ts"
Cohesion: 0.13
Nodes (32): can(), Permission, balanceOf(), balances(), chequesInHand(), moneyInOut(), moneyTotals(), NOT_IN_OR_OUT (+24 more)

### Community 18 - "warehouse/types.ts"
Cohesion: 0.05
Nodes (90): BlockWarehouseSection(), blockColumns, miscColumns, rawColumns, renderStock(), stoneColumns, IconComponent, ICONS_BY_NAME (+82 more)

### Community 19 - "segmented-control.tsx"
Cohesion: 0.25
Nodes (12): IconTitle(), SEGMENT_ON, SEGMENT_TRACK, SEGMENT_TRANSITION, SegmentedControlProps, SegmentedOption, SidebarMenuButton(), sidebarMenuButtonVariants (+4 more)

### Community 20 - "default-exports.ts"
Cohesion: 0.14
Nodes (20): ReceiptProps, CustomerInfoBox(), CustomerInfoBoxProps, RequestProduct(), Body(), Row(), LowerTable(), RequestReceiptHeader() (+12 more)

### Community 21 - "Button"
Cohesion: 0.05
Nodes (76): CustomerForm(), BankSection, PersianDatePicker(), PersianDatePickerProps, SingleCalendar, AnimatedSections(), TRANSITION, MobilePageTabs() (+68 more)

### Community 22 - "Alert"
Cohesion: 0.25
Nodes (14): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogMedia() (+6 more)

### Community 23 - "shadcn components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 24 - "Card"
Cohesion: 0.28
Nodes (21): InvoiceTableCard(), AddRowFooter(), ExplanationCard(), DetailCard(), ToggleRow(), BackupSection(), CompanySection(), ContactInfo (+13 more)

### Community 25 - "TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, baseUrl, esModuleInterop, jsx, lib, module, moduleResolution, noEmit (+9 more)

### Community 26 - "customers/helpers.ts"
Cohesion: 0.10
Nodes (46): BuyerInput(), matches(), buyerInputClass, CustomerOption(), useActiveCustomers(), CompanyDataErrors, formatDataErrors(), digitsOnly() (+38 more)

### Community 27 - "lucide-react"
Cohesion: 0.13
Nodes (25): ACCOUNT_ROLE_OPTIONS, PERSON_TYPE_OPTIONS, SALE_RATE_OPTIONS, CustomersList(), ROLE_FILTER_OPTIONS, DigitsField, SelectField, TextField (+17 more)

### Community 28 - "Toast Hook"
Cohesion: 0.17
Nodes (15): ToastProps, Action, ActionType, actionTypes, addToRemoveQueue(), dispatch(), genId(), listeners (+7 more)

### Community 29 - "DataTable.tsx"
Cohesion: 0.17
Nodes (18): customerColumns, roleColors, EMPTY, LIST_NUMBER_COLUMN, DataTable(), DataTableProps, DataTableCard(), DataTableCardProps (+10 more)

### Community 30 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, @babel/core@^7.22.0, babel-plugin-react-compiler@^1.0.0, @babel/preset-typescript@^7.22.0, @locator/babel-jsx@^0.5.1, prettier@^3.7.4, @react-router/dev@^7.10.1, tailwindcss@^4.1.13 (+25 more)

### Community 31 - "Design-sync Previews"
Cohesion: 0.12
Nodes (4): columns, customers, invoiceItems, roleColors

### Community 32 - "Tooling & Theme Docs"
Cohesion: 0.19
Nodes (10): Direct slate/teal/emerald palette usage, Theme token classes, cfg.cssEntry (compiled root-*.css), Tailwind v4 CSS-only config (app/app.css), Warm slate/gray remap and brand-* scale, yarn package manager, yarn typecheck (only static check), Docker deployment (+2 more)

### Community 33 - "accounting/index.tsx"
Cohesion: 0.29
Nodes (11): ChequesSection(), ACCOUNTING_SECTIONS, AccountingSection, MoneySection(), OverviewSection(), PurchasesSection(), SectionPlaceholder(), TreasurySection() (+3 more)

### Community 34 - "receipt.tsx"
Cohesion: 0.13
Nodes (22): AdditionalNote(), InfoBox(), InfoRow(), Props, Note(), ReceiptPage(), Divider(), MetaRow() (+14 more)

### Community 35 - "Invoice Architecture Concepts"
Cohesion: 0.17
Nodes (12): Prop-less page-level components, Draft and editor invoice store instances, InvoiceBody (components/invoice/index.tsx), invoiceFormSlice (withTotals), InvoiceKind (stone | block), InvoiceStoreContext / InvoiceStoreKey, Config-based routing (app/routes.ts), selectInvoiceStones / selectInvoiceBlocks (+4 more)

### Community 36 - "Design-sync Bundle Rules"
Cohesion: 0.18
Nodes (10): Sidebar parts require SidebarProvider, componentSrcMap pins, dtsPropsFor overrides for shadcn wrappers, Folder-qualified exports for colliding names, gen-types.mjs prop-contract generator, package.json publishConfig.types, lib/source-kit.mjs component derivation, tsconfigPathsPlugin (lib/bundle.mjs) (+2 more)

### Community 38 - "useInvoiceForm.ts"
Cohesion: 0.15
Nodes (24): InvoiceBody(), InvoiceActions(), InvoiceItemsCard(), InvoiceEditor(), Saved, useInvoiceSaver(), BLOCK_DRAFT, BlockInvoiceSection() (+16 more)

### Community 39 - "index.ts"
Cohesion: 0.14
Nodes (21): createCategoriesSlice(), isTaken(), SEED_NAMES, seedCategories, createLedgerSlice(), createNavigationSlice(), NO_FILTERS, Counters (+13 more)

### Community 40 - "purchaseLines.ts"
Cohesion: 0.14
Nodes (21): BLOCK_INPUTS, deriveBlockLine(), deriveGoodsLine(), deriveLines(), deriveStoneLine(), EXPENSE_INPUTS, GOODS_INPUTS, isFilled() (+13 more)

### Community 41 - "gen-types Script"
Cohesion: 0.20
Nodes (6): files, lines, out, root, specifier(), srcDir

### Community 42 - "toggle-group.tsx"
Cohesion: 0.24
Nodes (9): Switch(), ToggleGroup(), ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants, class-variance-authority@^0.7.1, class-variance-authority (+1 more)

### Community 43 - "SSR Entry Points"
Cohesion: 0.15
Nodes (10): streamTimeout, RFC-9110, isbot@^5.1.32, react-dom@^19.2.3, react-router@^7.10.1, @react-router/node@^7.10.1, isbot, react-dom (+2 more)

### Community 44 - "Stock Ledger Concepts"
Cohesion: 0.25
Nodes (8): Rock Fact design system, adjustStock (adjustment with reason), makeMovement helper, Rock Fact (rock-fact) app, Sliced Zustand stores, Append-only stock movements (کاردکس), StockCard (کاردکس tab), Warehouse editor slice

### Community 45 - "Design-sync Pipeline"
Cohesion: 0.31
Nodes (5): .design-sync/default-exports.ts re-export module, /design-login upload authorization, design-sync pipeline, [EXPORT_COLLISION] synth-entry artifact, window.RockFact bundle global

### Community 46 - "convertToPersianDigits"
Cohesion: 0.09
Nodes (41): normalize(), PersianNumericInput(), PersianNumericInputProps, toPersianDisplay(), totalAmountStat(), InfoRow(), Props, SalesInfoBox() (+33 more)

### Community 47 - "TableCell"
Cohesion: 0.13
Nodes (29): InvoiceTableItem, RECEIPT_ROW_NUMBER, RECEIPT_ROW_NUMBER_CELL, BlockDeliveryTable(), blockDeliveryTableItems, BlockDeliveryTableProps, deliveryPages(), DeliveryReceipt() (+21 more)

### Community 48 - "Design-sync Conventions"
Cohesion: 0.29
Nodes (7): Button variant and size props, Customer card example (Card + Table), dir=rtl on each Persian container, Destructive button dark-text render warn, Preview story format, Undefined --destructive-foreground, Per-container dir=rtl

### Community 49 - "receipts/index.tsx"
Cohesion: 0.21
Nodes (12): ACCENT, IconComponent, ICONS_BY_NAME, RECEIPT_SECTIONS, PlaceholderSection(), PlaceholderSectionProps, ReceiptSectionDescriptor, ReceiptSectionId (+4 more)

### Community 50 - "Invoice Saving Concepts"
Cohesion: 0.29
Nodes (7): Shared Alert dialog (warehouse/Alert.tsx), Generic DataTable with DataTableColumn, Sales invoice locking (isLocked), InvoicesSection (list / detail / editor), saveInvoice (validate, number, finalize), useInvoiceSaver, useInvoicesStore (saved invoices)

### Community 51 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, format:check, start, typecheck

### Community 52 - "convertToEnDigits"
Cohesion: 0.27
Nodes (14): DayValue, INVOICE_TYPE_OPTIONS, InvoiceInfo, PersianDatePicker, InvoiceSummary, idsOf(), NationalIdInput(), InvoiceServices() (+6 more)

### Community 53 - "Fonts & Printing"
Cohesion: 0.33
Nodes (5): Samim body font and font-vazirmatn for print, cfg.extraFonts (Samim, Vazirmatn), Samim body font, font-vazirmatn for print, receiptPager / salesReceiptPager, Receipt printing (receiptOutputDialog, window.print)

### Community 60 - "invoices/helpers.ts"
Cohesion: 0.23
Nodes (17): BLOCK_INPUTS, BuyerResolution, canEditInvoice(), finalizeInvoice(), invoiceProblems(), isBlank(), isFilledBlock(), isFilledService() (+9 more)

### Community 61 - "fields.tsx"
Cohesion: 0.27
Nodes (12): DigitsFieldProps, FieldShell(), SelectFieldProps, TextFieldProps, LogoHandler, StampUploader(), StampUploaderProps, Field() (+4 more)

### Community 62 - "block/BlockTable.tsx"
Cohesion: 0.23
Nodes (17): FloatingTable(), MIN_TABLE_WIDTH, TotalBar(), BlockTable(), invoiceTableItems, BlockRowCards(), TotalStat, StoneRowCards() (+9 more)

### Community 63 - "StoneCardBody.tsx"
Cohesion: 0.18
Nodes (18): IdentityFieldProps, IdentityPart, INPUT, CARD_TEXT_SIZE, ServiceTypeInput(), ServiceTypeInputProps, serviceOptions(), StoneCodeInput() (+10 more)

### Community 65 - "purchasePosting.ts"
Cohesion: 0.29
Nodes (14): lineSummaries(), purchaseTotals, toNumber(), purchaseLedgerLines(), purchaseStock(), lineProblems(), PurchaseContext, purchaseProblems() (+6 more)

### Community 66 - "ItemDetails.tsx"
Cohesion: 0.20
Nodes (13): FieldContent(), FieldTitle(), FieldTypes, CALCULATED, NUMBER, PRICE, TEXT, formatPrice() (+5 more)

### Community 67 - "TablePagination.tsx"
Cohesion: 0.36
Nodes (11): FLOATING, TablePagination(), SURFACE, Pagination(), PaginationContent(), PaginationEllipsis(), PaginationItem(), PaginationLink() (+3 more)

### Community 68 - "invoices/types.ts"
Cohesion: 0.28
Nodes (9): INVOICE_KIND_LABELS, InvoiceTypeBadge(), INVOICE_TYPES, InvoiceFilters, InvoiceListView, InvoicesStore, SavedInvoice, InvoiceKind (+1 more)

### Community 70 - "InvoiceDataType"
Cohesion: 0.29
Nodes (8): ReceiptTable(), ReceiptTableProps, DeliveryTableBody(), DeliveryTableBodyProps, DeliveryTableFooter(), DeliveryTableFooterProps, Props, InvoiceDataType

### Community 71 - "NumberingSection.tsx"
Cohesion: 0.27
Nodes (7): CURRENT_JALALI_YEAR, Months, Years, SelectContent, SelectScrollDownButton, SelectScrollUpButton, CalendarKind

### Community 72 - "StoneCardBody.tsx"
Cohesion: 0.42
Nodes (7): INVOICE_ROW_FIELDS, InvoiceRowField, normalize(), StoneField, useStoneStockLink(), StoneItem, selectInvoiceStones()

### Community 73 - "InvoiceDetails.tsx"
Cohesion: 0.38
Nodes (8): Field(), InvoiceDetails(), PaymentSummary(), rial(), SummaryRow(), InvoiceViewHeader(), InvoicesSection(), selectOpenInvoice()

### Community 74 - "sections/purchases.ts"
Cohesion: 0.33
Nodes (9): blockFromLine(), nextBlockCodes(), takeNumber(), createPurchasesSlice(), finalize(), refused(), writeBlocks(), PurchaseSaveResult (+1 more)

### Community 75 - "types/navigation.ts"
Cohesion: 0.29
Nodes (7): DateFilterPopoverProps, DocTabId, DocView, ListFilters, ListTabId, NavigationSlice, InvoiceDateFilter

### Community 76 - "DateRangePicker.client.tsx"
Cohesion: 0.38
Nodes (6): DateRangePicker, DateRangePicker(), DateRangePickerProps, fromDay(), RangeCalendar, toDay()

## Ambiguous Edges - Review These
- `Direct slate/teal/emerald palette usage` → `Warm slate/gray remap and brand-* scale`  [AMBIGUOUS]
  .design-sync/conventions.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER`, `TEXT`, `CALCULATED` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 286 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `accounting/index.tsx` to `StockCard.tsx`, `zustand`, `dependencies`, `package.json`, `details/columns.tsx`, `cn`, `routes/constants.ts`, `summary.ts`, `toast.tsx`, `InvoicesList.tsx`, `RowCard.tsx`, `ListHeader.tsx`, `BlockTableRow.tsx`, `ServiceCardBody.tsx`, `warehouse/types.ts`, `segmented-control.tsx`, `default-exports.ts`, `Button`, `Alert`, `Card`, `customers/helpers.ts`, `lucide-react`, `Toast Hook`, `DataTable.tsx`, `receipt.tsx`, `useInvoiceForm.ts`, `toggle-group.tsx`, `SSR Entry Points`, `convertToPersianDigits`, `TableCell`, `receipts/index.tsx`, `convertToEnDigits`, `fields.tsx`, `block/BlockTable.tsx`, `StoneCardBody.tsx`, `ItemDetails.tsx`, `TablePagination.tsx`, `invoices/types.ts`, `InvoiceDataType`, `NumberingSection.tsx`, `StoneCardBody.tsx`, `InvoiceDetails.tsx`, `DateRangePicker.client.tsx`?**
  _High betweenness centrality (0.197) - this node is a cross-community bridge._
- **What connects `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `zustand` be split into smaller, more focused modules?**
  _Cohesion score 0.12912912912912913 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `StockCard.tsx`, `zustand`, `details/columns.tsx`, `routes/constants.ts`, `summary.ts`, `toast.tsx`, `InvoicesList.tsx`, `RowCard.tsx`, `ListHeader.tsx`, `BlockTableRow.tsx`, `ServiceCardBody.tsx`, `segmented-control.tsx`, `default-exports.ts`, `Button`, `Alert`, `Card`, `customers/helpers.ts`, `lucide-react`, `DataTable.tsx`, `receipt.tsx`, `toggle-group.tsx`, `convertToPersianDigits`, `TableCell`, `receipts/index.tsx`, `convertToEnDigits`, `fields.tsx`, `block/BlockTable.tsx`, `StoneCardBody.tsx`, `invoice-table-restyle.md`, `ItemDetails.tsx`, `TablePagination.tsx`, `invoices/types.ts`, `NumberingSection.tsx`, `InvoiceDetails.tsx`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._
- **Why does `convertToPersianDigits()` connect `convertToPersianDigits` to `zustand`, `details/columns.tsx`, `routes/constants.ts`, `summary.ts`, `InvoicesList.tsx`, `RowCard.tsx`, `ListHeader.tsx`, `BlockTableRow.tsx`, `ServiceCardBody.tsx`, `warehouse/types.ts`, `default-exports.ts`, `Button`, `Card`, `customers/helpers.ts`, `lucide-react`, `DataTable.tsx`, `receipt.tsx`, `useInvoiceForm.ts`, `TableCell`, `convertToEnDigits`, `invoices/helpers.ts`, `fields.tsx`, `block/BlockTable.tsx`, `StoneCardBody.tsx`, `purchasePosting.ts`, `ItemDetails.tsx`, `TablePagination.tsx`, `invoices/types.ts`, `InvoiceDataType`, `NumberingSection.tsx`, `InvoiceDetails.tsx`, `DateRangePicker.client.tsx`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Direct slate/teal/emerald palette usage` and `Warm slate/gray remap and brand-* scale`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._