# Graph Report - TheRockAccounting  (2026-12-01)

## Corpus Check
- 391 files · ~115,399 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .css 1, .ico 1)

## Summary
- 1886 nodes · 8163 edges · 81 communities (74 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 255 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `04f57a56`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/settings/types.ts
- restate
- index.ts
- package.json
- invoices/helpers.ts
- Button
- useAccountingStore
- cn
- warehouse/constants.ts
- BlockCards.tsx
- segmented-control.tsx
- receipts/index.tsx
- InvoiceActions.tsx
- FilterSheet.tsx
- Modern Stone Logo (Rock Fact brand mark)
- TableCell
- StockCard.tsx
- sections/treasury.ts
- useWarehouse.ts
- store/types.ts
- store/types.ts
- settings/common.tsx
- Alert
- shadcn components.json
- AccountStatement.tsx
- TypeScript Config
- CustomersList.tsx
- PersianCalendar.tsx
- Toast Hook
- useWarehouseStore
- devDependencies
- Design-sync Previews
- Tooling & Theme Docs
- Card
- receipt.tsx
- Invoice Architecture Concepts
- Design-sync Bundle Rules
- graphify
- warehouse/helpers.ts
- InvoicesList.tsx
- sections/purchases.ts
- gen-types Script
- accounting/index.tsx
- root.tsx
- Stock Ledger Concepts
- Design-sync Pipeline
- InvoiceDetails.tsx
- convertToPersianDigits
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
- table.tsx
- ContactSection.tsx
- invoice-table-restyle.md
- useInvoiceForm.ts
- validate.ts
- SuggestInput
- store/types.ts
- customers/helpers.ts
- SuggestInput.tsx
- routes/constants.ts
- RowCard.tsx
- formatRialAmount
- delivery/index.tsx
- default-exports.ts
- helpers/purchaseDraft.ts
- warehouse/columns.tsx
- Textarea
- root.tsx
- ItemDetails.tsx
- DateRangePicker.client.tsx
- WarehouseId

## God Nodes (most connected - your core abstractions)
1. `cn()` - 263 edges
2. `react` - 240 edges
3. `convertToPersianDigits()` - 207 edges
4. `useAccountingStore` - 77 edges
5. `The ledger (`app/store/accounting/sections/ledger.ts`)` - 77 edges
6. `lucide-react` - 76 edges
7. `Button` - 65 edges
8. `Input` - 55 edges
9. `convertToEnDigits()` - 55 edges
10. `useWarehouseStore` - 52 edges

## Surprising Connections (you probably didn't know these)
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `DocView`  [INFERRED]
  .claude/plans/accounting-page.md → app/store/accounting/types/navigation.ts
- `Accounting page (حسابداری) — plan` --references--> `PurchasesList()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/purchases/PurchasesList.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `BlockCards()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/purchases/cards/BlockCards.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `ExpenseCards()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/purchases/cards/ExpenseCards.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `GoodsCards()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/purchases/cards/GoodsCards.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **design-sync bundle build inputs** — _design_sync_notes_synth_entry_mode, _design_sync_notes_default_exports_module, _design_sync_notes_gen_types_mjs, _design_sync_notes_cfg_cssentry, _design_sync_notes_cfg_extrafonts [EXTRACTED 1.00]
- **Invoice store selection via InvoiceStoreKey** — claude_invoicestorecontext, claude_useinvoiceform, claude_draft_editor_stores, claude_invoiceformslice, claude_invoicebody [EXTRACTED 1.00]
- **Append-only stock ledger (کاردکس)** — claude_stock_movements_ledger, claude_makemovement, claude_adjuststock, claude_stockcard [EXTRACTED 1.00]
- **Rock Fact business domains depicted in logo (stone products, warehouse stock, invoicing, accounting)** — app_assets_modern_stone_logo_stone_slabs_motif, app_assets_modern_stone_logo_warehouse_motif, app_assets_modern_stone_logo_invoice_document_motif, app_assets_modern_stone_logo_calculator_motif [INFERRED 0.85]

## Communities (81 total, 7 thin omitted)

### Community 0 - "store/settings/types.ts"
Cohesion: 0.12
Nodes (28): useCompanyDataErrors(), createBackupSection(), initialBackupSettings, createCompanySection(), initialCompany, createInvoiceSection(), DEFAULT_DELIVERY_NOTE, DEFAULT_INVOICE_NOTE (+20 more)

### Community 1 - "restate"
Cohesion: 0.28
Nodes (7): restate(), Restatement, RestateOptions, Reversal, sameTotals(), totals(), Phases (each one is a separate step the user reviews and approves)

### Community 2 - "index.ts"
Cohesion: 0.12
Nodes (23): createCategoriesSlice(), isTaken(), SEED_NAMES, seedCategories, createLedgerSlice(), createNavigationSlice(), NO_FILTERS, Counters (+15 more)

### Community 3 - "package.json"
Cohesion: 0.03
Nodes (89): dependencies, add@^2.0.6, clsx@^2.1.1, @fontsource-variable/vazirmatn@^5.2.8, @hassanmojab/react-modern-calendar-datepicker@^3.1.7, lucide-react@^0.562.0, motion@^13.1.0, next-themes@^0.4.6 (+81 more)

### Community 4 - "invoices/helpers.ts"
Cohesion: 0.21
Nodes (19): printableServices(), BLOCK_INPUTS, BuyerResolution, canEditInvoice(), finalizeInvoice(), invoiceProblems(), isBlank(), isFilledBlock() (+11 more)

### Community 5 - "Button"
Cohesion: 0.17
Nodes (30): FormDialog(), CustomerForm(), PersianDatePicker(), PersianDatePickerProps, SingleCalendar, previewTitle(), ReceiptOutputDialog(), switchTriggerClass (+22 more)

### Community 6 - "useAccountingStore"
Cohesion: 0.15
Nodes (24): FixedWarehouse(), GOODS_OPTIONS, WarehouseField(), FormField(), AccountDialog(), draftOf(), KIND_OPTIONS, suggestedName() (+16 more)

### Community 7 - "cn"
Cohesion: 0.10
Nodes (39): AlertDialogMedia(), FieldGroup(), FieldLegend(), FieldSet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader() (+31 more)

### Community 8 - "warehouse/constants.ts"
Cohesion: 0.12
Nodes (15): blockFormFields, FieldTypes, CALCULATED, NUMBER, PRICE, TEXT, goodsCodeField, goodsUnitField (+7 more)

### Community 9 - "BlockCards.tsx"
Cohesion: 0.07
Nodes (92): BlockCards(), ExpenseCards(), TEXT_INPUT, GoodsCards(), StoneCards(), blockLineSummary(), digits(), expenseLineSummary() (+84 more)

### Community 10 - "segmented-control.tsx"
Cohesion: 0.14
Nodes (21): IconTitle(), SEGMENT_ON, SEGMENT_TRACK, SEGMENT_TRANSITION, SegmentedControlProps, SegmentedOption, SidebarMenuButton(), sidebarMenuButtonVariants (+13 more)

### Community 11 - "receipts/index.tsx"
Cohesion: 0.18
Nodes (15): AnimatedSections(), ACCENT, IconComponent, ICONS_BY_NAME, RECEIPT_SECTIONS, PlaceholderSection(), PlaceholderSectionProps, ReceiptSectionDescriptor (+7 more)

### Community 12 - "InvoiceActions.tsx"
Cohesion: 0.21
Nodes (12): Saved, ReceiptKind, ReceiptPreview, ReceiptType, InvoiceFilters, InvoiceListView, InvoicesStore, SaveResult (+4 more)

### Community 13 - "FilterSheet.tsx"
Cohesion: 0.22
Nodes (16): AccountSelect(), clearFilters(), isFilterActive(), resetFilter(), FilterSheet(), FilterSheetProps, filterTriggerActiveClass, filterTriggerClass (+8 more)

### Community 14 - "Modern Stone Logo (Rock Fact brand mark)"
Cohesion: 0.32
Nodes (8): Modern Stone Logo (Rock Fact brand mark), Calculator icon (accounting), Dark hexagonal shield frame, Embedded base64 PNG raster (1174x1254 RGBA), Gold/bronze swoosh accent, Invoice document icon, Marble and stone slab motif, Warehouse with shelved stone blocks motif

### Community 15 - "TableCell"
Cohesion: 0.06
Nodes (80): BlockLines(), BlockRow(), NumberField, BLOCK_LINE_COLUMNS, BLOCK_TABLE, EXPENSE_COLUMNS, EXPENSE_TABLE, GOODS_COLUMNS (+72 more)

### Community 16 - "StockCard.tsx"
Cohesion: 0.21
Nodes (15): formatDateTime(), formatNumber(), isolateNegative(), stockUnit(), amountClass(), COLUMNS, describe(), isDocument() (+7 more)

### Community 17 - "sections/treasury.ts"
Cohesion: 0.12
Nodes (37): newId(), can(), balanceOf(), balances(), chequesInHand(), moneyInOut(), moneyTotals(), NOT_IN_OR_OUT (+29 more)

### Community 18 - "useWarehouse.ts"
Cohesion: 0.14
Nodes (22): canBeDisabled(), createBlocksSlice(), emptyBlock, createEditorSlice(), createMiscSlice(), emptyMisc, createNavigationSlice(), createRawSlice() (+14 more)

### Community 19 - "store/types.ts"
Cohesion: 0.11
Nodes (32): convertToEnDigits(), buyerFromCustomer(), computeBlockTotals(), computePaymentTotals(), computeTotals(), createInvoiceFormSlice(), emptyService(), initialFormState (+24 more)

### Community 20 - "store/types.ts"
Cohesion: 0.15
Nodes (17): ReceiptProps, ReceiptTableProps, DeliveryTableBodyProps, CustomerInfoBox(), CustomerInfoBoxProps, LowerTable(), RequestReceiptHeader(), RequestReceiptPage() (+9 more)

### Community 21 - "settings/common.tsx"
Cohesion: 0.11
Nodes (29): MobilePageTabs(), PageTabs(), PageTabsProps, ACCENT, ACCENTS, ALERT, DANGER, IconComponent (+21 more)

### Community 22 - "Alert"
Cohesion: 0.28
Nodes (13): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay() (+5 more)

### Community 23 - "shadcn components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 24 - "AccountStatement.tsx"
Cohesion: 0.10
Nodes (29): partyOf(), matches(), normalize(), PurchasesList(), DOC_TYPE_LABELS, DocumentLookup, documentTitle(), AccountCard() (+21 more)

### Community 25 - "TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, baseUrl, esModuleInterop, jsx, lib, module, moduleResolution, noEmit (+9 more)

### Community 26 - "CustomersList.tsx"
Cohesion: 0.23
Nodes (10): customerColumns, ACCOUNT_ROLE_OPTIONS, PERSON_TYPE_OPTIONS, roleColors, SALE_RATE_OPTIONS, ROLE_FILTER_OPTIONS, AccountRole, CustomerState (+2 more)

### Community 27 - "PersianCalendar.tsx"
Cohesion: 0.15
Nodes (15): dashboardItems, DashboardCard(), DashboardCardProps, PersianCalendar(), getHolidays(), hijriFormatter, HOLIDAY_OVERRIDES, isFriday() (+7 more)

### Community 28 - "Toast Hook"
Cohesion: 0.11
Nodes (23): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastProps, ToastTitle, toastVariants (+15 more)

### Community 29 - "useWarehouseStore"
Cohesion: 0.19
Nodes (23): BlockWarehouseSection(), IconComponent, ICONS_BY_NAME, WAREHOUSE_SECTIONS, WarehouseSectionDescriptor, NewItemProps, ItemsCard(), ListItem (+15 more)

### Community 30 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, @babel/core@^7.22.0, babel-plugin-react-compiler@^1.0.0, @babel/preset-typescript@^7.22.0, @locator/babel-jsx@^0.5.1, prettier@^3.7.4, @react-router/dev@^7.10.1, tailwindcss@^4.1.13 (+25 more)

### Community 31 - "Design-sync Previews"
Cohesion: 0.12
Nodes (4): columns, customers, invoiceItems, roleColors

### Community 32 - "Tooling & Theme Docs"
Cohesion: 0.19
Nodes (10): Direct slate/teal/emerald palette usage, Theme token classes, cfg.cssEntry (compiled root-*.css), Tailwind v4 CSS-only config (app/app.css), Warm slate/gray remap and brand-* scale, yarn package manager, yarn typecheck (only static check), Docker deployment (+2 more)

### Community 33 - "Card"
Cohesion: 0.20
Nodes (31): InvoiceTableCard(), AddRowFooter(), ExplanationCard(), INVOICE_TYPE_OPTIONS, InvoiceInfo, InvoiceSummary, InvoiceServices(), ToggleRow() (+23 more)

### Community 34 - "receipt.tsx"
Cohesion: 0.14
Nodes (20): AdditionalNote(), InfoBox(), InfoRow(), Props, Note(), ReceiptPage(), Divider(), MetaRow() (+12 more)

### Community 35 - "Invoice Architecture Concepts"
Cohesion: 0.17
Nodes (12): Prop-less page-level components, Draft and editor invoice store instances, InvoiceBody (components/invoice/index.tsx), invoiceFormSlice (withTotals), InvoiceKind (stone | block), InvoiceStoreContext / InvoiceStoreKey, Config-based routing (app/routes.ts), selectInvoiceStones / selectInvoiceBlocks (+4 more)

### Community 36 - "Design-sync Bundle Rules"
Cohesion: 0.18
Nodes (10): Sidebar parts require SidebarProvider, componentSrcMap pins, dtsPropsFor overrides for shadcn wrappers, Folder-qualified exports for colliding names, gen-types.mjs prop-contract generator, package.json publishConfig.types, lib/source-kit.mjs component derivation, tsconfigPathsPlugin (lib/bundle.mjs) (+2 more)

### Community 38 - "warehouse/helpers.ts"
Cohesion: 0.13
Nodes (24): AREA_INPUTS, calcStoneArea(), deriveStone(), isNegativeVolume(), makeMovement(), parseQuantity(), QUANTITY_DECIMALS, stockOf() (+16 more)

### Community 39 - "InvoicesList.tsx"
Cohesion: 0.23
Nodes (13): invoiceColumns(), INVOICE_KIND_LABELS, InvoiceTypeBadge(), InvoicesList(), KIND_OPTIONS, matches(), normalize(), TYPE_OPTIONS (+5 more)

### Community 40 - "sections/purchases.ts"
Cohesion: 0.13
Nodes (37): detailOf(), PurchaseColumnContext, purchaseColumns(), saveNote(), Saved, usePurchaseSaver(), warehouseTitle(), settledDraft() (+29 more)

### Community 41 - "gen-types Script"
Cohesion: 0.20
Nodes (6): files, lines, out, root, specifier(), srcDir

### Community 42 - "accounting/index.tsx"
Cohesion: 0.16
Nodes (19): ChequesSection(), ACCOUNTING_SECTIONS, AccountingSection, MoneySection(), OverviewSection(), SectionPlaceholder(), CustomersList(), SettingsTopBar() (+11 more)

### Community 43 - "root.tsx"
Cohesion: 0.15
Nodes (10): streamTimeout, RFC-9110, isbot@^5.1.32, react-dom@^19.2.3, react-router@^7.10.1, @react-router/node@^7.10.1, isbot, react-dom (+2 more)

### Community 44 - "Stock Ledger Concepts"
Cohesion: 0.25
Nodes (8): Rock Fact design system, adjustStock (adjustment with reason), makeMovement helper, Rock Fact (rock-fact) app, Sliced Zustand stores, Append-only stock movements (کاردکس), StockCard (کاردکس tab), Warehouse editor slice

### Community 45 - "Design-sync Pipeline"
Cohesion: 0.31
Nodes (5): .design-sync/default-exports.ts re-export module, /design-login upload authorization, design-sync pipeline, [EXPORT_COLLISION] synth-entry artifact, window.RockFact bundle global

### Community 46 - "InvoiceDetails.tsx"
Cohesion: 0.27
Nodes (10): EMPTY, blockItemColumns, serviceColumns, stoneItemColumns, DetailCard(), InvoiceDetails(), PaymentSummary(), rial() (+2 more)

### Community 47 - "convertToPersianDigits"
Cohesion: 0.22
Nodes (11): STONE_COLUMNS, amount(), code(), hasValue(), text(), CURRENT_JALALI_YEAR, Months, Years (+3 more)

### Community 48 - "Design-sync Conventions"
Cohesion: 0.29
Nodes (7): Button variant and size props, Customer card example (Card + Table), dir=rtl on each Persian container, Destructive button dark-text render warn, Preview story format, Undefined --destructive-foreground, Per-container dir=rtl

### Community 49 - "useAccountingStore"
Cohesion: 0.16
Nodes (28): documentName(), PURCHASE_KIND_LABELS, PURCHASE_KIND_OPTIONS, PURCHASE_KIND_SWITCH, PURCHASE_LINES_TITLE, PurchaseKindBadge(), purchaseSeries(), CostsCard() (+20 more)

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

### Community 60 - "table.tsx"
Cohesion: 0.23
Nodes (17): FloatingHeader(), deliveryTableItems, InvoiceTableItem, RECEIPT_ROW_NUMBER, ReceiptColumnLabel(), requestLowerTableItems, requestUpperTableItems, salesTableItems (+9 more)

### Community 61 - "ContactSection.tsx"
Cohesion: 0.16
Nodes (23): DigitsField, DigitsFieldProps, DigitsInputProps, FieldShell(), SelectField, SelectFieldProps, TextField, TextFieldProps (+15 more)

### Community 62 - "invoice-table-restyle.md"
Cohesion: 0.09
Nodes (31): LIST_NUMBER_COLUMN, DataTable(), DataTableProps, DataTableCard(), DataTableCardProps, roleOf(), DataTableFooter(), DataTableRow() (+23 more)

### Community 63 - "useInvoiceForm.ts"
Cohesion: 0.18
Nodes (19): BlockTable(), InvoiceBody(), InvoiceActions(), InvoiceItemsCard(), InvoiceEditor(), useInvoiceSaver(), BLOCK_DRAFT, BlockInvoiceSection() (+11 more)

### Community 64 - "validate.ts"
Cohesion: 0.32
Nodes (16): CompanyDataErrors, formatDataErrors(), useCompanyFieldError(), digitsOnly(), isValidBankAccount(), isValidCardNumber(), isValidEconomicCode(), isValidEmail() (+8 more)

### Community 65 - "SuggestInput"
Cohesion: 0.44
Nodes (11): PersonPicker(), BuyerInput(), buyerInputClass, CustomerOption(), matchesCustomer(), useActiveCustomers(), idsOf(), NationalIdInput() (+3 more)

### Community 66 - "store/types.ts"
Cohesion: 0.19
Nodes (16): BlockDeliveryTableProps, ReceiptPageProps, Body(), Row(), BlockSalesTableProps, SalesReceiptPageProps, SalesServicesTableProps, SalesReceiptPageData (+8 more)

### Community 67 - "customers/helpers.ts"
Cohesion: 0.16
Nodes (22): Permission, resolveSupplier(), supplierFromName(), SupplierResolution, BuyerFields, BuyerMatch, customerFromBuyer(), customerTimestamp() (+14 more)

### Community 68 - "SuggestInput.tsx"
Cohesion: 0.18
Nodes (12): SuggestInputProps, PopoverDescription(), PopoverHeader(), PopoverTitle(), PopoverTrigger(), menuItemClass, menuSurfaceClass, SelectContent (+4 more)

### Community 69 - "routes/constants.ts"
Cohesion: 0.27
Nodes (11): ACCOUNTING, CARGO, CUSTOMER_REGISTER, DOC_REQUEST, INFO, PRIVATE_INVOICE, PURCHASE_REG, RECEIPT_ISSUE (+3 more)

### Community 70 - "RowCard.tsx"
Cohesion: 0.19
Nodes (11): BODY_VARIANTS, EditingLabel(), RowCard(), SummaryLine(), TRANSITION, PageTab, FieldSeparator(), Separator() (+3 more)

### Community 71 - "formatRialAmount"
Cohesion: 0.27
Nodes (15): RECEIPT_ROW_NUMBER_CELL, BlockSalesTable(), blockSalesTableItems, SalesTableFooter(), salesPages(), SalesServicesTable(), salesServicesTableItems, SalesTable() (+7 more)

### Community 72 - "delivery/index.tsx"
Cohesion: 0.28
Nodes (10): BlockDeliveryTable(), deliveryPages(), DeliveryReceipt(), ReceiptTable(), DeliveryTableBody(), DeliveryTableFooter(), DeliveryTableFooterProps, receiptPager() (+2 more)

### Community 73 - "default-exports.ts"
Cohesion: 0.15
Nodes (18): AdditionalNote(), InfoRow(), Props, SalesInfoBox(), Props, rial(), SalesNote(), TotalRow() (+10 more)

### Community 74 - "helpers/purchaseDraft.ts"
Cohesion: 0.16
Nodes (26): baseOf(), blankBlock(), blankExpense(), blankGoods(), blankStone(), DraftBase, draftFromSaved(), draftOfKind() (+18 more)

### Community 75 - "warehouse/columns.tsx"
Cohesion: 0.20
Nodes (8): blockColumns, goodsCodeColumn, goodsUnitColumn, miscColumns, rawColumns, renderStock(), stoneColumns, categoryColors

### Community 76 - "Textarea"
Cohesion: 0.42
Nodes (7): BulletTextarea(), BulletTextareaProps, displayCaret(), fromDisplay(), toDisplay(), Textarea, TextareaProps

### Community 77 - "root.tsx"
Cohesion: 0.25
Nodes (3): Header(), Toaster(), App()

### Community 78 - "ItemDetails.tsx"
Cohesion: 0.48
Nodes (6): FieldContent(), FieldTitle(), DetailItem, DetailRow(), formatValue(), ItemDetails()

### Community 79 - "DateRangePicker.client.tsx"
Cohesion: 0.47
Nodes (5): DateRangePicker(), DateRangePickerProps, fromDay(), RangeCalendar, toDay()

### Community 80 - "WarehouseId"
Cohesion: 0.50
Nodes (5): FormFieldConfig, ItemDialogProps, ItemFormProps, WarehouseGateProps, WarehouseId

## Ambiguous Edges - Review These
- `Direct slate/teal/emerald palette usage` → `Warm slate/gray remap and brand-* scale`  [AMBIGUOUS]
  .design-sync/conventions.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER`, `TEXT`, `CALCULATED` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 310 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `useWarehouseStore` to `store/settings/types.ts`, `package.json`, `Button`, `useAccountingStore`, `cn`, `BlockCards.tsx`, `segmented-control.tsx`, `receipts/index.tsx`, `InvoiceActions.tsx`, `FilterSheet.tsx`, `TableCell`, `StockCard.tsx`, `store/types.ts`, `settings/common.tsx`, `Alert`, `AccountStatement.tsx`, `CustomersList.tsx`, `PersianCalendar.tsx`, `Toast Hook`, `Card`, `receipt.tsx`, `InvoicesList.tsx`, `sections/purchases.ts`, `accounting/index.tsx`, `root.tsx`, `InvoiceDetails.tsx`, `convertToPersianDigits`, `useAccountingStore`, `jalali.ts`, `table.tsx`, `ContactSection.tsx`, `invoice-table-restyle.md`, `useInvoiceForm.ts`, `SuggestInput`, `store/types.ts`, `SuggestInput.tsx`, `RowCard.tsx`, `formatRialAmount`, `delivery/index.tsx`, `default-exports.ts`, `Textarea`, `root.tsx`, `ItemDetails.tsx`, `DateRangePicker.client.tsx`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `convertToPersianDigits()` (e.g. with `accounting-design.md` and `accounting-review-later.md`) actually correct?**
  _`convertToPersianDigits()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/settings/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12012012012012012 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `store/settings/types.ts`, `Button`, `useAccountingStore`, `BlockCards.tsx`, `segmented-control.tsx`, `receipts/index.tsx`, `FilterSheet.tsx`, `TableCell`, `StockCard.tsx`, `settings/common.tsx`, `Alert`, `AccountStatement.tsx`, `CustomersList.tsx`, `PersianCalendar.tsx`, `Toast Hook`, `Card`, `receipt.tsx`, `InvoicesList.tsx`, `accounting/index.tsx`, `InvoiceDetails.tsx`, `useAccountingStore`, `jalali.ts`, `table.tsx`, `ContactSection.tsx`, `invoice-table-restyle.md`, `SuggestInput`, `SuggestInput.tsx`, `RowCard.tsx`, `formatRialAmount`, `default-exports.ts`, `Textarea`, `ItemDetails.tsx`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Are the 76 inferred relationships involving `The ledger (`app/store/accounting/sections/ledger.ts`)` (e.g. with `BlockCards()` and `ExpenseCards()`) actually correct?**
  _`The ledger (`app/store/accounting/sections/ledger.ts`)` has 76 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Direct slate/teal/emerald palette usage` and `Warm slate/gray remap and brand-* scale`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._