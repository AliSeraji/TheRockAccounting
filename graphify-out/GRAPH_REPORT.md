# Graph Report - TheRockAccounting  (2026-12-04)

## Corpus Check
- 415 files · ~128,502 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .css 1, .ico 1)

## Summary
- 2006 nodes · 9037 edges · 74 communities (65 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 290 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `df051ca6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/settings/types.ts
- receipt.tsx
- utils.ts
- package.json
- invoices/helpers.ts
- useIsMobile
- InvoiceDataType
- cn
- FieldTypes
- BlockCards.tsx
- segmented-control.tsx
- helpers/money.ts
- index.ts
- AnimatedSections.tsx
- Modern Stone Logo (Rock Fact brand mark)
- utils.ts
- table.tsx
- sections/treasury.ts
- useWarehouse.ts
- store/types.ts
- ServiceItem
- settings/common.tsx
- Alert
- shadcn components.json
- AccountStatement.tsx
- TypeScript Config
- receipts/index.tsx
- Toast Hook
- useWarehouseStore
- devDependencies
- Design-sync Previews
- Tooling & Theme Docs
- convertToPersianDigits
- Invoice Architecture Concepts
- Design-sync Bundle Rules
- graphify
- warehouse/helpers.ts
- Button
- helpers/purchaseDraft.ts
- gen-types Script
- accounting/index.tsx
- root.tsx
- Stock Ledger Concepts
- Design-sync Pipeline
- TablePagination.tsx
- lines/columns.ts
- Design-sync Conventions
- react
- Invoice Saving Concepts
- Package Scripts
- InvoiceDetails.tsx
- Fonts & Printing
- graphify Rules
- Persian Digits & Rial
- Client-only Code & Jalali Dates
- alphaAgent Template
- React Compiler Plugin
- store/types.ts
- useAccountingStore
- AccountStatement.tsx
- receipts/index.tsx
- customers/helpers.ts
- ItemDialog.tsx
- invoice-table-restyle.md
- ItemDialog.tsx
- mobile.tsx
- root.tsx
- routes/constants.ts
- The ledger (`app/store/accounting/sections/ledger.ts`)
- ListHeader.tsx
- toggle-group.tsx
- purchaseLines.ts
- @hassanmojab/react-modern-calendar-datepicker

## God Nodes (most connected - your core abstractions)
1. `cn()` - 276 edges
2. `react` - 254 edges
3. `convertToPersianDigits()` - 226 edges
4. `The ledger (`app/store/accounting/sections/ledger.ts`)` - 100 edges
5. `useAccountingStore` - 98 edges
6. `lucide-react` - 81 edges
7. `Button` - 71 edges
8. `convertToEnDigits()` - 61 edges
9. `Input` - 57 edges
10. `Card` - 54 edges

## Surprising Connections (you probably didn't know these)
- `Context` --references--> `DataTable()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/data-table/DataTable.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `DocView`  [INFERRED]
  .claude/plans/accounting-page.md → app/store/accounting/types/navigation.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `AllocationList()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/money/dialog/AllocationList.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `InstrumentCard()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/money/dialog/InstrumentCard.tsx
- `Accounting page (حسابداری) — plan` --references--> `PurchasesList()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/purchases/PurchasesList.tsx

## Import Cycles
- 3-file cycle: `app/store/accounting/sections/money.ts -> app/store/invoices/useInvoicesStore.ts -> app/store/accounting/useAccounting.ts -> app/store/accounting/sections/money.ts`

## Hyperedges (group relationships)
- **design-sync bundle build inputs** — _design_sync_notes_synth_entry_mode, _design_sync_notes_default_exports_module, _design_sync_notes_gen_types_mjs, _design_sync_notes_cfg_cssentry, _design_sync_notes_cfg_extrafonts [EXTRACTED 1.00]
- **Invoice store selection via InvoiceStoreKey** — claude_invoicestorecontext, claude_useinvoiceform, claude_draft_editor_stores, claude_invoiceformslice, claude_invoicebody [EXTRACTED 1.00]
- **Append-only stock ledger (کاردکس)** — claude_stock_movements_ledger, claude_makemovement, claude_adjuststock, claude_stockcard [EXTRACTED 1.00]
- **Rock Fact business domains depicted in logo (stone products, warehouse stock, invoicing, accounting)** — app_assets_modern_stone_logo_stone_slabs_motif, app_assets_modern_stone_logo_warehouse_motif, app_assets_modern_stone_logo_invoice_document_motif, app_assets_modern_stone_logo_calculator_motif [INFERRED 0.85]

## Communities (74 total, 9 thin omitted)

### Community 0 - "store/settings/types.ts"
Cohesion: 0.09
Nodes (43): CompanyDataErrors, formatDataErrors(), useCompanyFieldError(), digitsOnly(), isValidBankAccount(), isValidCardNumber(), isValidEconomicCode(), isValidEmail() (+35 more)

### Community 1 - "receipt.tsx"
Cohesion: 0.22
Nodes (13): AdditionalNote(), InfoBox(), InfoRow(), Props, Note(), ReceiptPage(), Divider(), MetaRow() (+5 more)

### Community 2 - "utils.ts"
Cohesion: 0.18
Nodes (15): IdentityFieldProps, StoneCodeInput(), StoneCodeInputProps, StoneTypeInput(), StoneTypeInputProps, StoneSuggestion, baseName, dahgan (+7 more)

### Community 3 - "package.json"
Cohesion: 0.03
Nodes (88): dependencies, add@^2.0.6, clsx@^2.1.1, @fontsource-variable/vazirmatn@^5.2.8, lucide-react@^0.562.0, motion@^13.1.0, next-themes@^0.4.6, @radix-ui/react-accordion@^1.2.0 (+80 more)

### Community 4 - "invoices/helpers.ts"
Cohesion: 0.19
Nodes (16): SalesInvoice(), salesPages(), SalesTable(), printableServices(), SalesReceiptPageData, salesReceiptPager(), BLOCK_INPUTS, BuyerResolution (+8 more)

### Community 5 - "useIsMobile"
Cohesion: 0.21
Nodes (19): COLUMNS, NUMBER_COLUMN, FORM_TEXT, MoneyForm, BlockLines(), ExpenseLines(), GoodsLines(), StoneLines() (+11 more)

### Community 6 - "InvoiceDataType"
Cohesion: 0.29
Nodes (8): ReceiptTableProps, DeliveryTableBodyProps, TableProps, SalesTableFooter(), SalesTableProps, SalesTableRowProps, InvoiceDataType, InvoiceTotals

### Community 7 - "cn"
Cohesion: 0.09
Nodes (39): FieldGroup(), FieldLegend(), FieldSet(), PopoverDescription(), PopoverHeader(), PopoverTitle(), SelectLabel, SelectSeparator (+31 more)

### Community 8 - "FieldTypes"
Cohesion: 0.33
Nodes (6): FieldTypes, CALCULATED, NUMBER, PRICE, TEXT, FormFieldProps

### Community 9 - "BlockCards.tsx"
Cohesion: 0.05
Nodes (113): BlockCards(), ExpenseCards(), TEXT_INPUT, GoodsCards(), StoneCards(), blockLineSummary(), digits(), expenseLineSummary() (+105 more)

### Community 10 - "segmented-control.tsx"
Cohesion: 0.26
Nodes (12): IconTitle(), SEGMENT_ON, SEGMENT_TRACK, SEGMENT_TRANSITION, SegmentedControlProps, SegmentedOption, SidebarMenuButton(), sidebarMenuButtonVariants (+4 more)

### Community 11 - "helpers/money.ts"
Cohesion: 0.11
Nodes (48): defaultAccount(), FormState, initialState(), MoneyPrefill, newInstrument(), useMoneyForm(), LINKED, NONE (+40 more)

### Community 12 - "index.ts"
Cohesion: 0.10
Nodes (26): createCategoriesSlice(), isTaken(), SEED_NAMES, seedCategories, createLedgerSlice(), createNavigationSlice(), NO_FILTERS, Counters (+18 more)

### Community 14 - "Modern Stone Logo (Rock Fact brand mark)"
Cohesion: 0.32
Nodes (8): Modern Stone Logo (Rock Fact brand mark), Calculator icon (accounting), Dark hexagonal shield frame, Embedded base64 PNG raster (1174x1254 RGBA), Gold/bronze swoosh accent, Invoice document icon, Marble and stone slab motif, Warehouse with shelved stone blocks motif

### Community 15 - "utils.ts"
Cohesion: 0.22
Nodes (25): AllocationList(), BlockRow(), NumberField, ExpenseRow(), GoodsRow(), NumberField, StoneRow(), DeleteCell() (+17 more)

### Community 16 - "table.tsx"
Cohesion: 0.20
Nodes (19): FloatingHeader(), deliveryTableItems, invoiceTableItems, ReceiptColumnLabel(), requestLowerTableItems, requestUpperTableItems, salesTableItems, DeliveryTableHeader() (+11 more)

### Community 17 - "sections/treasury.ts"
Cohesion: 0.14
Nodes (30): can(), balanceOf(), balances(), chequesInHand(), moneyInOut(), moneyTotals(), NOT_IN_OR_OUT, personBalance() (+22 more)

### Community 18 - "useWarehouse.ts"
Cohesion: 0.15
Nodes (20): createBlocksSlice(), emptyBlock, createEditorSlice(), createMiscSlice(), emptyMisc, createNavigationSlice(), createRawSlice(), emptyRaw (+12 more)

### Community 19 - "store/types.ts"
Cohesion: 0.10
Nodes (39): ReceiptPageProps, SalesReceiptPageProps, buyerFromCustomer(), computeBlockTotals(), computePaymentTotals(), computeTotals(), createInvoiceFormSlice(), emptyService() (+31 more)

### Community 20 - "ServiceItem"
Cohesion: 0.25
Nodes (10): ReceiptProps, CustomerInfoBox(), CustomerInfoBoxProps, Body(), Row(), LowerTable(), RequestReceiptHeader(), RequestReceiptPage() (+2 more)

### Community 21 - "settings/common.tsx"
Cohesion: 0.11
Nodes (24): ACCENT, ACCENTS, ALERT, DANGER, IconComponent, ICONS_BY_NAME, SectionCard(), SectionCardProps (+16 more)

### Community 22 - "Alert"
Cohesion: 0.25
Nodes (14): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogMedia() (+6 more)

### Community 23 - "shadcn components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 24 - "AccountStatement.tsx"
Cohesion: 0.15
Nodes (21): DOC_TYPE_LABELS, DocumentLookup, documentTitle(), sourceTitle(), useOpenDocument(), AccountCard(), KIND, AccountsPanel() (+13 more)

### Community 25 - "TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, baseUrl, esModuleInterop, jsx, lib, module, moduleResolution, noEmit (+9 more)

### Community 27 - "receipts/index.tsx"
Cohesion: 0.15
Nodes (15): dashboardItems, DashboardCard(), DashboardCardProps, PersianCalendar(), getHolidays(), hijriFormatter, HOLIDAY_OVERRIDES, isFriday() (+7 more)

### Community 28 - "Toast Hook"
Cohesion: 0.11
Nodes (23): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle, toastVariants (+15 more)

### Community 29 - "useWarehouseStore"
Cohesion: 0.16
Nodes (24): BlockWarehouseSection(), blockColumns, goodsCodeColumn, goodsUnitColumn, miscColumns, rawColumns, stoneColumns, IconComponent (+16 more)

### Community 30 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, @babel/core@^7.22.0, babel-plugin-react-compiler@^1.0.0, @babel/preset-typescript@^7.22.0, @locator/babel-jsx@^0.5.1, prettier@^3.7.4, @react-router/dev@^7.10.1, tailwindcss@^4.1.13 (+25 more)

### Community 31 - "Design-sync Previews"
Cohesion: 0.12
Nodes (4): columns, customers, invoiceItems, roleColors

### Community 32 - "Tooling & Theme Docs"
Cohesion: 0.19
Nodes (10): Direct slate/teal/emerald palette usage, Theme token classes, cfg.cssEntry (compiled root-*.css), Tailwind v4 CSS-only config (app/app.css), Warm slate/gray remap and brand-* scale, yarn package manager, yarn typecheck (only static check), Docker deployment (+2 more)

### Community 34 - "convertToPersianDigits"
Cohesion: 0.14
Nodes (27): STONE_COLUMNS, amount(), code(), hasValue(), text(), InfoRow(), Props, SalesInfoBox() (+19 more)

### Community 35 - "Invoice Architecture Concepts"
Cohesion: 0.17
Nodes (12): Prop-less page-level components, Draft and editor invoice store instances, InvoiceBody (components/invoice/index.tsx), invoiceFormSlice (withTotals), InvoiceKind (stone | block), InvoiceStoreContext / InvoiceStoreKey, Config-based routing (app/routes.ts), selectInvoiceStones / selectInvoiceBlocks (+4 more)

### Community 36 - "Design-sync Bundle Rules"
Cohesion: 0.18
Nodes (10): Sidebar parts require SidebarProvider, componentSrcMap pins, dtsPropsFor overrides for shadcn wrappers, Folder-qualified exports for colliding names, gen-types.mjs prop-contract generator, package.json publishConfig.types, lib/source-kit.mjs component derivation, tsconfigPathsPlugin (lib/bundle.mjs) (+2 more)

### Community 38 - "warehouse/helpers.ts"
Cohesion: 0.10
Nodes (31): renderStock(), AREA_INPUTS, calcBlockVolume(), calcStoneArea(), deriveBlock(), deriveStone(), formatQuantity(), isNegativeVolume() (+23 more)

### Community 39 - "Button"
Cohesion: 0.15
Nodes (30): FormDialog(), InvoiceActions(), PersianDatePicker(), PersianDatePickerProps, SingleCalendar, previewTitle(), ReceiptOutputDialog(), switchTriggerClass (+22 more)

### Community 40 - "helpers/purchaseDraft.ts"
Cohesion: 0.16
Nodes (26): baseOf(), blankBlock(), blankExpense(), blankGoods(), blankStone(), DraftBase, draftFromSaved(), draftOfKind() (+18 more)

### Community 41 - "gen-types Script"
Cohesion: 0.20
Nodes (6): files, lines, out, root, specifier(), srcDir

### Community 42 - "accounting/index.tsx"
Cohesion: 0.29
Nodes (10): ACCOUNTING_SECTIONS, AccountingSection, AnimatedSections(), PageTabs(), PageHeader(), Accounting(), SECTION_COMPONENTS, ReceiptIssue() (+2 more)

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

### Community 47 - "lines/columns.ts"
Cohesion: 0.16
Nodes (16): BLOCK_LINE_COLUMNS, BLOCK_TABLE, EXPENSE_COLUMNS, EXPENSE_TABLE, GOODS_COLUMNS, GOODS_TABLE, STONE_LINE_COLUMNS, STONE_TABLE (+8 more)

### Community 48 - "Design-sync Conventions"
Cohesion: 0.29
Nodes (7): Button variant and size props, Customer card example (Card + Table), dir=rtl on each Persian container, Destructive button dark-text render warn, Preview story format, Undefined --destructive-foreground, Per-container dir=rtl

### Community 49 - "react"
Cohesion: 0.05
Nodes (118): ChequesSection(), AMOUNT_CLASS, InstrumentCard(), METHOD_OPTIONS, OverviewSection(), CostsCard(), PurchaseHeaderCard(), FixedWarehouse() (+110 more)

### Community 50 - "Invoice Saving Concepts"
Cohesion: 0.29
Nodes (7): Shared Alert dialog (warehouse/Alert.tsx), Generic DataTable with DataTableColumn, Sales invoice locking (isLocked), InvoicesSection (list / detail / editor), saveInvoice (validate, number, finalize), useInvoiceSaver, useInvoicesStore (saved invoices)

### Community 51 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, format:check, start, typecheck

### Community 52 - "InvoiceDetails.tsx"
Cohesion: 0.06
Nodes (68): DATE_OPTIONS, DateFilterPopover(), DateFilterPopoverProps, DateRangePanel(), DateRangePanelProps, DateRangePicker, TodayButton(), TodayButtonProps (+60 more)

### Community 53 - "Fonts & Printing"
Cohesion: 0.33
Nodes (5): Samim body font and font-vazirmatn for print, cfg.extraFonts (Samim, Vazirmatn), Samim body font, font-vazirmatn for print, receiptPager / salesReceiptPager, Receipt printing (receiptOutputDialog, window.print)

### Community 60 - "store/types.ts"
Cohesion: 0.16
Nodes (24): InvoiceTableItem, RECEIPT_ROW_NUMBER, RECEIPT_ROW_NUMBER_CELL, BlockDeliveryTable(), blockDeliveryTableItems, BlockDeliveryTableProps, deliveryPages(), DeliveryReceipt() (+16 more)

### Community 61 - "useAccountingStore"
Cohesion: 0.13
Nodes (33): SettlementList(), detailOf(), partyOf(), purchaseColumns(), documentName(), PURCHASE_KIND_LABELS, PURCHASE_KIND_OPTIONS, PURCHASE_KIND_SWITCH (+25 more)

### Community 62 - "AccountStatement.tsx"
Cohesion: 0.09
Nodes (31): amount, date, direction, method, MONEY_CARD_COLUMNS, MONEY_COLUMNS, number, person (+23 more)

### Community 64 - "receipts/index.tsx"
Cohesion: 0.21
Nodes (12): ACCENT, IconComponent, ICONS_BY_NAME, RECEIPT_SECTIONS, PlaceholderSection(), PlaceholderSectionProps, ReceiptSectionDescriptor, ReceiptSectionId (+4 more)

### Community 67 - "customers/helpers.ts"
Cohesion: 0.09
Nodes (49): PersonPicker(), customerColumns, ACCOUNT_ROLE_OPTIONS, PERSON_TYPE_OPTIONS, roleColors, SALE_RATE_OPTIONS, BuyerInput(), buyerInputClass (+41 more)

### Community 71 - "ItemDialog.tsx"
Cohesion: 0.13
Nodes (29): ViewHeader(), FieldContent(), FieldTitle(), TabsContent, FormFieldConfig, STOCK_DOCUMENTS, formatDateTime(), formatNumber() (+21 more)

### Community 72 - "invoice-table-restyle.md"
Cohesion: 0.10
Nodes (14): RowCountBadge(), Badge(), badgeVariants, restate(), Restatement, RestateOptions, Reversal, sameTotals() (+6 more)

### Community 75 - "ItemDialog.tsx"
Cohesion: 0.17
Nodes (18): useNewStockItem(), blockFormFields, goodsCodeField, goodsUnitField, miscFormFields, MOVEMENT_REASONS, rawFormFields, stoneFormFields (+10 more)

### Community 76 - "mobile.tsx"
Cohesion: 0.42
Nodes (7): MobilePageTabs(), PageTabsProps, SettingsTopBar(), SettingsMobileTablist(), TabsList, TabsTrigger, Settings()

### Community 77 - "root.tsx"
Cohesion: 0.23
Nodes (4): Header(), Toaster(), App(), HOME

### Community 78 - "routes/constants.ts"
Cohesion: 0.27
Nodes (11): ACCOUNTING, CARGO, CUSTOMER_REGISTER, DOC_REQUEST, INFO, PRIVATE_INVOICE, PURCHASE_REG, RECEIPT_ISSUE (+3 more)

### Community 79 - "The ledger (`app/store/accounting/sections/ledger.ts`)"
Cohesion: 0.10
Nodes (35): DIRECTION_OPTIONS, METHOD_LABELS, MoneyDirectionBadge(), InstrumentList(), MoneySummary(), PersonBalance(), MoneyFormText, MoneyDialog() (+27 more)

### Community 80 - "ListHeader.tsx"
Cohesion: 0.22
Nodes (15): clearFilters(), isFilterActive(), resetFilter(), FilterSheet(), FilterSheetProps, ListHeaderProps, ListFilter, MobileRole (+7 more)

### Community 81 - "toggle-group.tsx"
Cohesion: 0.27
Nodes (9): ToggleGroup(), ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants, class-variance-authority@^0.7.1, radix-ui@^1.4.3, class-variance-authority (+1 more)

### Community 82 - "purchaseLines.ts"
Cohesion: 0.15
Nodes (34): PurchaseColumnContext, saveNote(), measure(), purchaseTotalStats(), BLOCK_INPUTS, deriveBlockLine(), deriveGoodsLine(), deriveLines() (+26 more)

## Ambiguous Edges - Review These
- `Direct slate/teal/emerald palette usage` → `Warm slate/gray remap and brand-* scale`  [AMBIGUOUS]
  .design-sync/conventions.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER`, `TEXT`, `CALCULATED` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 330 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `receipt.tsx`, `utils.ts`, `package.json`, `invoices/helpers.ts`, `useIsMobile`, `InvoiceDataType`, `cn`, `BlockCards.tsx`, `segmented-control.tsx`, `helpers/money.ts`, `AnimatedSections.tsx`, `utils.ts`, `table.tsx`, `store/types.ts`, `ServiceItem`, `settings/common.tsx`, `Alert`, `AccountStatement.tsx`, `receipts/index.tsx`, `Toast Hook`, `useWarehouseStore`, `convertToPersianDigits`, `Button`, `accounting/index.tsx`, `root.tsx`, `TablePagination.tsx`, `lines/columns.ts`, `InvoiceDetails.tsx`, `store/types.ts`, `useAccountingStore`, `AccountStatement.tsx`, `receipts/index.tsx`, `customers/helpers.ts`, `ItemDialog.tsx`, `invoice-table-restyle.md`, `ItemDialog.tsx`, `mobile.tsx`, `root.tsx`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `ListHeader.tsx`, `toggle-group.tsx`, `purchaseLines.ts`?**
  _High betweenness centrality (0.204) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `convertToPersianDigits()` (e.g. with `accounting-design.md` and `accounting-review-later.md`) actually correct?**
  _`convertToPersianDigits()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/settings/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09433962264150944 - nodes in this community are weakly interconnected._
- **Why does `convertToPersianDigits()` connect `convertToPersianDigits` to `receipt.tsx`, `utils.ts`, `invoices/helpers.ts`, `useIsMobile`, `InvoiceDataType`, `BlockCards.tsx`, `helpers/money.ts`, `utils.ts`, `table.tsx`, `ServiceItem`, `AccountStatement.tsx`, `receipts/index.tsx`, `useWarehouseStore`, `Button`, `TablePagination.tsx`, `react`, `InvoiceDetails.tsx`, `store/types.ts`, `useAccountingStore`, `AccountStatement.tsx`, `customers/helpers.ts`, `ItemDialog.tsx`, `invoice-table-restyle.md`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `ListHeader.tsx`, `purchaseLines.ts`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Are the 99 inferred relationships involving `The ledger (`app/store/accounting/sections/ledger.ts`)` (e.g. with `MoneyDirectionBadge()` and `AllocationList()`) actually correct?**
  _`The ledger (`app/store/accounting/sections/ledger.ts`)` has 99 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Direct slate/teal/emerald palette usage` and `Warm slate/gray remap and brand-* scale`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._