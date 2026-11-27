# Graph Report - TheRockAccounting  (2026-11-27)

## Corpus Check
- 378 files · ~109,042 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .css 1, .ico 1)

## Summary
- 1837 nodes · 7781 edges · 79 communities (62 shown, 17 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 235 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4d4c4b54`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/settings/types.ts
- warehouse/helpers.ts
- index.ts
- dependencies
- package.json
- default-exports.ts
- receipts/index.tsx
- cn
- TableBody
- BlockCards.tsx
- segmented-control.tsx
- PurchasesList.tsx
- useIsMobile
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
- purchases/columns.tsx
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
- lucide-react
- InvoicesList.tsx
- sections/purchases.ts
- gen-types Script
- accounting/index.tsx
- root.tsx
- Stock Ledger Concepts
- Design-sync Pipeline
- convertToPersianDigits
- react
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
- DataTable.tsx
- Button
- TablePagination.tsx
- clsx
- restate
- next-themes@^0.4.6
- @radix-ui/react-select
- @radix-ui/react-separator@^1.1.0
- routes/constants.ts
- @radix-ui/react-slot
- table.tsx
- types/navigation.ts
- @radix-ui/react-switch@^1.1.0
- helpers/purchaseDraft.ts
- @radix-ui/react-toggle@^1.1.0
- react-aria-components
- root.tsx
- tailwind-merge

## God Nodes (most connected - your core abstractions)
1. `cn()` - 254 edges
2. `react` - 232 edges
3. `convertToPersianDigits()` - 192 edges
4. `lucide-react` - 71 edges
5. `useAccountingStore` - 63 edges
6. `The ledger (`app/store/accounting/sections/ledger.ts`)` - 61 edges
7. `Button` - 59 edges
8. `convertToEnDigits()` - 55 edges
9. `useWarehouseStore` - 52 edges
10. `Input` - 51 edges

## Surprising Connections (you probably didn't know these)
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `DocView`  [INFERRED]
  .claude/plans/accounting-page.md → app/store/accounting/types/navigation.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `BlockCards()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/purchases/cards/BlockCards.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `GoodsCards()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/purchases/cards/GoodsCards.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `StoneCards()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/purchases/cards/StoneCards.tsx
- `Accounting page (حسابداری) — plan` --references--> `PurchaseKindBadge()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/purchases/common.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **design-sync bundle build inputs** — _design_sync_notes_synth_entry_mode, _design_sync_notes_default_exports_module, _design_sync_notes_gen_types_mjs, _design_sync_notes_cfg_cssentry, _design_sync_notes_cfg_extrafonts [EXTRACTED 1.00]
- **Invoice store selection via InvoiceStoreKey** — claude_invoicestorecontext, claude_useinvoiceform, claude_draft_editor_stores, claude_invoiceformslice, claude_invoicebody [EXTRACTED 1.00]
- **Append-only stock ledger (کاردکس)** — claude_stock_movements_ledger, claude_makemovement, claude_adjuststock, claude_stockcard [EXTRACTED 1.00]
- **Rock Fact business domains depicted in logo (stone products, warehouse stock, invoicing, accounting)** — app_assets_modern_stone_logo_stone_slabs_motif, app_assets_modern_stone_logo_warehouse_motif, app_assets_modern_stone_logo_invoice_document_motif, app_assets_modern_stone_logo_calculator_motif [INFERRED 0.85]

## Communities (79 total, 17 thin omitted)

### Community 0 - "store/settings/types.ts"
Cohesion: 0.12
Nodes (26): SettingsSectionDescriptor, createBackupSection(), initialBackupSettings, createCompanySection(), initialCompany, createInvoiceSection(), DEFAULT_DELIVERY_NOTE, DEFAULT_INVOICE_NOTE (+18 more)

### Community 1 - "warehouse/helpers.ts"
Cohesion: 0.14
Nodes (25): AREA_INPUTS, calcBlockVolume(), calcStoneArea(), deriveBlock(), deriveStone(), formatQuantity(), isNegativeVolume(), makeMovement() (+17 more)

### Community 2 - "index.ts"
Cohesion: 0.14
Nodes (20): createCategoriesSlice(), isTaken(), SEED_NAMES, seedCategories, createLedgerSlice(), createNavigationSlice(), NO_FILTERS, Counters (+12 more)

### Community 3 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, add@^2.0.6, @fontsource-variable/vazirmatn@^5.2.8, @hassanmojab/react-modern-calendar-datepicker@^3.1.7, lucide-react@^0.562.0, motion@^13.1.0, radix-ui@^1.4.3, @radix-ui/react-accordion@^1.2.0 (+33 more)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (31): @radix-ui/react-aspect-ratio@^1.1.0, @radix-ui/react-checkbox@^1.1.1, @radix-ui/react-collapsible@^1.1.0, @radix-ui/react-context-menu@^2.2.1, @radix-ui/react-dropdown-menu@^2.1.1, @radix-ui/react-hover-card@^1.1.1, @radix-ui/react-popover@^1.1.1, @radix-ui/react-scroll-area@^1.1.0 (+23 more)

### Community 5 - "default-exports.ts"
Cohesion: 0.06
Nodes (78): FloatingTable(), InvoiceTableCard(), MIN_TABLE_WIDTH, TotalBar(), BlockTable(), InvoiceItemsCard(), BlockRowCards(), BODY_VARIANTS (+70 more)

### Community 6 - "receipts/index.tsx"
Cohesion: 0.20
Nodes (13): PageTab, ACCENT, IconComponent, ICONS_BY_NAME, RECEIPT_SECTIONS, PlaceholderSection(), PlaceholderSectionProps, ReceiptSectionDescriptor (+5 more)

### Community 7 - "cn"
Cohesion: 0.09
Nodes (42): FieldGroup(), FieldLegend(), FieldSeparator(), FieldSet(), PopoverDescription(), PopoverHeader(), PopoverTitle(), SelectLabel (+34 more)

### Community 8 - "TableBody"
Cohesion: 0.20
Nodes (12): deliveryPages(), DeliveryReceipt(), ReceiptTable(), ReceiptTableProps, DeliveryTableBody(), DeliveryTableBodyProps, Body(), Row() (+4 more)

### Community 9 - "BlockCards.tsx"
Cohesion: 0.06
Nodes (90): BlockCards(), GoodsCards(), StoneCards(), blockLineSummary(), digits(), expenseLineSummary(), goodsLineSummary(), join() (+82 more)

### Community 10 - "segmented-control.tsx"
Cohesion: 0.18
Nodes (14): IconTitle(), SegmentedControl(), SegmentedControlProps, SegmentedOption, Switch(), ToggleGroup(), ToggleGroupContext, ToggleGroupItem() (+6 more)

### Community 11 - "PurchasesList.tsx"
Cohesion: 0.17
Nodes (17): PURCHASE_KIND_OPTIONS, matches(), normalize(), PurchasesList(), DataTable(), DataTableCard(), roleOf(), ListEmpty() (+9 more)

### Community 12 - "useIsMobile"
Cohesion: 0.44
Nodes (9): BlockLines(), ExpenseLines(), GoodsLines(), StoneLines(), PurchaseLinesCard(), useIsMobile(), handleArrowNavigation(), lineSummaries() (+1 more)

### Community 13 - "FilterSheet.tsx"
Cohesion: 0.18
Nodes (21): clearFilters(), isFilterActive(), resetFilter(), FilterSheet(), FilterSheetProps, filterTriggerActiveClass, filterTriggerClass, ListHeader() (+13 more)

### Community 14 - "Modern Stone Logo (Rock Fact brand mark)"
Cohesion: 0.32
Nodes (8): Modern Stone Logo (Rock Fact brand mark), Calculator icon (accounting), Dark hexagonal shield frame, Embedded base64 PNG raster (1174x1254 RGBA), Gold/bronze swoosh accent, Invoice document icon, Marble and stone slab motif, Warehouse with shelved stone blocks motif

### Community 15 - "TableCell"
Cohesion: 0.09
Nodes (54): BlockRow(), NumberField, BLOCK_LINE_COLUMNS, BLOCK_TABLE, EXPENSE_COLUMNS, EXPENSE_TABLE, GOODS_COLUMNS, GOODS_TABLE (+46 more)

### Community 16 - "StockCard.tsx"
Cohesion: 0.07
Nodes (39): FieldContent(), FieldTitle(), renderStock(), blockFormFields, FieldTypes, CALCULATED, NUMBER, PRICE (+31 more)

### Community 17 - "sections/treasury.ts"
Cohesion: 0.15
Nodes (29): balanceOf(), balances(), chequesInHand(), moneyInOut(), moneyTotals(), NOT_IN_OR_OUT, personBalance(), personTotals() (+21 more)

### Community 18 - "useWarehouse.ts"
Cohesion: 0.14
Nodes (25): newId(), canBeDisabled(), createBlocksSlice(), emptyBlock, createEditorSlice(), selectOpenItemId(), createMiscSlice(), emptyMisc (+17 more)

### Community 19 - "store/types.ts"
Cohesion: 0.09
Nodes (42): ReceiptPageProps, salesPages(), SalesReceiptPageProps, SalesTable(), SalesTableProps, salesReceiptPager(), buyerFromCustomer(), computeBlockTotals() (+34 more)

### Community 20 - "ServiceItem"
Cohesion: 0.19
Nodes (14): ReceiptProps, CustomerInfoBox(), CustomerInfoBoxProps, Body(), Row(), LowerTable(), RequestReceiptHeader(), RequestReceiptPage() (+6 more)

### Community 21 - "useSettingsStore"
Cohesion: 0.12
Nodes (19): ACCENTS, DANGER, IconComponent, SectionCard(), SectionCardProps, Segmented(), SegmentedOption, SegmentedProps (+11 more)

### Community 22 - "Alert"
Cohesion: 0.25
Nodes (14): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogMedia() (+6 more)

### Community 23 - "shadcn components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 24 - "purchases/columns.tsx"
Cohesion: 0.18
Nodes (14): detailOf(), partyOf(), PurchaseColumnContext, purchaseColumns(), PURCHASE_KIND_LABELS, PURCHASE_KIND_SWITCH, PURCHASE_LINES_TITLE, PurchaseKindBadge() (+6 more)

### Community 25 - "TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, baseUrl, esModuleInterop, jsx, lib, module, moduleResolution, noEmit (+9 more)

### Community 26 - "CustomerForm.tsx"
Cohesion: 0.07
Nodes (67): PersonPicker(), customerColumns, ACCOUNT_ROLE_OPTIONS, PERSON_TYPE_OPTIONS, roleColors, SALE_RATE_OPTIONS, ROLE_FILTER_OPTIONS, ToggleField (+59 more)

### Community 27 - "PersianCalendar.tsx"
Cohesion: 0.15
Nodes (15): dashboardItems, DashboardCard(), DashboardCardProps, PersianCalendar(), getHolidays(), hijriFormatter, HOLIDAY_OVERRIDES, isFriday() (+7 more)

### Community 28 - "Toast Hook"
Cohesion: 0.11
Nodes (23): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle, toastVariants (+15 more)

### Community 29 - "useWarehouseStore"
Cohesion: 0.18
Nodes (22): useNewStockItem(), BlockWarehouseSection(), blockColumns, goodsCodeColumn, goodsUnitColumn, miscColumns, rawColumns, stoneColumns (+14 more)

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
Cohesion: 0.23
Nodes (15): MobilePageTabs(), PageTabsProps, ACCENT, ALERT, ICONS_BY_NAME, SETTINGS_SECTIONS, SettingsTopBar(), SettingsMobileTablist() (+7 more)

### Community 34 - "receipt.tsx"
Cohesion: 0.14
Nodes (20): AdditionalNote(), InfoBox(), InfoRow(), Props, Note(), ReceiptPage(), Divider(), MetaRow() (+12 more)

### Community 35 - "Invoice Architecture Concepts"
Cohesion: 0.17
Nodes (12): Prop-less page-level components, Draft and editor invoice store instances, InvoiceBody (components/invoice/index.tsx), invoiceFormSlice (withTotals), InvoiceKind (stone | block), InvoiceStoreContext / InvoiceStoreKey, Config-based routing (app/routes.ts), selectInvoiceStones / selectInvoiceBlocks (+4 more)

### Community 36 - "Design-sync Bundle Rules"
Cohesion: 0.18
Nodes (10): Sidebar parts require SidebarProvider, componentSrcMap pins, dtsPropsFor overrides for shadcn wrappers, Folder-qualified exports for colliding names, gen-types.mjs prop-contract generator, package.json publishConfig.types, lib/source-kit.mjs component derivation, tsconfigPathsPlugin (lib/bundle.mjs) (+2 more)

### Community 38 - "lucide-react"
Cohesion: 0.22
Nodes (12): IconComponent, ICONS_BY_NAME, WAREHOUSE_SECTIONS, WarehouseSectionDescriptor, sectionTitle(), TransferDialogProps, TRANSFER_TARGET, emptyStone (+4 more)

### Community 39 - "InvoicesList.tsx"
Cohesion: 0.24
Nodes (13): invoiceColumns(), INVOICE_KIND_LABELS, InvoiceTypeBadge(), KIND_OPTIONS, matches(), normalize(), TYPE_OPTIONS, jalaliKey() (+5 more)

### Community 40 - "sections/purchases.ts"
Cohesion: 0.17
Nodes (25): BLOCK_INPUTS, deriveBlockLine(), deriveGoodsLine(), deriveLines(), deriveStoneLine(), EXPENSE_INPUTS, GOODS_INPUTS, rials() (+17 more)

### Community 41 - "gen-types Script"
Cohesion: 0.20
Nodes (6): files, lines, out, root, specifier(), srcDir

### Community 42 - "accounting/index.tsx"
Cohesion: 0.18
Nodes (17): ChequesSection(), ACCOUNTING_SECTIONS, AccountingSection, MoneySection(), OverviewSection(), SectionPlaceholder(), TreasurySection(), CustomersList() (+9 more)

### Community 43 - "root.tsx"
Cohesion: 0.15
Nodes (10): streamTimeout, RFC-9110, isbot@^5.1.32, react-dom@^19.2.3, react-router@^7.10.1, @react-router/node@^7.10.1, isbot, react-dom (+2 more)

### Community 44 - "Stock Ledger Concepts"
Cohesion: 0.25
Nodes (8): Rock Fact design system, adjustStock (adjustment with reason), makeMovement helper, Rock Fact (rock-fact) app, Sliced Zustand stores, Append-only stock movements (کاردکس), StockCard (کاردکس tab), Warehouse editor slice

### Community 45 - "Design-sync Pipeline"
Cohesion: 0.31
Nodes (5): .design-sync/default-exports.ts re-export module, /design-login upload authorization, design-sync pipeline, [EXPORT_COLLISION] synth-entry artifact, window.RockFact bundle global

### Community 46 - "convertToPersianDigits"
Cohesion: 0.15
Nodes (24): PaymentSummary(), rial(), InfoRow(), Props, SalesInfoBox(), Props, rial(), SalesNote() (+16 more)

### Community 47 - "react"
Cohesion: 0.08
Nodes (79): TEXT_INPUT, PurchaseHeaderCard(), FixedWarehouse(), GOODS_OPTIONS, WarehouseField(), FormField(), DigitsField, DigitsFieldProps (+71 more)

### Community 48 - "Design-sync Conventions"
Cohesion: 0.29
Nodes (7): Button variant and size props, Customer card example (Card + Table), dir=rtl on each Persian container, Destructive button dark-text render warn, Preview story format, Undefined --destructive-foreground, Per-container dir=rtl

### Community 49 - "useAccountingStore"
Cohesion: 0.17
Nodes (33): ExpenseCards(), documentName(), CostsCard(), PurchaseEditor(), PurchaseKindSwitch(), PurchaseTotalBar(), saveNote(), SettlementCard() (+25 more)

### Community 50 - "Invoice Saving Concepts"
Cohesion: 0.29
Nodes (7): Shared Alert dialog (warehouse/Alert.tsx), Generic DataTable with DataTableColumn, Sales invoice locking (isLocked), InvoicesSection (list / detail / editor), saveInvoice (validate, number, finalize), useInvoiceSaver, useInvoicesStore (saved invoices)

### Community 51 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, format:check, start, typecheck

### Community 52 - "jalali.ts"
Cohesion: 0.16
Nodes (22): DATE_OPTIONS, DateFilterPopover(), DateFilterPopoverProps, DateRangePanel(), DateRangePanelProps, DateRangePicker, TodayButton(), TodayButtonProps (+14 more)

### Community 53 - "Fonts & Printing"
Cohesion: 0.33
Nodes (5): Samim body font and font-vazirmatn for print, cfg.extraFonts (Samim, Vazirmatn), Samim body font, font-vazirmatn for print, receiptPager / salesReceiptPager, Receipt printing (receiptOutputDialog, window.print)

### Community 60 - "DataTable.tsx"
Cohesion: 0.27
Nodes (11): EMPTY, LIST_NUMBER_COLUMN, DataTableProps, DataTableCardProps, DataTableRow(), DataTableRowProps, rowStateClass(), DataTableColumn (+3 more)

### Community 61 - "Button"
Cohesion: 0.12
Nodes (37): CustomerForm(), AddRowFooter(), InvoiceActions(), PersianDatePicker(), PersianDatePickerProps, SingleCalendar, previewTitle(), ReceiptOutputDialog() (+29 more)

### Community 62 - "TablePagination.tsx"
Cohesion: 0.28
Nodes (13): DataTableFooter(), FLOATING, TablePagination(), TablePaginationProps, SURFACE, Pagination(), PaginationContent(), PaginationEllipsis() (+5 more)

### Community 65 - "restate"
Cohesion: 0.28
Nodes (7): restate(), Restatement, RestateOptions, Reversal, sameTotals(), totals(), Phases (each one is a separate step the user reviews and approves)

### Community 69 - "routes/constants.ts"
Cohesion: 0.27
Nodes (11): ACCOUNTING, CARGO, CUSTOMER_REGISTER, DOC_REQUEST, INFO, PRIVATE_INVOICE, PURCHASE_REG, RECEIPT_ISSUE (+3 more)

### Community 71 - "table.tsx"
Cohesion: 0.12
Nodes (37): FloatingHeader(), deliveryTableItems, InvoiceTableItem, invoiceTableItems, RECEIPT_ROW_NUMBER, RECEIPT_ROW_NUMBER_CELL, ReceiptColumnLabel(), requestLowerTableItems (+29 more)

### Community 72 - "types/navigation.ts"
Cohesion: 0.40
Nodes (4): DocTabId, DocView, ListFilters, ListTabId

### Community 74 - "helpers/purchaseDraft.ts"
Cohesion: 0.14
Nodes (28): todayJalali(), baseOf(), blankBlock(), blankExpense(), blankGoods(), blankStone(), DraftBase, draftFromSaved() (+20 more)

### Community 77 - "root.tsx"
Cohesion: 0.24
Nodes (4): Header(), Toaster(), App(), HOME

## Ambiguous Edges - Review These
- `Direct slate/teal/emerald palette usage` → `Warm slate/gray remap and brand-* scale`  [AMBIGUOUS]
  .design-sync/conventions.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER`, `TEXT`, `CALCULATED` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 300 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `dependencies`, `package.json`, `default-exports.ts`, `receipts/index.tsx`, `cn`, `TableBody`, `BlockCards.tsx`, `segmented-control.tsx`, `PurchasesList.tsx`, `useIsMobile`, `FilterSheet.tsx`, `TableCell`, `StockCard.tsx`, `store/types.ts`, `ServiceItem`, `useSettingsStore`, `Alert`, `purchases/columns.tsx`, `CustomerForm.tsx`, `PersianCalendar.tsx`, `Toast Hook`, `useWarehouseStore`, `useIsMobile`, `receipt.tsx`, `lucide-react`, `InvoicesList.tsx`, `accounting/index.tsx`, `root.tsx`, `convertToPersianDigits`, `useAccountingStore`, `jalali.ts`, `DataTable.tsx`, `Button`, `TablePagination.tsx`, `table.tsx`, `root.tsx`?**
  _High betweenness centrality (0.181) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `convertToPersianDigits()` (e.g. with `accounting-design.md` and `accounting-review-later.md`) actually correct?**
  _`convertToPersianDigits()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/settings/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `default-exports.ts`, `receipts/index.tsx`, `BlockCards.tsx`, `segmented-control.tsx`, `PurchasesList.tsx`, `FilterSheet.tsx`, `TableCell`, `StockCard.tsx`, `ServiceItem`, `useSettingsStore`, `Alert`, `purchases/columns.tsx`, `CustomerForm.tsx`, `PersianCalendar.tsx`, `Toast Hook`, `useIsMobile`, `receipt.tsx`, `InvoicesList.tsx`, `accounting/index.tsx`, `convertToPersianDigits`, `react`, `useAccountingStore`, `jalali.ts`, `DataTable.tsx`, `Button`, `TablePagination.tsx`, `invoice-table-restyle.md`, `table.tsx`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Should `warehouse/helpers.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14039408866995073 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Direct slate/teal/emerald palette usage` and `Warm slate/gray remap and brand-* scale`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._