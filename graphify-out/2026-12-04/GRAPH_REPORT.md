# Graph Report - TheRockAccounting  (2026-12-04)

## Corpus Check
- 413 files · ~126,301 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .css 1, .ico 1)

## Summary
- 1994 nodes · 8922 edges · 93 communities (76 shown, 17 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 281 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `df051ca6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/settings/types.ts
- helpers/ledger.ts
- useAccounting.ts
- dependencies
- invoices/helpers.ts
- stockLink.ts
- lucide-react
- cn
- CardHeader
- BlockCards.tsx
- segmented-control.tsx
- sections/purchases.ts
- index.ts
- NumberingSection.tsx
- Modern Stone Logo (Rock Fact brand mark)
- utils.ts
- StockCard.tsx
- sections/treasury.ts
- useWarehouse.ts
- store/types.ts
- default-exports.ts
- settings/common.tsx
- Alert
- shadcn components.json
- useInvoicesStore.ts
- TypeScript Config
- useIsMobile
- receipts/index.tsx
- Toast Hook
- useWarehouseStore
- devDependencies
- Design-sync Previews
- Tooling & Theme Docs
- card.tsx
- react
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
- details/columns.tsx
- Design-sync Conventions
- convertToPersianDigits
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
- Card
- AccountStatement.tsx
- useInvoiceForm.ts
- receipts/index.tsx
- helpers/money.ts
- validate.ts
- customers/helpers.ts
- fields.tsx
- FilterSheet.tsx
- package.json
- warehouse/columns.tsx
- invoice-table-restyle.md
- convertToEnDigits
- DataTable.tsx
- ItemDialog.tsx
- mobile.tsx
- root.tsx
- routes/constants.ts
- MoneySection.tsx
- ListHeader.tsx
- toggle-group.tsx
- helpers/purchases.ts
- @radix-ui/react-separator@^1.1.0
- PageHeader
- @hassanmojab/react-modern-calendar-datepicker
- @radix-ui/react-slider@^1.2.0
- @radix-ui/react-menubar@^1.1.1
- @radix-ui/react-switch@^1.1.0
- @radix-ui/react-toggle@^1.1.0
- @radix-ui/react-toggle-group@^1.1.0
- shadcn@^3.8.4
- tailwindcss-animate@^1.0.7

## God Nodes (most connected - your core abstractions)
1. `cn()` - 274 edges
2. `react` - 252 edges
3. `convertToPersianDigits()` - 224 edges
4. `useAccountingStore` - 93 edges
5. `The ledger (`app/store/accounting/sections/ledger.ts`)` - 92 edges
6. `lucide-react` - 81 edges
7. `Button` - 71 edges
8. `convertToEnDigits()` - 61 edges
9. `Input` - 57 edges
10. `Card` - 54 edges

## Surprising Connections (you probably didn't know these)
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `DocView`  [INFERRED]
  .claude/plans/accounting-page.md → app/store/accounting/types/navigation.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `MoneyList()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/money/MoneyList.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `MoneySection()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/money/MoneySection.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `MoneyTiles()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/money/MoneyTiles.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `NewDocButtons()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/money/NewDocButtons.tsx

## Import Cycles
- 3-file cycle: `app/store/accounting/sections/money.ts -> app/store/invoices/useInvoicesStore.ts -> app/store/accounting/useAccounting.ts -> app/store/accounting/sections/money.ts`

## Hyperedges (group relationships)
- **design-sync bundle build inputs** — _design_sync_notes_synth_entry_mode, _design_sync_notes_default_exports_module, _design_sync_notes_gen_types_mjs, _design_sync_notes_cfg_cssentry, _design_sync_notes_cfg_extrafonts [EXTRACTED 1.00]
- **Invoice store selection via InvoiceStoreKey** — claude_invoicestorecontext, claude_useinvoiceform, claude_draft_editor_stores, claude_invoiceformslice, claude_invoicebody [EXTRACTED 1.00]
- **Append-only stock ledger (کاردکس)** — claude_stock_movements_ledger, claude_makemovement, claude_adjuststock, claude_stockcard [EXTRACTED 1.00]
- **Rock Fact business domains depicted in logo (stone products, warehouse stock, invoicing, accounting)** — app_assets_modern_stone_logo_stone_slabs_motif, app_assets_modern_stone_logo_warehouse_motif, app_assets_modern_stone_logo_invoice_document_motif, app_assets_modern_stone_logo_calculator_motif [INFERRED 0.85]

## Communities (93 total, 17 thin omitted)

### Community 0 - "store/settings/types.ts"
Cohesion: 0.12
Nodes (31): IdentityInput, SettingsSectionDescriptor, useCompanyDataErrors(), AnimatedSection, createBackupSection(), initialBackupSettings, createCompanySection(), initialCompany (+23 more)

### Community 1 - "helpers/ledger.ts"
Cohesion: 0.11
Nodes (21): restate(), Restatement, RestateOptions, Reversal, sameTotals(), totals(), Permission, DatedLine (+13 more)

### Community 2 - "useAccounting.ts"
Cohesion: 0.19
Nodes (12): newId(), createCategoriesSlice(), isTaken(), SEED_NAMES, seedCategories, createNavigationSlice(), NO_FILTERS, Counters (+4 more)

### Community 3 - "dependencies"
Cohesion: 0.05
Nodes (42): dependencies, add@^2.0.6, clsx@^2.1.1, @fontsource-variable/vazirmatn@^5.2.8, lucide-react@^0.562.0, next-themes@^0.4.6, radix-ui@^1.4.3, @radix-ui/react-accordion@^1.2.0 (+34 more)

### Community 4 - "invoices/helpers.ts"
Cohesion: 0.16
Nodes (28): InvoiceEditor(), Saved, useInvoiceSaver(), InvoicesSection(), newCustomerProblems(), BLOCK_INPUTS, BuyerResolution, canEditInvoice() (+20 more)

### Community 5 - "stockLink.ts"
Cohesion: 0.21
Nodes (19): BlockLines(), ExpenseLines(), GoodsLines(), amount(), goodsOptions(), LineChange, SIZE_FIELDS, stockOptions() (+11 more)

### Community 6 - "lucide-react"
Cohesion: 0.23
Nodes (20): CustomerForm(), DigitsField, SelectField, TextField, ToggleField, BankSection, sectionGrid, SectionProps (+12 more)

### Community 7 - "cn"
Cohesion: 0.08
Nodes (44): FieldGroup(), FieldLegend(), FieldSeparator(), FieldSet(), PopoverDescription(), PopoverHeader(), PopoverTitle(), SelectLabel (+36 more)

### Community 8 - "CardHeader"
Cohesion: 0.22
Nodes (17): ExplanationCard(), CompanySection(), ContactInfo, InvoiceSection(), DangerSection(), BulletTextarea(), BulletTextareaProps, displayCaret() (+9 more)

### Community 9 - "BlockCards.tsx"
Cohesion: 0.05
Nodes (108): BlockCards(), ExpenseCards(), TEXT_INPUT, GoodsCards(), StoneCards(), blockLineSummary(), digits(), expenseLineSummary() (+100 more)

### Community 10 - "segmented-control.tsx"
Cohesion: 0.25
Nodes (12): IconTitle(), SEGMENT_ON, SEGMENT_TRACK, SEGMENT_TRANSITION, SegmentedControlProps, SegmentedOption, SidebarMenuButton(), sidebarMenuButtonVariants (+4 more)

### Community 11 - "sections/purchases.ts"
Cohesion: 0.19
Nodes (25): can(), allocatedTo(), invoiceTitle(), isLinkedTo(), MONEY_PLURAL, sameDocRef(), settleableDocs(), settledDocProblems() (+17 more)

### Community 12 - "index.ts"
Cohesion: 0.11
Nodes (23): DIRECTION_OPTIONS, METHOD_LABELS, AMOUNT_CLASS, METHOD_OPTIONS, FORM_TEXT, MoneyFormText, MoneyForm, MONEY_LABELS (+15 more)

### Community 13 - "NumberingSection.tsx"
Cohesion: 0.25
Nodes (12): NONE, ToggleRow(), BackupSection(), CURRENT_JALALI_YEAR, Months, Years, NumberingSection(), SelectContent (+4 more)

### Community 14 - "Modern Stone Logo (Rock Fact brand mark)"
Cohesion: 0.32
Nodes (8): Modern Stone Logo (Rock Fact brand mark), Calculator icon (accounting), Dark hexagonal shield frame, Embedded base64 PNG raster (1174x1254 RGBA), Gold/bronze swoosh accent, Invoice document icon, Marble and stone slab motif, Warehouse with shelved stone blocks motif

### Community 15 - "utils.ts"
Cohesion: 0.24
Nodes (26): BlockRow(), NumberField, ExpenseRow(), GoodsRow(), StockOption, NumberField, StoneRow(), DataTableRow() (+18 more)

### Community 16 - "StockCard.tsx"
Cohesion: 0.18
Nodes (16): FloatingHeader(), requestLowerTableItems, Body(), Header(), Row(), LowerTable(), TableHead(), TableHeader() (+8 more)

### Community 17 - "sections/treasury.ts"
Cohesion: 0.22
Nodes (21): balanceOf(), balances(), chequesInHand(), moneyInOut(), moneyTotals(), NOT_IN_OR_OUT, personTotals(), accountKey() (+13 more)

### Community 18 - "useWarehouse.ts"
Cohesion: 0.10
Nodes (31): canBeDisabled(), createBlocksSlice(), emptyBlock, createEditorSlice(), selectOpenItemId(), createMiscSlice(), emptyMisc, DOCUMENT_REASON (+23 more)

### Community 19 - "store/types.ts"
Cohesion: 0.10
Nodes (33): ReceiptPageProps, SalesReceiptPageProps, buyerFromCustomer(), computeBlockTotals(), computePaymentTotals(), computeTotals(), createInvoiceFormSlice(), emptyService() (+25 more)

### Community 20 - "default-exports.ts"
Cohesion: 0.09
Nodes (31): ReceiptProps, requestUpperTableItems, ServiceTypeInput(), ServiceTypeInputProps, SERVICE_OPTIONS, SERVICE_ROW_FIELDS, serviceOptions(), ServiceRowField (+23 more)

### Community 21 - "settings/common.tsx"
Cohesion: 0.11
Nodes (21): ACCENT, ACCENTS, ALERT, DANGER, IconComponent, SectionCard(), SectionCardProps, Segmented() (+13 more)

### Community 22 - "Alert"
Cohesion: 0.21
Nodes (13): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogMedia() (+5 more)

### Community 23 - "shadcn components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 24 - "useInvoicesStore.ts"
Cohesion: 0.15
Nodes (28): methodText(), newestFirst(), purposeText(), useMoneyRows(), partyOf(), DOC_TYPE_LABELS, DocumentLookup, documentTitle() (+20 more)

### Community 25 - "TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, baseUrl, esModuleInterop, jsx, lib, module, moduleResolution, noEmit (+9 more)

### Community 26 - "useIsMobile"
Cohesion: 0.57
Nodes (4): MoneySummary(), PurchaseTotalBar(), TotalBar(), useIsMobile()

### Community 27 - "receipts/index.tsx"
Cohesion: 0.15
Nodes (15): dashboardItems, DashboardCard(), DashboardCardProps, PersianCalendar(), getHolidays(), hijriFormatter, HOLIDAY_OVERRIDES, isFriday() (+7 more)

### Community 28 - "Toast Hook"
Cohesion: 0.16
Nodes (16): ToastActionElement, ToastProps, Action, ActionType, actionTypes, addToRemoveQueue(), dispatch(), genId() (+8 more)

### Community 29 - "useWarehouseStore"
Cohesion: 0.28
Nodes (15): BlockWarehouseSection(), IconComponent, ICONS_BY_NAME, WAREHOUSE_SECTIONS, WarehouseSectionDescriptor, ItemsCard(), MiscWarehouseSection(), RawWarehouseSection() (+7 more)

### Community 30 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, @babel/core@^7.22.0, babel-plugin-react-compiler@^1.0.0, @babel/preset-typescript@^7.22.0, @locator/babel-jsx@^0.5.1, prettier@^3.7.4, @react-router/dev@^7.10.1, tailwindcss@^4.1.13 (+25 more)

### Community 31 - "Design-sync Previews"
Cohesion: 0.12
Nodes (4): columns, customers, invoiceItems, roleColors

### Community 32 - "Tooling & Theme Docs"
Cohesion: 0.19
Nodes (10): Direct slate/teal/emerald palette usage, Theme token classes, cfg.cssEntry (compiled root-*.css), Tailwind v4 CSS-only config (app/app.css), Warm slate/gray remap and brand-* scale, yarn package manager, yarn typecheck (only static check), Docker deployment (+2 more)

### Community 33 - "card.tsx"
Cohesion: 0.43
Nodes (5): InvoiceTableCard(), AddRowFooter(), CardFooter, File layout (aim ≤ ~150 lines per file, one component per file), Page and design

### Community 34 - "react"
Cohesion: 0.08
Nodes (41): InvoiceSummary, PaymentSummary(), rial(), AdditionalNote(), InfoBox(), InfoRow(), Props, Note() (+33 more)

### Community 35 - "Invoice Architecture Concepts"
Cohesion: 0.17
Nodes (12): Prop-less page-level components, Draft and editor invoice store instances, InvoiceBody (components/invoice/index.tsx), invoiceFormSlice (withTotals), InvoiceKind (stone | block), InvoiceStoreContext / InvoiceStoreKey, Config-based routing (app/routes.ts), selectInvoiceStones / selectInvoiceBlocks (+4 more)

### Community 36 - "Design-sync Bundle Rules"
Cohesion: 0.18
Nodes (10): Sidebar parts require SidebarProvider, componentSrcMap pins, dtsPropsFor overrides for shadcn wrappers, Folder-qualified exports for colliding names, gen-types.mjs prop-contract generator, package.json publishConfig.types, lib/source-kit.mjs component derivation, tsconfigPathsPlugin (lib/bundle.mjs) (+2 more)

### Community 38 - "warehouse/helpers.ts"
Cohesion: 0.15
Nodes (24): ItemForm(), TransferDialogProps, AREA_INPUTS, calcStoneArea(), deriveStone(), formatQuantity(), isNegativeVolume(), makeMovement() (+16 more)

### Community 39 - "Button"
Cohesion: 0.14
Nodes (23): invoiceColumns(), INVOICE_KIND_LABELS, InvoiceTypeBadge(), DetailCard(), InvoiceDetails(), InvoiceViewHeader(), previewTitle(), ReceiptOutputDialog() (+15 more)

### Community 40 - "helpers/purchaseDraft.ts"
Cohesion: 0.10
Nodes (41): measure(), purchaseTotalStats(), baseOf(), blankBlock(), blankExpense(), blankGoods(), blankStone(), DraftBase (+33 more)

### Community 41 - "gen-types Script"
Cohesion: 0.20
Nodes (6): files, lines, out, root, specifier(), srcDir

### Community 42 - "accounting/index.tsx"
Cohesion: 0.36
Nodes (7): ChequesSection(), ACCOUNTING_SECTIONS, AccountingSection, OverviewSection(), SectionPlaceholder(), SECTION_COMPONENTS, AccountingTabId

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

### Community 47 - "details/columns.tsx"
Cohesion: 0.10
Nodes (32): COLUMNS, NUMBER_COLUMN, BLOCK_LINE_COLUMNS, BLOCK_TABLE, EXPENSE_COLUMNS, EXPENSE_TABLE, GOODS_COLUMNS, GOODS_TABLE (+24 more)

### Community 48 - "Design-sync Conventions"
Cohesion: 0.29
Nodes (7): Button variant and size props, Customer card example (Card + Table), dir=rtl on each Persian container, Destructive button dark-text render warn, Preview story format, Undefined --destructive-foreground, Per-container dir=rtl

### Community 49 - "convertToPersianDigits"
Cohesion: 0.05
Nodes (99): AllocationList(), InstrumentCard(), InstrumentList(), PersonBalance(), MoneyDialog(), detailOf(), purchaseColumns(), documentName() (+91 more)

### Community 50 - "Invoice Saving Concepts"
Cohesion: 0.29
Nodes (7): Shared Alert dialog (warehouse/Alert.tsx), Generic DataTable with DataTableColumn, Sales invoice locking (isLocked), InvoicesSection (list / detail / editor), saveInvoice (validate, number, finalize), useInvoiceSaver, useInvoicesStore (saved invoices)

### Community 51 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, format:check, start, typecheck

### Community 52 - "jalali.ts"
Cohesion: 0.14
Nodes (22): DATE_OPTIONS, DateFilterPopover(), DateFilterPopoverProps, DateRangePanel(), DateRangePanelProps, TodayButton(), TodayButtonProps, filterTriggerActiveClass (+14 more)

### Community 53 - "Fonts & Printing"
Cohesion: 0.33
Nodes (5): Samim body font and font-vazirmatn for print, cfg.extraFonts (Samim, Vazirmatn), Samim body font, font-vazirmatn for print, receiptPager / salesReceiptPager, Receipt printing (receiptOutputDialog, window.print)

### Community 60 - "store/types.ts"
Cohesion: 0.12
Nodes (41): deliveryTableItems, InvoiceTableItem, RECEIPT_ROW_NUMBER, RECEIPT_ROW_NUMBER_CELL, ReceiptColumnLabel(), salesTableItems, BlockDeliveryTable(), blockDeliveryTableItems (+33 more)

### Community 61 - "Card"
Cohesion: 0.19
Nodes (22): MoneyList(), matches(), normalize(), PurchasesList(), AccountStatement(), CustomersList(), ROLE_FILTER_OPTIONS, DataTable() (+14 more)

### Community 62 - "AccountStatement.tsx"
Cohesion: 0.11
Nodes (22): amount, date, direction, method, MONEY_CARD_COLUMNS, MONEY_COLUMNS, number, person (+14 more)

### Community 63 - "useInvoiceForm.ts"
Cohesion: 0.17
Nodes (17): BlockTable(), InvoiceBody(), InvoiceActions(), InvoiceItemsCard(), servicesTableItems, InvoiceServices(), ServicesTable(), BLOCK_DRAFT (+9 more)

### Community 64 - "receipts/index.tsx"
Cohesion: 0.16
Nodes (16): AnimatedSections(), TRANSITION, PageTab, ACCENT, IconComponent, ICONS_BY_NAME, RECEIPT_SECTIONS, PlaceholderSection() (+8 more)

### Community 65 - "helpers/money.ts"
Cohesion: 0.16
Nodes (20): defaultAccount(), FormState, initialState(), newInstrument(), useMoneyForm(), todayJalali(), autoAllocate(), SettleableDoc (+12 more)

### Community 66 - "validate.ts"
Cohesion: 0.29
Nodes (17): CompanyDataErrors, formatDataErrors(), useCompanyFieldError(), digitsOnly(), isValidBankAccount(), isValidCardNumber(), isValidEconomicCode(), isValidEmail() (+9 more)

### Community 67 - "customers/helpers.ts"
Cohesion: 0.14
Nodes (22): ACCOUNT_ROLE_OPTIONS, PERSON_TYPE_OPTIONS, SALE_RATE_OPTIONS, supplierFromName(), SupplierResolution, BuyerFields, BuyerMatch, customerFromBuyer() (+14 more)

### Community 68 - "fields.tsx"
Cohesion: 0.24
Nodes (14): DigitsFieldProps, DigitsInputProps, FieldShell(), SelectFieldProps, TextFieldProps, LogoHandler, StampUploader(), StampUploaderProps (+6 more)

### Community 69 - "FilterSheet.tsx"
Cohesion: 0.33
Nodes (9): Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay(), SheetPortal(), SheetTitle() (+1 more)

### Community 70 - "package.json"
Cohesion: 0.06
Nodes (31): motion@^13.1.0, @radix-ui/react-alert-dialog@^1.1.1, @radix-ui/react-checkbox@^1.1.1, @radix-ui/react-collapsible@^1.1.0, @radix-ui/react-dropdown-menu@^2.1.1, @radix-ui/react-hover-card@^1.1.1, @radix-ui/react-label@^2.1.0, @radix-ui/react-navigation-menu@^1.2.0 (+23 more)

### Community 71 - "warehouse/columns.tsx"
Cohesion: 0.15
Nodes (17): FieldContent(), FieldTitle(), blockColumns, goodsCodeColumn, goodsUnitColumn, miscColumns, rawColumns, renderStock() (+9 more)

### Community 73 - "convertToEnDigits"
Cohesion: 0.34
Nodes (14): PersonPicker(), BuyerInput(), buyerInputClass, CustomerOption(), matchesCustomer(), useActiveCustomers(), INVOICE_TYPE_OPTIONS, InvoiceInfo (+6 more)

### Community 74 - "DataTable.tsx"
Cohesion: 0.19
Nodes (14): customerColumns, roleColors, DataTableProps, DataTableCard(), DataTableCardProps, roleOf(), DataTableRowProps, rowStateClass() (+6 more)

### Community 75 - "ItemDialog.tsx"
Cohesion: 0.14
Nodes (20): StockLine, TabsContent, blockFormFields, FormFieldConfig, goodsCodeField, goodsUnitField, miscFormFields, MOVEMENT_REASONS (+12 more)

### Community 76 - "mobile.tsx"
Cohesion: 0.34
Nodes (10): MobilePageTabs(), PageTabs(), PageTabsProps, ICONS_BY_NAME, SETTINGS_SECTIONS, SettingsTopBar(), SettingsMobileTablist(), TabsList (+2 more)

### Community 77 - "root.tsx"
Cohesion: 0.23
Nodes (4): Header(), Toaster(), App(), HOME

### Community 78 - "routes/constants.ts"
Cohesion: 0.27
Nodes (11): ACCOUNTING, CARGO, CUSTOMER_REGISTER, DOC_REQUEST, INFO, PRIVATE_INVOICE, PURCHASE_REG, RECEIPT_ISSUE (+3 more)

### Community 79 - "MoneySection.tsx"
Cohesion: 0.27
Nodes (9): MoneySection(), OpenForm, MoneyTiles(), NewDocButtons(), StatTile(), TONE_CLASS, monthOf(), moneyDocsIn() (+1 more)

### Community 80 - "ListHeader.tsx"
Cohesion: 0.42
Nodes (10): clearFilters(), isFilterActive(), resetFilter(), FilterSheet(), FilterSheetProps, ListHeader(), ListHeaderProps, ListFilter (+2 more)

### Community 81 - "toggle-group.tsx"
Cohesion: 0.31
Nodes (8): ToggleGroup(), ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants, class-variance-authority@^0.7.1, class-variance-authority, radix-ui

### Community 82 - "helpers/purchases.ts"
Cohesion: 0.39
Nodes (7): PurchaseColumnContext, lineProblems(), PurchaseContext, row(), PurchaseKind, ExpenseCategory, MoneyAccount

### Community 84 - "PageHeader"
Cohesion: 0.60
Nodes (3): PageHeader(), Accounting(), Customers()

## Ambiguous Edges - Review These
- `Direct slate/teal/emerald palette usage` → `Warm slate/gray remap and brand-* scale`  [AMBIGUOUS]
  .design-sync/conventions.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER`, `TEXT`, `CALCULATED` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 327 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `utils.ts` to `store/settings/types.ts`, `dependencies`, `invoices/helpers.ts`, `stockLink.ts`, `lucide-react`, `cn`, `CardHeader`, `BlockCards.tsx`, `segmented-control.tsx`, `index.ts`, `NumberingSection.tsx`, `StockCard.tsx`, `default-exports.ts`, `settings/common.tsx`, `Alert`, `useInvoicesStore.ts`, `useIsMobile`, `receipts/index.tsx`, `Toast Hook`, `useWarehouseStore`, `card.tsx`, `react`, `warehouse/helpers.ts`, `Button`, `accounting/index.tsx`, `root.tsx`, `TablePagination.tsx`, `details/columns.tsx`, `convertToPersianDigits`, `jalali.ts`, `store/types.ts`, `Card`, `AccountStatement.tsx`, `useInvoiceForm.ts`, `receipts/index.tsx`, `helpers/money.ts`, `fields.tsx`, `FilterSheet.tsx`, `package.json`, `warehouse/columns.tsx`, `convertToEnDigits`, `DataTable.tsx`, `ItemDialog.tsx`, `mobile.tsx`, `root.tsx`, `MoneySection.tsx`, `ListHeader.tsx`, `toggle-group.tsx`, `PageHeader`?**
  _High betweenness centrality (0.207) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `convertToPersianDigits()` (e.g. with `accounting-design.md` and `accounting-review-later.md`) actually correct?**
  _`convertToPersianDigits()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/settings/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11740890688259109 - nodes in this community are weakly interconnected._
- **Why does `convertToPersianDigits()` connect `convertToPersianDigits` to `store/settings/types.ts`, `invoices/helpers.ts`, `stockLink.ts`, `lucide-react`, `CardHeader`, `BlockCards.tsx`, `sections/purchases.ts`, `index.ts`, `NumberingSection.tsx`, `utils.ts`, `StockCard.tsx`, `default-exports.ts`, `useInvoicesStore.ts`, `receipts/index.tsx`, `useWarehouseStore`, `react`, `warehouse/helpers.ts`, `Button`, `helpers/purchaseDraft.ts`, `TablePagination.tsx`, `details/columns.tsx`, `jalali.ts`, `store/types.ts`, `Card`, `AccountStatement.tsx`, `useInvoiceForm.ts`, `helpers/money.ts`, `fields.tsx`, `warehouse/columns.tsx`, `invoice-table-restyle.md`, `convertToEnDigits`, `DataTable.tsx`, `ItemDialog.tsx`, `MoneySection.tsx`, `ListHeader.tsx`, `helpers/purchases.ts`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Are the 91 inferred relationships involving `The ledger (`app/store/accounting/sections/ledger.ts`)` (e.g. with `MoneyDirectionBadge()` and `MoneyList()`) actually correct?**
  _`The ledger (`app/store/accounting/sections/ledger.ts`)` has 91 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Direct slate/teal/emerald palette usage` and `Warm slate/gray remap and brand-* scale`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._