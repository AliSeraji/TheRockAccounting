# Graph Report - TheRockAccounting  (2026-12-10)

## Corpus Check
- 449 files · ~150,089 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .css 1, .ico 1)

## Summary
- 2192 nodes · 10210 edges · 85 communities (77 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 349 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `46c03f20`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/settings/types.ts
- react
- Input
- stockLink.ts
- cheques/columns.tsx
- useIsMobile
- allocations.ts
- cn
- package.json
- row-cards/summary.ts
- segmented-control.tsx
- MoneyFlow.tsx
- useBlockInvoiceStore.ts
- PurchasesList.tsx
- fields.tsx
- utils.ts
- index.ts
- sales/BlockTable.tsx
- useWarehouse.ts
- restate
- InvoiceDataType
- settings/common.tsx
- Alert
- shadcn components.json
- useMoneyRows.ts
- TypeScript Config
- invoices/helpers.ts
- receipts/index.tsx
- Toast Hook
- useWarehouseStore
- devDependencies
- Design-sync Previews
- Tooling & Theme Docs
- InvoiceDetails.tsx
- sales/ServicesTable.tsx
- Invoice Architecture Concepts
- Design-sync Bundle Rules
- graphify
- warehouse/helpers.ts
- Button
- helpers/purchaseDraft.ts
- gen-types Script
- formatRialAmount
- root.tsx
- Stock Ledger Concepts
- Design-sync Pipeline
- TablePagination.tsx
- AllocationList.tsx
- Design-sync Conventions
- invoice-table-restyle.md
- Invoice Saving Concepts
- Package Scripts
- jalali.ts
- Fonts & Printing
- graphify Rules
- Persian Digits & Rial
- Client-only Code & Jalali Dates
- alphaAgent Template
- React Compiler Plugin
- TableRow
- The ledger (`app/store/accounting/sections/ledger.ts`)
- delivery/index.tsx
- routes/constants.ts
- root.tsx
- helpers/money.ts
- recentColumns.tsx
- customers/helpers.ts
- AccountStatement.tsx
- field.tsx
- accounting/index.tsx
- NumberingSection.tsx
- DataTable.tsx
- purchaseLines.ts
- recentRows.ts
- warehouse/constants.ts
- StockCard.tsx
- AllocationList.tsx
- toggle-group.tsx
- sales/Note.tsx
- ListHeader.tsx
- BulletTextarea.tsx
- ItemDialog.tsx
- sales/ReceiptHeader.tsx
- warehouse/columns.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 303 edges
2. `react` - 275 edges
3. `convertToPersianDigits()` - 266 edges
4. `The ledger (`app/store/accounting/sections/ledger.ts`)` - 132 edges
5. `useAccountingStore` - 125 edges
6. `lucide-react` - 90 edges
7. `Button` - 81 edges
8. `convertToEnDigits()` - 62 edges
9. `Input` - 61 edges
10. `Card` - 58 edges

## Surprising Connections (you probably didn't know these)
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `DocView`  [INFERRED]
  .claude/plans/accounting-page.md → app/store/accounting/types/navigation.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `ChequeActions()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/cheques/ChequeActions.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `ChequeDialog()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/cheques/ChequeDialog.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `isAwaiting()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/cheques/common.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `DueBadge()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/cheques/common.tsx

## Import Cycles
- 3-file cycle: `app/store/accounting/sections/cheques.ts -> app/store/invoices/useInvoicesStore.ts -> app/store/accounting/useAccounting.ts -> app/store/accounting/sections/cheques.ts`
- 3-file cycle: `app/store/accounting/sections/money.ts -> app/store/invoices/useInvoicesStore.ts -> app/store/accounting/useAccounting.ts -> app/store/accounting/sections/money.ts`

## Hyperedges (group relationships)
- **design-sync bundle build inputs** — _design_sync_notes_synth_entry_mode, _design_sync_notes_default_exports_module, _design_sync_notes_gen_types_mjs, _design_sync_notes_cfg_cssentry, _design_sync_notes_cfg_extrafonts [EXTRACTED 1.00]
- **Invoice store selection via InvoiceStoreKey** — claude_invoicestorecontext, claude_useinvoiceform, claude_draft_editor_stores, claude_invoiceformslice, claude_invoicebody [EXTRACTED 1.00]
- **Append-only stock ledger (کاردکس)** — claude_stock_movements_ledger, claude_makemovement, claude_adjuststock, claude_stockcard [EXTRACTED 1.00]
- **Rock Fact business domains depicted in logo (stone products, warehouse stock, invoicing, accounting)** — app_assets_modern_stone_logo_stone_slabs_motif, app_assets_modern_stone_logo_warehouse_motif, app_assets_modern_stone_logo_invoice_document_motif, app_assets_modern_stone_logo_calculator_motif [INFERRED 0.85]

## Communities (85 total, 8 thin omitted)

### Community 0 - "store/settings/types.ts"
Cohesion: 0.11
Nodes (32): IdentityInput, CompanyDataErrors, SettingsSectionDescriptor, useCompanyDataErrors(), useCompanyFieldError(), createBackupSection(), initialBackupSettings, createCompanySection() (+24 more)

### Community 1 - "react"
Cohesion: 0.11
Nodes (25): IRAN_BANKS, AdditionalNote(), InfoBox(), InfoRow(), Props, Note(), ReceiptPage(), ReceiptPageProps (+17 more)

### Community 2 - "Input"
Cohesion: 0.11
Nodes (43): ChequeMoveForm(), AllocationList(), ChequeFields(), AMOUNT_CLASS, CARD_CLASS, InstrumentCard(), InstrumentList(), MoneySummary() (+35 more)

### Community 3 - "stockLink.ts"
Cohesion: 0.13
Nodes (27): amount(), goodsOptions(), LineChange, linkChange(), SIZE_FIELDS, StockLine, StockOption, stockOptions() (+19 more)

### Community 4 - "cheques/columns.tsx"
Cohesion: 0.11
Nodes (32): ChequesList(), EMPTY_TITLES, amount, bank, chequeColumns(), dueDate, party(), PARTY_LABELS (+24 more)

### Community 5 - "useIsMobile"
Cohesion: 0.28
Nodes (14): BlockLines(), ExpenseLines(), GoodsLines(), StoneLines(), useNewStockItem(), PurchaseLinesCard(), FloatingTable(), MIN_TABLE_WIDTH (+6 more)

### Community 6 - "allocations.ts"
Cohesion: 0.09
Nodes (52): ChequeActions(), moveClass(), ChequeTimeline(), DOT_CLASS, ChequeStatusBadge(), chequeStatusLabel(), moveEffect(), moveLabel() (+44 more)

### Community 7 - "cn"
Cohesion: 0.09
Nodes (41): FieldGroup(), FieldLegend(), FieldSeparator(), FieldSet(), Popover(), PopoverDescription(), PopoverHeader(), PopoverTitle() (+33 more)

### Community 8 - "package.json"
Cohesion: 0.03
Nodes (92): dependencies, add@^2.0.6, class-variance-authority@^0.7.1, clsx@^2.1.1, @fontsource-variable/vazirmatn@^5.2.8, @hassanmojab/react-modern-calendar-datepicker@^3.1.7, lucide-react@^0.562.0, next-themes@^0.4.6 (+84 more)

### Community 9 - "row-cards/summary.ts"
Cohesion: 0.06
Nodes (94): BlockCards(), ExpenseCards(), TEXT_INPUT, GoodsCards(), StoneCards(), blockLineSummary(), digits(), expenseLineSummary() (+86 more)

### Community 10 - "segmented-control.tsx"
Cohesion: 0.23
Nodes (14): IconTitle(), SEGMENT_ON, SEGMENT_TRACK, SEGMENT_TRANSITION, SegmentedControl(), SegmentedControlProps, SegmentedOption, SidebarMenuButton() (+6 more)

### Community 11 - "MoneyFlow.tsx"
Cohesion: 0.12
Nodes (26): FLOW_SERIES, Legend(), MoneyFlow(), MonthChart, MonthBars(), CONFIG, MonthChart(), MonthTick() (+18 more)

### Community 12 - "useBlockInvoiceStore.ts"
Cohesion: 0.14
Nodes (28): SalesTableProps, computeBlockTotals(), computePaymentTotals(), computeTotals(), createInvoiceFormSlice(), emptyService(), initialFormState, PaymentInputs (+20 more)

### Community 13 - "PurchasesList.tsx"
Cohesion: 0.15
Nodes (19): MoneyList(), RECENT_COLUMNS, RecentDocs(), matches(), normalize(), PurchasesList(), CustomersList(), ROLE_FILTER_OPTIONS (+11 more)

### Community 14 - "fields.tsx"
Cohesion: 0.17
Nodes (21): DigitsField, DigitsFieldProps, DigitsInputProps, SelectField, SelectFieldProps, TextField, TextFieldProps, ToggleField (+13 more)

### Community 15 - "utils.ts"
Cohesion: 0.27
Nodes (22): BlockRow(), NumberField, ExpenseRow(), GoodsRow(), NumberField, StoneRow(), DeleteCell(), FloatingRow() (+14 more)

### Community 16 - "index.ts"
Cohesion: 0.07
Nodes (48): PurchaseColumnContext, AccountDialog(), draftOf(), KIND_OPTIONS, suggestedName(), AccountsPanel(), OpenDialog, TreasurySection() (+40 more)

### Community 17 - "sales/BlockTable.tsx"
Cohesion: 0.33
Nodes (9): InvoiceTableItem, RECEIPT_ROW_NUMBER, RECEIPT_ROW_NUMBER_CELL, blockDeliveryTableItems, BlockDeliveryTableProps, blockSalesTableItems, BlockSalesTableProps, BlockInvoiceItem (+1 more)

### Community 18 - "useWarehouse.ts"
Cohesion: 0.10
Nodes (38): newId(), canBeDisabled(), makeMovement(), QUANTITY_DECIMALS, withStoneQuantity(), createBlocksSlice(), emptyBlock, createEditorSlice() (+30 more)

### Community 19 - "restate"
Cohesion: 0.28
Nodes (7): restate(), Restatement, RestateOptions, Reversal, sameTotals(), totals(), Phases (each one is a separate step the user reviews and approves)

### Community 20 - "InvoiceDataType"
Cohesion: 0.18
Nodes (15): ReceiptProps, ReceiptTableProps, DeliveryTableBodyProps, CustomerInfoBox(), RequestReceiptHeader(), RequestReceiptPage(), RequestReceiptPageProps, Body() (+7 more)

### Community 21 - "settings/common.tsx"
Cohesion: 0.09
Nodes (36): TRANSITION, MobilePageTabs(), PageTabs(), PageTab, PageTabsProps, ACCENT, ACCENTS, ALERT (+28 more)

### Community 22 - "Alert"
Cohesion: 0.25
Nodes (14): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogMedia() (+6 more)

### Community 23 - "shadcn components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 24 - "useMoneyRows.ts"
Cohesion: 0.18
Nodes (16): amount, date, direction, method, MONEY_CARD_COLUMNS, MONEY_COLUMNS, number, person (+8 more)

### Community 25 - "TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, baseUrl, esModuleInterop, jsx, lib, module, moduleResolution, noEmit (+9 more)

### Community 26 - "invoices/helpers.ts"
Cohesion: 0.05
Nodes (77): BlockTable(), InvoiceBody(), InvoiceActions(), InvoiceItemsCard(), invoiceColumns(), INVOICE_KIND_LABELS, InvoiceTypeBadge(), InvoiceDetails() (+69 more)

### Community 27 - "receipts/index.tsx"
Cohesion: 0.15
Nodes (15): dashboardItems, DashboardCard(), DashboardCardProps, PersianCalendar(), getHolidays(), hijriFormatter, HOLIDAY_OVERRIDES, isFriday() (+7 more)

### Community 28 - "Toast Hook"
Cohesion: 0.11
Nodes (23): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle, toastVariants (+15 more)

### Community 29 - "useWarehouseStore"
Cohesion: 0.24
Nodes (18): BlockWarehouseSection(), IconComponent, ICONS_BY_NAME, WAREHOUSE_SECTIONS, WarehouseSectionDescriptor, ItemsCard(), ListItem, MiscItemDialog() (+10 more)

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
Cohesion: 0.17
Nodes (29): ACCOUNTING_SECTIONS, AccountingSection, SectionPlaceholder(), InvoiceTableCard(), CREAM_BODY, AddRowFooter(), ExplanationCard(), INVOICE_TYPE_OPTIONS (+21 more)

### Community 34 - "sales/ServicesTable.tsx"
Cohesion: 0.19
Nodes (11): InfoRow(), Props, SalesInfoBox(), SalesReceiptPageProps, salesServicesTableItems, SalesServicesTableProps, SalesSignature(), SalesSignatureProps (+3 more)

### Community 35 - "Invoice Architecture Concepts"
Cohesion: 0.17
Nodes (12): Prop-less page-level components, Draft and editor invoice store instances, InvoiceBody (components/invoice/index.tsx), invoiceFormSlice (withTotals), InvoiceKind (stone | block), InvoiceStoreContext / InvoiceStoreKey, Config-based routing (app/routes.ts), selectInvoiceStones / selectInvoiceBlocks (+4 more)

### Community 36 - "Design-sync Bundle Rules"
Cohesion: 0.18
Nodes (10): Sidebar parts require SidebarProvider, componentSrcMap pins, dtsPropsFor overrides for shadcn wrappers, Folder-qualified exports for colliding names, gen-types.mjs prop-contract generator, package.json publishConfig.types, lib/source-kit.mjs component derivation, tsconfigPathsPlugin (lib/bundle.mjs) (+2 more)

### Community 38 - "warehouse/helpers.ts"
Cohesion: 0.19
Nodes (17): sectionTitle(), TransferDialogProps, AREA_INPUTS, calcBlockVolume(), calcStoneArea(), deriveBlock(), deriveStone(), isNegativeVolume() (+9 more)

### Community 39 - "Button"
Cohesion: 0.14
Nodes (35): ChequeDialog(), Action, FormDialog(), CustomerForm(), PersianDatePicker(), PersianDatePickerProps, SingleCalendar, previewTitle() (+27 more)

### Community 40 - "helpers/purchaseDraft.ts"
Cohesion: 0.16
Nodes (25): baseOf(), blankBlock(), blankExpense(), blankGoods(), blankStone(), DraftBase, draftFromSaved(), draftOfKind() (+17 more)

### Community 41 - "gen-types Script"
Cohesion: 0.20
Nodes (6): files, lines, out, root, specifier(), srcDir

### Community 42 - "formatRialAmount"
Cohesion: 0.22
Nodes (17): DeliveryTableFooter(), DeliveryTableFooterProps, BlockSalesTable(), SalesTableFooter(), SalesInvoice(), salesPages(), SalesReceiptsPage(), SalesServicesTable() (+9 more)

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
Nodes (28): BLOCK_LINE_COLUMNS, BLOCK_TABLE, EXPENSE_COLUMNS, EXPENSE_TABLE, GOODS_COLUMNS, GOODS_TABLE, STONE_LINE_COLUMNS, STONE_TABLE (+20 more)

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
Cohesion: 0.12
Nodes (28): ChequeFacts(), DATE_OPTIONS, DateFilterPopover(), DateFilterPopoverProps, DateRangePanel(), DateRangePanelProps, DateRangePicker, TodayButton() (+20 more)

### Community 53 - "Fonts & Printing"
Cohesion: 0.33
Nodes (5): Samim body font and font-vazirmatn for print, cfg.extraFonts (Samim, Vazirmatn), Samim body font, font-vazirmatn for print, receiptPager / salesReceiptPager, Receipt printing (receiptOutputDialog, window.print)

### Community 60 - "TableRow"
Cohesion: 0.21
Nodes (17): FloatingHeader(), deliveryTableItems, invoiceTableItems, ReceiptColumnLabel(), requestLowerTableItems, requestUpperTableItems, salesTableItems, DeliveryTableHeaderProps (+9 more)

### Community 61 - "The ledger (`app/store/accounting/sections/ledger.ts`)"
Cohesion: 0.13
Nodes (40): LINKED, NONE, SettlementList(), methodText(), detailOf(), purchaseColumns(), documentName(), PURCHASE_KIND_LABELS (+32 more)

### Community 62 - "delivery/index.tsx"
Cohesion: 0.38
Nodes (8): BlockDeliveryTable(), DeliveryTableHeader(), deliveryPages(), DeliveryReceipt(), ReceiptTable(), DeliveryTableBody(), TableBody(), receiptPager()

### Community 63 - "routes/constants.ts"
Cohesion: 0.27
Nodes (11): ACCOUNTING, CARGO, CUSTOMER_REGISTER, DOC_REQUEST, INFO, PRIVATE_INVOICE, PURCHASE_REG, RECEIPT_ISSUE (+3 more)

### Community 64 - "root.tsx"
Cohesion: 0.14
Nodes (11): Modern Stone Logo (Rock Fact brand mark), Calculator icon (accounting), Dark hexagonal shield frame, Embedded base64 PNG raster (1174x1254 RGBA), Gold/bronze swoosh accent, Invoice document icon, Marble and stone slab motif, Warehouse with shelved stone blocks motif (+3 more)

### Community 65 - "helpers/money.ts"
Cohesion: 0.08
Nodes (60): DIRECTION_OPTIONS, METHOD_LABELS, MoneyFormText, defaultAccount(), EMPTY_CHEQUE, FormState, initialState(), MoneyPrefill (+52 more)

### Community 66 - "recentColumns.tsx"
Cohesion: 0.18
Nodes (11): account, amount, chipClass(), date, kind, KindBadge(), number, party (+3 more)

### Community 67 - "customers/helpers.ts"
Cohesion: 0.07
Nodes (65): PersonPicker(), customerColumns, ACCOUNT_ROLE_OPTIONS, PERSON_TYPE_OPTIONS, roleColors, SALE_RATE_OPTIONS, BuyerInput(), buyerInputClass (+57 more)

### Community 68 - "AccountStatement.tsx"
Cohesion: 0.17
Nodes (18): sourceTitle(), useOpenDocument(), useOpenRef(), AccountStatement(), balanceColumn, dateColumn, descriptionText(), documentColumn (+10 more)

### Community 69 - "field.tsx"
Cohesion: 0.44
Nodes (10): FieldShell(), LogoHandler, InvoiceSection(), StampUploader(), StampUploaderProps, Field(), FieldDescription(), FieldError() (+2 more)

### Community 70 - "accounting/index.tsx"
Cohesion: 0.12
Nodes (26): ChequesSection(), MoneySection(), MoneyTiles(), NewDocButtons(), OpenForm, useMoneyDialog(), count(), KpiTiles() (+18 more)

### Community 71 - "NumberingSection.tsx"
Cohesion: 0.20
Nodes (17): ChequePicker(), FixedWarehouse(), GOODS_OPTIONS, WarehouseField(), ToggleRow(), BackupSection(), CURRENT_JALALI_YEAR, Months (+9 more)

### Community 72 - "DataTable.tsx"
Cohesion: 0.33
Nodes (9): LIST_NUMBER_COLUMN, DataTableProps, DataTableCardProps, DataTableRow(), DataTableRowProps, rowStateClass(), DataTableColumn, DataTableItem (+1 more)

### Community 73 - "purchaseLines.ts"
Cohesion: 0.16
Nodes (29): measure(), purchaseTotalStats(), purchaseTitle(), BLOCK_INPUTS, deriveBlockLine(), deriveGoodsLine(), deriveLines(), deriveStoneLine() (+21 more)

### Community 74 - "recentRows.ts"
Cohesion: 0.30
Nodes (11): chequeRows(), moneyRows(), nameOf(), newestFirst(), purchaseRows(), RecentKind, recentRows(), RecentSources (+3 more)

### Community 75 - "warehouse/constants.ts"
Cohesion: 0.13
Nodes (17): blockFormFields, FieldTypes, CALCULATED, NUMBER, PRICE, TEXT, goodsCodeField, goodsUnitField (+9 more)

### Community 76 - "StockCard.tsx"
Cohesion: 0.39
Nodes (8): stockUnit(), amountClass(), COLUMNS, describe(), isDocument(), sectionTitle(), signedDelta(), StockCard()

### Community 77 - "AllocationList.tsx"
Cohesion: 0.43
Nodes (4): COLUMNS, NUMBER_COLUMN, FORM_TEXT, MoneyForm

### Community 78 - "toggle-group.tsx"
Cohesion: 0.43
Nodes (6): ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants, class-variance-authority, radix-ui

### Community 79 - "sales/Note.tsx"
Cohesion: 0.53
Nodes (5): Props, rial(), SalesNote(), TotalRow(), invoiceTax()

### Community 80 - "ListHeader.tsx"
Cohesion: 0.35
Nodes (10): clearFilters(), isFilterActive(), resetFilter(), FilterSheet(), FilterSheetProps, ListHeader(), ListHeaderProps, ListFilter (+2 more)

### Community 81 - "BulletTextarea.tsx"
Cohesion: 0.48
Nodes (6): BulletTextarea(), BulletTextareaProps, displayCaret(), fromDisplay(), toDisplay(), TextareaProps

### Community 82 - "ItemDialog.tsx"
Cohesion: 0.23
Nodes (12): TabsContent, Textarea, FormFieldConfig, DialogItem, ItemDialogProps, ItemForm(), ItemFormProps, WarehouseGateProps (+4 more)

### Community 83 - "sales/ReceiptHeader.tsx"
Cohesion: 0.53
Nodes (5): Divider(), IconTxtRow(), MetaRow(), Props, SalesReceiptHeader()

### Community 86 - "warehouse/columns.tsx"
Cohesion: 0.14
Nodes (19): EMPTY, FieldContent(), FieldTitle(), blockColumns, goodsCodeColumn, goodsUnitColumn, miscColumns, rawColumns (+11 more)

## Ambiguous Edges - Review These
- `Direct slate/teal/emerald palette usage` → `Warm slate/gray remap and brand-* scale`  [AMBIGUOUS]
  .design-sync/conventions.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER`, `TEXT`, `CALCULATED` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 360 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `store/settings/types.ts`, `Input`, `stockLink.ts`, `cheques/columns.tsx`, `useIsMobile`, `allocations.ts`, `cn`, `package.json`, `row-cards/summary.ts`, `segmented-control.tsx`, `MoneyFlow.tsx`, `PurchasesList.tsx`, `fields.tsx`, `utils.ts`, `index.ts`, `sales/BlockTable.tsx`, `InvoiceDataType`, `settings/common.tsx`, `Alert`, `useMoneyRows.ts`, `invoices/helpers.ts`, `receipts/index.tsx`, `Toast Hook`, `useWarehouseStore`, `InvoiceDetails.tsx`, `sales/ServicesTable.tsx`, `warehouse/helpers.ts`, `Button`, `formatRialAmount`, `root.tsx`, `TablePagination.tsx`, `AllocationList.tsx`, `jalali.ts`, `TableRow`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `delivery/index.tsx`, `root.tsx`, `helpers/money.ts`, `recentColumns.tsx`, `customers/helpers.ts`, `AccountStatement.tsx`, `field.tsx`, `accounting/index.tsx`, `NumberingSection.tsx`, `DataTable.tsx`, `warehouse/constants.ts`, `StockCard.tsx`, `AllocationList.tsx`, `toggle-group.tsx`, `sales/Note.tsx`, `ListHeader.tsx`, `BulletTextarea.tsx`, `ItemDialog.tsx`, `sales/ReceiptHeader.tsx`, `warehouse/columns.tsx`?**
  _High betweenness centrality (0.180) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `convertToPersianDigits()` (e.g. with `accounting-design.md` and `accounting-files.md`) actually correct?**
  _`convertToPersianDigits()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/settings/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10853658536585366 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `store/settings/types.ts`, `react`, `Input`, `stockLink.ts`, `cheques/columns.tsx`, `useIsMobile`, `allocations.ts`, `row-cards/summary.ts`, `segmented-control.tsx`, `MoneyFlow.tsx`, `PurchasesList.tsx`, `fields.tsx`, `utils.ts`, `index.ts`, `settings/common.tsx`, `Alert`, `invoices/helpers.ts`, `receipts/index.tsx`, `Toast Hook`, `InvoiceDetails.tsx`, `Button`, `formatRialAmount`, `TablePagination.tsx`, `invoice-table-restyle.md`, `jalali.ts`, `TableRow`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `delivery/index.tsx`, `helpers/money.ts`, `recentColumns.tsx`, `customers/helpers.ts`, `AccountStatement.tsx`, `field.tsx`, `accounting/index.tsx`, `NumberingSection.tsx`, `DataTable.tsx`, `StockCard.tsx`, `toggle-group.tsx`, `ListHeader.tsx`, `ItemDialog.tsx`, `sales/ReceiptHeader.tsx`, `warehouse/columns.tsx`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Are the 131 inferred relationships involving `The ledger (`app/store/accounting/sections/ledger.ts`)` (e.g. with `ChequeActions()` and `ChequeDialog()`) actually correct?**
  _`The ledger (`app/store/accounting/sections/ledger.ts`)` has 131 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Direct slate/teal/emerald palette usage` and `Warm slate/gray remap and brand-* scale`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._