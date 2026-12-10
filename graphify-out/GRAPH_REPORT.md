# Graph Report - TheRockAccounting  (2026-12-10)

## Corpus Check
- 472 files · ~170,668 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .css 1, .ico 1)

## Summary
- 2325 nodes · 11088 edges · 92 communities (82 shown, 10 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 454 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0da23479`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- InvoiceDetails.tsx
- react
- AccountStatement.tsx
- ListHeader.tsx
- The ledger (`app/store/accounting/sections/ledger.ts`)
- react
- allocations.ts
- cn
- package.json
- row-cards/summary.ts
- segmented-control.tsx
- useIsMobile
- helpers/money.ts
- useSettingStore.ts
- ContactSection.tsx
- utils.ts
- The ledger (`app/store/accounting/sections/ledger.ts`)
- store/types.ts
- useWarehouse.ts
- DateFilter.tsx
- helpers/treasury.ts
- settings/common.tsx
- Alert
- shadcn components.json
- useSettingsStore
- TypeScript Config
- helpers/opening.ts
- receipts/index.tsx
- Toast Hook
- useWarehouseStore
- devDependencies
- Design-sync Previews
- Tooling & Theme Docs
- InvoiceEditor.tsx
- sections/money.ts
- Invoice Architecture Concepts
- Design-sync Bundle Rules
- graphify
- warehouse/helpers.ts
- Button
- invoices/helpers.ts
- gen-types Script
- InvoicesList.tsx
- entry.server.tsx
- Stock Ledger Concepts
- Design-sync Pipeline
- DataTable.tsx
- NumberingSection.tsx
- Design-sync Conventions
- invoice-table-restyle.md
- Invoice Saving Concepts
- Package Scripts
- root.tsx
- Fonts & Printing
- graphify Rules
- Persian Digits & Rial
- Client-only Code & Jalali Dates
- alphaAgent Template
- React Compiler Plugin
- store/types.ts
- convertToPersianDigits
- useIsMobile
- routes/constants.ts
- PageHeader
- warehouse/constants.ts
- accounting-files.md
- convertToEnDigits
- BulletTextarea.tsx
- RowCard.tsx
- chart.tsx
- utils.ts
- @radix-ui/react-avatar@^1.1.0
- Modern Stone Logo (Rock Fact brand mark)
- @radix-ui/react-toggle@^1.1.0
- warehouse/columns.tsx
- default-exports.ts
- helpers/purchaseDraft.ts
- ChequeDialog
- useAccountingStore
- documents.ts
- InvoiceDataType
- restate
- StockCard.tsx
- WarehouseId
- Rock Fact on PCs without a graphics card: scroll lag, its cause and the fix
- useMoneyForm.ts
- BlockCards.tsx
- index.ts
- UpperTable/Table.tsx
- receipts/index.tsx

## God Nodes (most connected - your core abstractions)
1. `cn()` - 306 edges
2. `convertToPersianDigits()` - 300 edges
3. `react` - 290 edges
4. `The ledger (`app/store/accounting/sections/ledger.ts`)` - 197 edges
5. `useAccountingStore` - 144 edges
6. `lucide-react` - 100 edges
7. `Button` - 91 edges
8. `formatRials()` - 71 edges
9. `Input` - 65 edges
10. `convertToEnDigits()` - 65 edges

## Surprising Connections (you probably didn't know these)
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `SectionId`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/settings/types.ts
- `1. Short answer` --references--> `PageHeader()`  [INFERRED]
  docs/low-end-gpu-performance.md → app/components/ui/PageHeader.tsx
- `Links to the rest of the app` --references--> `Permission`  [INFERRED]
  .claude/plans/accounting-page.md → app/lib/permissions.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `DocView`  [INFERRED]
  .claude/plans/accounting-page.md → app/store/accounting/types/navigation.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `ChequeActions()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/cheques/ChequeActions.tsx

## Import Cycles
- 3-file cycle: `app/store/accounting/sections/cheques.ts -> app/store/invoices/useInvoicesStore.ts -> app/store/accounting/useAccounting.ts -> app/store/accounting/sections/cheques.ts`
- 3-file cycle: `app/store/accounting/sections/money.ts -> app/store/invoices/useInvoicesStore.ts -> app/store/accounting/useAccounting.ts -> app/store/accounting/sections/money.ts`

## Hyperedges (group relationships)
- **design-sync bundle build inputs** — _design_sync_notes_synth_entry_mode, _design_sync_notes_default_exports_module, _design_sync_notes_gen_types_mjs, _design_sync_notes_cfg_cssentry, _design_sync_notes_cfg_extrafonts [EXTRACTED 1.00]
- **Invoice store selection via InvoiceStoreKey** — claude_invoicestorecontext, claude_useinvoiceform, claude_draft_editor_stores, claude_invoiceformslice, claude_invoicebody [EXTRACTED 1.00]
- **Append-only stock ledger (کاردکس)** — claude_stock_movements_ledger, claude_makemovement, claude_adjuststock, claude_stockcard [EXTRACTED 1.00]
- **Rock Fact business domains depicted in logo (stone products, warehouse stock, invoicing, accounting)** — app_assets_modern_stone_logo_stone_slabs_motif, app_assets_modern_stone_logo_warehouse_motif, app_assets_modern_stone_logo_invoice_document_motif, app_assets_modern_stone_logo_calculator_motif [INFERRED 0.85]

## Communities (92 total, 10 thin omitted)

### Community 0 - "InvoiceDetails.tsx"
Cohesion: 0.18
Nodes (25): SectionPlaceholder(), TONE_CLASS, InvoiceTableCard(), RowCountBadge(), CREAM_BODY, AddRowFooter(), ExplanationCard(), InvoiceItemsCard() (+17 more)

### Community 1 - "react"
Cohesion: 0.20
Nodes (15): AdditionalNote(), InfoBox(), InfoRow(), Props, Note(), ReceiptPage(), Divider(), MetaRow() (+7 more)

### Community 2 - "AccountStatement.tsx"
Cohesion: 0.24
Nodes (12): documentTitle(), sourceTitle(), useOpenRef(), AccountCard(), AccountsPanel(), AccountStatement(), OpenDialog, TreasurySection() (+4 more)

### Community 3 - "ListHeader.tsx"
Cohesion: 0.17
Nodes (21): ChequePicker(), ExpenseCards(), TEXT_INPUT, CategorySelect(), FixedWarehouse(), GOODS_OPTIONS, WarehouseField(), NONE (+13 more)

### Community 4 - "The ledger (`app/store/accounting/sections/ledger.ts`)"
Cohesion: 0.09
Nodes (40): ChequeFacts(), ChequesList(), EMPTY_TITLES, ChequesSection(), amount, bank, chequeColumns(), dueDate (+32 more)

### Community 5 - "react"
Cohesion: 0.10
Nodes (33): BLOCK_LINE_COLUMNS, BLOCK_TABLE, CONSUMPTION_COLUMNS, CONSUMPTION_TABLE, EXPENSE_COLUMNS, EXPENSE_TABLE, GOODS_COLUMNS, GOODS_TABLE (+25 more)

### Community 6 - "allocations.ts"
Cohesion: 0.23
Nodes (21): ChequeActions(), moveClass(), moveLabel(), can(), Permission, sameDocRef(), chequeMoveProblems(), chequeMoves() (+13 more)

### Community 7 - "cn"
Cohesion: 0.07
Nodes (46): FieldGroup(), FieldLegend(), FieldSeparator(), FieldSet(), Popover(), PopoverDescription(), PopoverHeader(), PopoverTitle() (+38 more)

### Community 8 - "package.json"
Cohesion: 0.03
Nodes (89): dependencies, add@^2.0.6, clsx@^2.1.1, @fontsource-variable/vazirmatn@^5.2.8, @hassanmojab/react-modern-calendar-datepicker@^3.1.7, lucide-react@^0.562.0, motion@^13.1.0, next-themes@^0.4.6 (+81 more)

### Community 9 - "row-cards/summary.ts"
Cohesion: 0.14
Nodes (37): blockLineSummary(), digits(), expenseLineSummary(), goodsLineSummary(), join(), size(), stoneLineSummary(), BLOCK_ROW_FIELDS (+29 more)

### Community 10 - "segmented-control.tsx"
Cohesion: 0.13
Nodes (21): IconTitle(), SEGMENT_ON, SEGMENT_TRACK, SEGMENT_TRANSITION, SegmentedControlProps, SegmentedOption, SidebarMenuButton(), sidebarMenuButtonVariants (+13 more)

### Community 11 - "useIsMobile"
Cohesion: 0.24
Nodes (11): FLOW_SERIES, Legend(), MoneyFlow(), MonthChart, MonthBars(), OverviewSection(), Action, QuickActions() (+3 more)

### Community 12 - "helpers/money.ts"
Cohesion: 0.10
Nodes (41): METHOD_LABELS, MoneyFormText, newestFirst(), purposeText(), useMoneyRows(), jalaliKey(), convertToEnDigits(), balanceOf() (+33 more)

### Community 13 - "useSettingStore.ts"
Cohesion: 0.13
Nodes (25): SettingsSectionDescriptor, createBackupSection(), initialBackupSettings, createCompanySection(), initialCompany, createInvoiceSection(), DEFAULT_DELIVERY_NOTE, DEFAULT_INVOICE_NOTE (+17 more)

### Community 14 - "ContactSection.tsx"
Cohesion: 0.25
Nodes (14): DigitsField, TextField, BankSection, sectionGrid, SectionProps, SectionTitle(), ContactSection, IdentitySection (+6 more)

### Community 15 - "utils.ts"
Cohesion: 0.22
Nodes (26): AllocationList(), COLUMNS, NUMBER_COLUMN, BlockRow(), NumberField, ExpenseRow(), GoodsRow(), NumberField (+18 more)

### Community 16 - "The ledger (`app/store/accounting/sections/ledger.ts`)"
Cohesion: 0.12
Nodes (32): MoneyList(), MoneySection(), MoneyTiles(), NewDocButtons(), count(), KpiTiles(), matches(), normalize() (+24 more)

### Community 17 - "store/types.ts"
Cohesion: 0.14
Nodes (19): ReceiptProps, CustomerInfoBox(), CustomerInfoBoxProps, RequestProduct(), Body(), Row(), LowerTable(), RequestReceiptHeader() (+11 more)

### Community 18 - "useWarehouse.ts"
Cohesion: 0.12
Nodes (29): newId(), createCategoriesSlice(), isTaken(), SEED_NAMES, seedCategories, SUPPLIES_CATEGORY_ID, canBeDisabled(), createBlocksSlice() (+21 more)

### Community 19 - "DateFilter.tsx"
Cohesion: 0.15
Nodes (24): DATE_OPTIONS, DateFilterPopover(), DateFilterPopoverProps, DateRangePanel(), DateRangePanelProps, TodayButtonProps, filterTriggerActiveClass, filterTriggerClass (+16 more)

### Community 20 - "helpers/treasury.ts"
Cohesion: 0.14
Nodes (22): AccountDialog(), draftOf(), KIND_OPTIONS, suggestedName(), ToggleField, entriesToPost(), isBalanced(), sameRef() (+14 more)

### Community 21 - "settings/common.tsx"
Cohesion: 0.11
Nodes (30): MobilePageTabs(), PageTabs(), PageTabsProps, ACCENT, ACCENTS, ALERT, DANGER, IconComponent (+22 more)

### Community 22 - "Alert"
Cohesion: 0.25
Nodes (14): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogMedia() (+6 more)

### Community 23 - "shadcn components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 24 - "useSettingsStore"
Cohesion: 0.21
Nodes (20): FieldShell(), IdentityInput, LogoHandler, CompanyDataErrors, InvoiceSection(), StampUploader(), StampUploaderProps, NumberingSection() (+12 more)

### Community 25 - "TypeScript Config"
Cohesion: 0.12
Nodes (16): compilerOptions, esModuleInterop, jsx, lib, module, moduleResolution, noEmit, paths (+8 more)

### Community 26 - "helpers/opening.ts"
Cohesion: 0.14
Nodes (30): hasHistory(), hasMoved(), parseAmount(), cleanOpening(), cleanQuantity(), OPENING_ID, OPENING_REF, OPENING_TITLE (+22 more)

### Community 27 - "receipts/index.tsx"
Cohesion: 0.15
Nodes (15): dashboardItems, DashboardCard(), DashboardCardProps, PersianCalendar(), getHolidays(), hijriFormatter, HOLIDAY_OVERRIDES, isFriday() (+7 more)

### Community 28 - "Toast Hook"
Cohesion: 0.17
Nodes (15): ToastProps, Action, ActionType, actionTypes, addToRemoveQueue(), dispatch(), genId(), listeners (+7 more)

### Community 29 - "useWarehouseStore"
Cohesion: 0.25
Nodes (18): useNewStockItem(), BlockWarehouseSection(), WAREHOUSE_SECTIONS, miscFormFields, ItemsCard(), ListItem, MiscItemDialog(), MiscWarehouseSection() (+10 more)

### Community 30 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, @babel/core@^7.22.0, babel-plugin-react-compiler@^1.0.0, @babel/preset-typescript@^7.22.0, @locator/babel-jsx@^0.5.1, prettier@^3.7.4, @react-router/dev@^7.10.1, tailwindcss@^4.1.13 (+25 more)

### Community 31 - "Design-sync Previews"
Cohesion: 0.12
Nodes (4): columns, customers, invoiceItems, roleColors

### Community 32 - "Tooling & Theme Docs"
Cohesion: 0.19
Nodes (10): Direct slate/teal/emerald palette usage, Theme token classes, cfg.cssEntry (compiled root-*.css), Tailwind v4 CSS-only config (app/app.css), Warm slate/gray remap and brand-* scale, yarn package manager, yarn typecheck (only static check), Docker deployment (+2 more)

### Community 33 - "InvoiceEditor.tsx"
Cohesion: 0.25
Nodes (14): InvoiceBody(), InvoiceActions(), InvoiceEditor(), Saved, useInvoiceSaver(), BLOCK_DRAFT, BlockInvoiceSection(), InvoiceSection() (+6 more)

### Community 34 - "sections/money.ts"
Cohesion: 0.14
Nodes (32): LINKED, NONE, SettlementList(), methodText(), allocatedTo(), Candidate, dayOf(), invoiceSettlement() (+24 more)

### Community 35 - "Invoice Architecture Concepts"
Cohesion: 0.17
Nodes (12): Prop-less page-level components, Draft and editor invoice store instances, InvoiceBody (components/invoice/index.tsx), invoiceFormSlice (withTotals), InvoiceKind (stone | block), InvoiceStoreContext / InvoiceStoreKey, Config-based routing (app/routes.ts), selectInvoiceStones / selectInvoiceBlocks (+4 more)

### Community 36 - "Design-sync Bundle Rules"
Cohesion: 0.18
Nodes (10): Sidebar parts require SidebarProvider, componentSrcMap pins, dtsPropsFor overrides for shadcn wrappers, Folder-qualified exports for colliding names, gen-types.mjs prop-contract generator, package.json publishConfig.types, lib/source-kit.mjs component derivation, tsconfigPathsPlugin (lib/bundle.mjs) (+2 more)

### Community 38 - "warehouse/helpers.ts"
Cohesion: 0.15
Nodes (23): AREA_INPUTS, calcStoneArea(), deriveStone(), formatQuantity(), isNegativeVolume(), makeMovement(), parseQuantity(), QUANTITY_DECIMALS (+15 more)

### Community 39 - "Button"
Cohesion: 0.18
Nodes (30): FormDialog(), CustomerForm(), PersianDatePicker(), PersianDatePickerProps, SingleCalendar, previewTitle(), ReceiptOutputDialog(), switchTriggerClass (+22 more)

### Community 40 - "invoices/helpers.ts"
Cohesion: 0.24
Nodes (13): BLOCK_INPUTS, BuyerResolution, finalizeInvoice(), hasChanges(), invoiceProblems(), isBlank(), isFilledBlock(), isFilledService() (+5 more)

### Community 41 - "gen-types Script"
Cohesion: 0.20
Nodes (6): files, lines, out, root, specifier(), srcDir

### Community 42 - "InvoicesList.tsx"
Cohesion: 0.13
Nodes (25): TodayButton(), invoiceColumns(), INVOICE_KIND_LABELS, InvoiceTypeBadge(), InvoicesList(), KIND_OPTIONS, matches(), normalize() (+17 more)

### Community 43 - "entry.server.tsx"
Cohesion: 0.15
Nodes (10): streamTimeout, RFC-9110, isbot@^5.1.32, react-dom@^19.2.3, react-router@^7.10.1, @react-router/node@^7.10.1, isbot, react-dom (+2 more)

### Community 44 - "Stock Ledger Concepts"
Cohesion: 0.25
Nodes (8): Rock Fact design system, adjustStock (adjustment with reason), makeMovement helper, Rock Fact (rock-fact) app, Sliced Zustand stores, Append-only stock movements (کاردکس), StockCard (کاردکس tab), Warehouse editor slice

### Community 45 - "Design-sync Pipeline"
Cohesion: 0.31
Nodes (5): .design-sync/default-exports.ts re-export module, /design-login upload authorization, design-sync pipeline, [EXPORT_COLLISION] synth-entry artifact, window.RockFact bundle global

### Community 46 - "DataTable.tsx"
Cohesion: 0.06
Nodes (54): amount, date, direction, method, MONEY_CARD_COLUMNS, MONEY_COLUMNS, number, person (+46 more)

### Community 47 - "NumberingSection.tsx"
Cohesion: 0.38
Nodes (4): CURRENT_JALALI_YEAR, Months, Years, CalendarKind

### Community 48 - "Design-sync Conventions"
Cohesion: 0.29
Nodes (7): Button variant and size props, Customer card example (Card + Table), dir=rtl on each Persian container, Destructive button dark-text render warn, Preview story format, Undefined --destructive-foreground, Per-container dir=rtl

### Community 49 - "invoice-table-restyle.md"
Cohesion: 0.09
Nodes (45): BlockDeliveryTableProps, ReceiptPageProps, BlockSalesTableProps, SalesReceiptPageProps, SalesTableProps, buyerFromCustomer(), computeBlockTotals(), computePaymentTotals() (+37 more)

### Community 50 - "Invoice Saving Concepts"
Cohesion: 0.29
Nodes (7): Shared Alert dialog (warehouse/Alert.tsx), Generic DataTable with DataTableColumn, Sales invoice locking (isLocked), InvoicesSection (list / detail / editor), saveInvoice (validate, number, finalize), useInvoiceSaver, useInvoicesStore (saved invoices)

### Community 51 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, format:check, start, typecheck

### Community 52 - "root.tsx"
Cohesion: 0.13
Nodes (12): Header(), SettingsSetter, Toaster(), App(), Layout(), HOME, 5.1 CSS: one attribute turns effects off, 5.3 The setting: a small device-local store (+4 more)

### Community 53 - "Fonts & Printing"
Cohesion: 0.33
Nodes (5): Samim body font and font-vazirmatn for print, cfg.extraFonts (Samim, Vazirmatn), Samim body font, font-vazirmatn for print, receiptPager / salesReceiptPager, Receipt printing (receiptOutputDialog, window.print)

### Community 60 - "store/types.ts"
Cohesion: 0.17
Nodes (32): FloatingHeader(), deliveryTableItems, InvoiceTableItem, RECEIPT_ROW_NUMBER, RECEIPT_ROW_NUMBER_CELL, ReceiptColumnLabel(), requestLowerTableItems, requestUpperTableItems (+24 more)

### Community 61 - "convertToPersianDigits"
Cohesion: 0.07
Nodes (81): ChequeMoveForm(), moveEffect(), movePicks(), ChequeFields(), chequeName(), ChequeSummary(), AMOUNT_CLASS, CARD_CLASS (+73 more)

### Community 62 - "useIsMobile"
Cohesion: 0.17
Nodes (27): BlockLines(), ExpenseLines(), GoodsLines(), StoneLines(), PurchaseLinesCard(), PurchaseTotalBar(), measure(), purchaseTotalStats() (+19 more)

### Community 63 - "routes/constants.ts"
Cohesion: 0.27
Nodes (11): ACCOUNTING, CARGO, CUSTOMER_REGISTER, DOC_REQUEST, INFO, PRIVATE_INVOICE, PURCHASE_REG, RECEIPT_ISSUE (+3 more)

### Community 64 - "PageHeader"
Cohesion: 0.36
Nodes (6): PageHeader(), Customers(), 3.1 Scrolling, before any fix, 3.2 Which property costs what (software, 4× CPU), 3.4 Why the blurred cards are so expensive, 3. Results

### Community 65 - "warehouse/constants.ts"
Cohesion: 0.13
Nodes (17): blockFormFields, FieldTypes, CALCULATED, NUMBER, PRICE, TEXT, goodsCodeField, goodsUnitField (+9 more)

### Community 66 - "accounting-files.md"
Cohesion: 0.08
Nodes (59): chequeRows(), moneyRows(), nameOf(), newestFirst(), purchaseRows(), RecentKind, recentRows(), RecentSources (+51 more)

### Community 67 - "convertToEnDigits"
Cohesion: 0.08
Nodes (62): customerColumns, ACCOUNT_ROLE_OPTIONS, PERSON_TYPE_OPTIONS, roleColors, SALE_RATE_OPTIONS, ROLE_FILTER_OPTIONS, BuyerInput(), buyerInputClass (+54 more)

### Community 68 - "BulletTextarea.tsx"
Cohesion: 0.48
Nodes (6): BulletTextarea(), BulletTextareaProps, displayCaret(), fromDisplay(), toDisplay(), TextareaProps

### Community 69 - "RowCard.tsx"
Cohesion: 0.22
Nodes (16): BODY_VARIANTS, EditingLabel(), RowCard(), RowCardProps, SummaryLine(), CARD_TRANSITION, RowCardList(), RowCardListProps (+8 more)

### Community 70 - "chart.tsx"
Cohesion: 0.15
Nodes (18): CONFIG, MonthChart(), MonthTick(), TooltipLine(), ChartConfig, ChartContainer(), ChartContext, ChartContextProps (+10 more)

### Community 71 - "utils.ts"
Cohesion: 0.12
Nodes (24): IdentityFieldProps, ServiceTypeInput(), ServiceTypeInputProps, serviceOptions(), StoneCodeInputProps, StoneTypeInputProps, SuggestInput(), SuggestInputProps (+16 more)

### Community 73 - "Modern Stone Logo (Rock Fact brand mark)"
Cohesion: 0.32
Nodes (8): Modern Stone Logo (Rock Fact brand mark), Calculator icon (accounting), Dark hexagonal shield frame, Embedded base64 PNG raster (1174x1254 RGBA), Gold/bronze swoosh accent, Invoice document icon, Marble and stone slab motif, Warehouse with shelved stone blocks motif

### Community 75 - "warehouse/columns.tsx"
Cohesion: 0.15
Nodes (19): EMPTY, FieldContent(), FieldTitle(), blockColumns, goodsCodeColumn, goodsUnitColumn, miscColumns, rawColumns (+11 more)

### Community 76 - "default-exports.ts"
Cohesion: 0.14
Nodes (19): AdditionalNote(), SalesInvoice(), salesPages(), InfoRow(), Props, SalesInfoBox(), Props, rial() (+11 more)

### Community 77 - "helpers/purchaseDraft.ts"
Cohesion: 0.15
Nodes (27): baseOf(), blankBlock(), blankExpense(), blankGoods(), blankStone(), DraftBase, draftFromSaved(), draftOfKind() (+19 more)

### Community 80 - "ChequeDialog"
Cohesion: 0.25
Nodes (17): ChequeDialog(), clearFilters(), isFilterActive(), resetFilter(), FilterSheet(), FilterSheetProps, Sheet(), SheetClose() (+9 more)

### Community 81 - "useAccountingStore"
Cohesion: 0.13
Nodes (30): OpenForm, useMoneyDialog(), documentName(), KIND_CHIP, PURCHASE_KIND_LABELS, PURCHASE_KIND_OPTIONS, PURCHASE_KIND_SWITCH, PURCHASE_LINES_TITLE (+22 more)

### Community 82 - "documents.ts"
Cohesion: 0.10
Nodes (29): ChequeTimeline(), DOT_CLASS, chequeTimeline(), docTitle(), line(), originDetail(), stepEvent(), TimelineEvent (+21 more)

### Community 83 - "InvoiceDataType"
Cohesion: 0.22
Nodes (12): deliveryPages(), DeliveryReceipt(), ReceiptTable(), ReceiptTableProps, DeliveryTableBody(), DeliveryTableBodyProps, DeliveryTableFooter(), DeliveryTableFooterProps (+4 more)

### Community 84 - "restate"
Cohesion: 0.28
Nodes (7): restate(), Restatement, RestateOptions, Reversal, sameTotals(), totals(), Phases (each one is a separate step the user reviews and approves)

### Community 86 - "StockCard.tsx"
Cohesion: 0.23
Nodes (12): MOVEMENT_REASONS, STOCK_DOCUMENTS, stockUnit(), amountClass(), COLUMNS, describe(), isDocument(), sectionTitle() (+4 more)

### Community 87 - "WarehouseId"
Cohesion: 0.50
Nodes (5): FormFieldConfig, ItemDialogProps, ItemFormProps, WarehouseGateProps, WarehouseId

### Community 88 - "Rock Fact on PCs without a graphics card: scroll lag, its cause and the fix"
Cohesion: 0.13
Nodes (14): 1. Short answer, 2. How it was measured, 4.1 Rule, 4.2 Every place to change, 4.3 Alternatives considered (and why step 1 is preferred), 4.4 Keep it fixed: add a project rule, 4. The fix, step 1 (required): drop the invisible card blur, 6. Not GPU, but noticed: tab switches under a slow CPU (+6 more)

### Community 89 - "useMoneyForm.ts"
Cohesion: 0.24
Nodes (15): defaultAccount(), EMPTY_CHEQUE, FormState, initialState(), MoneyPrefill, newInstrument(), ownsCheque(), switchMethod() (+7 more)

### Community 92 - "BlockCards.tsx"
Cohesion: 0.11
Nodes (37): BlockCards(), GoodsCards(), StoneCards(), amount(), goodsOptions(), LineChange, linkChange(), SIZE_FIELDS (+29 more)

### Community 93 - "index.ts"
Cohesion: 0.15
Nodes (17): ACCOUNTING_SECTIONS, AccountingSection, Accounting(), SECTION_COMPONENTS, createLedgerSlice(), createNavigationSlice(), NO_FILTERS, Counters (+9 more)

### Community 100 - "UpperTable/Table.tsx"
Cohesion: 0.60
Nodes (3): Body(), Row(), UpperTable()

### Community 101 - "receipts/index.tsx"
Cohesion: 0.14
Nodes (18): AnimatedSections(), TRANSITION, PageTab, ACCENT, IconComponent, ICONS_BY_NAME, RECEIPT_SECTIONS, PlaceholderSection() (+10 more)

## Ambiguous Edges - Review These
- `Direct slate/teal/emerald palette usage` → `Warm slate/gray remap and brand-* scale`  [AMBIGUOUS]
  .design-sync/conventions.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER`, `TEXT`, `CALCULATED` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 375 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `InvoiceDetails.tsx`, `AccountStatement.tsx`, `ListHeader.tsx`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `react`, `allocations.ts`, `cn`, `package.json`, `row-cards/summary.ts`, `segmented-control.tsx`, `useIsMobile`, `ContactSection.tsx`, `utils.ts`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `store/types.ts`, `DateFilter.tsx`, `helpers/treasury.ts`, `settings/common.tsx`, `Alert`, `useSettingsStore`, `receipts/index.tsx`, `Toast Hook`, `useWarehouseStore`, `InvoiceEditor.tsx`, `sections/money.ts`, `Button`, `InvoicesList.tsx`, `entry.server.tsx`, `DataTable.tsx`, `NumberingSection.tsx`, `invoice-table-restyle.md`, `root.tsx`, `store/types.ts`, `convertToPersianDigits`, `useIsMobile`, `PageHeader`, `warehouse/constants.ts`, `convertToEnDigits`, `BulletTextarea.tsx`, `RowCard.tsx`, `chart.tsx`, `utils.ts`, `warehouse/columns.tsx`, `default-exports.ts`, `ChequeDialog`, `useAccountingStore`, `documents.ts`, `InvoiceDataType`, `StockCard.tsx`, `useMoneyForm.ts`, `BlockCards.tsx`, `index.ts`, `UpperTable/Table.tsx`, `receipts/index.tsx`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `cn()` (e.g. with `accounting-files.md` and `prefer-shadcn-components.md`) actually correct?**
  _`cn()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `The ledger (`app/store/accounting/sections/ledger.ts`)` be split into smaller, more focused modules?**
  _Cohesion score 0.09411764705882353 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `InvoiceDetails.tsx`, `react`, `AccountStatement.tsx`, `ListHeader.tsx`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `allocations.ts`, `segmented-control.tsx`, `useIsMobile`, `ContactSection.tsx`, `utils.ts`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `DateFilter.tsx`, `helpers/treasury.ts`, `settings/common.tsx`, `Alert`, `useSettingsStore`, `receipts/index.tsx`, `sections/money.ts`, `Button`, `InvoicesList.tsx`, `DataTable.tsx`, `store/types.ts`, `convertToPersianDigits`, `useIsMobile`, `accounting-files.md`, `convertToEnDigits`, `RowCard.tsx`, `chart.tsx`, `utils.ts`, `warehouse/columns.tsx`, `default-exports.ts`, `accounting-design.md`, `ChequeDialog`, `useAccountingStore`, `documents.ts`, `StockCard.tsx`, `BlockCards.tsx`, `receipts/index.tsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `convertToPersianDigits()` (e.g. with `accounting-design.md` and `accounting-files.md`) actually correct?**
  _`convertToPersianDigits()` has 4 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Direct slate/teal/emerald palette usage` and `Warm slate/gray remap and brand-* scale`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._