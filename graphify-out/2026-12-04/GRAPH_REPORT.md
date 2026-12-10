# Graph Report - TheRockAccounting  (2026-12-04)

## Corpus Check
- 419 files · ~134,021 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .css 1, .ico 1)

## Summary
- 2049 nodes · 9254 edges · 97 communities (80 shown, 17 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 303 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `46c03f20`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- store/settings/types.ts
- receipt.tsx
- convertToPersianDigits
- dependencies
- invoices/helpers.ts
- useIsMobile
- helpers/cheques.ts
- cn
- package.json
- BlockCards.tsx
- segmented-control.tsx
- helpers/money.ts
- index.ts
- AccountStatement.tsx
- Modern Stone Logo (Rock Fact brand mark)
- utils.ts
- lucide-react
- sections/treasury.ts
- useWarehouse.ts
- store/types.ts
- default-exports.ts
- settings/common.tsx
- Alert
- shadcn components.json
- Badge
- TypeScript Config
- useInvoiceForm.ts
- receipts/index.tsx
- Toast Hook
- useWarehouseStore
- devDependencies
- Design-sync Previews
- Tooling & Theme Docs
- NumberingSection.tsx
- SalesReceiptPage.tsx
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
- InvoiceDetails.tsx
- Invoice Saving Concepts
- Package Scripts
- DateFilter.tsx
- Fonts & Printing
- graphify Rules
- Persian Digits & Rial
- Client-only Code & Jalali Dates
- alphaAgent Template
- React Compiler Plugin
- store/types.ts
- useAccountingStore
- AccountStatement.tsx
- useMoneyRows.ts
- receipts/index.tsx
- sections/money.ts
- InvoicesList.tsx
- customers/helpers.ts
- sections/purchases.ts
- field.tsx
- The ledger (`app/store/accounting/sections/ledger.ts`)
- ItemDialog.tsx
- helpers/ledger.ts
- stockLink.ts
- allocations.ts
- warehouse/columns.tsx
- mobile.tsx
- root.tsx
- routes/constants.ts
- useMoneyDialog.tsx
- ListHeader.tsx
- settings/index.tsx
- purchaseLines.ts
- RowCard.tsx
- Textarea
- @hassanmojab/react-modern-calendar-datepicker
- StockCard.tsx
- DateRangePicker.client.tsx
- sales/ReceiptHeader.tsx
- @radix-ui/react-menubar@^1.1.1
- @radix-ui/react-separator@^1.1.0
- @radix-ui/react-slider@^1.2.0
- @radix-ui/react-switch@^1.1.0
- @radix-ui/react-toggle@^1.1.0
- @radix-ui/react-toggle-group@^1.1.0
- shadcn@^3.8.4
- tailwindcss-animate@^1.0.7

## God Nodes (most connected - your core abstractions)
1. `cn()` - 276 edges
2. `react` - 254 edges
3. `convertToPersianDigits()` - 230 edges
4. `The ledger (`app/store/accounting/sections/ledger.ts`)` - 107 edges
5. `useAccountingStore` - 99 edges
6. `lucide-react` - 81 edges
7. `Button` - 71 edges
8. `convertToEnDigits()` - 62 edges
9. `Input` - 57 edges
10. `Card` - 54 edges

## Surprising Connections (you probably didn't know these)
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `DocView`  [INFERRED]
  .claude/plans/accounting-page.md → app/store/accounting/types/navigation.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `MoneyDialog()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/money/MoneyDialog.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `MoneyList()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/money/MoneyList.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `MoneySection()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/money/MoneySection.tsx
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `MoneyTiles()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/accounting/money/MoneyTiles.tsx

## Import Cycles
- 3-file cycle: `app/store/accounting/sections/cheques.ts -> app/store/invoices/useInvoicesStore.ts -> app/store/accounting/useAccounting.ts -> app/store/accounting/sections/cheques.ts`
- 3-file cycle: `app/store/accounting/sections/money.ts -> app/store/invoices/useInvoicesStore.ts -> app/store/accounting/useAccounting.ts -> app/store/accounting/sections/money.ts`

## Hyperedges (group relationships)
- **design-sync bundle build inputs** — _design_sync_notes_synth_entry_mode, _design_sync_notes_default_exports_module, _design_sync_notes_gen_types_mjs, _design_sync_notes_cfg_cssentry, _design_sync_notes_cfg_extrafonts [EXTRACTED 1.00]
- **Invoice store selection via InvoiceStoreKey** — claude_invoicestorecontext, claude_useinvoiceform, claude_draft_editor_stores, claude_invoiceformslice, claude_invoicebody [EXTRACTED 1.00]
- **Append-only stock ledger (کاردکس)** — claude_stock_movements_ledger, claude_makemovement, claude_adjuststock, claude_stockcard [EXTRACTED 1.00]
- **Rock Fact business domains depicted in logo (stone products, warehouse stock, invoicing, accounting)** — app_assets_modern_stone_logo_stone_slabs_motif, app_assets_modern_stone_logo_warehouse_motif, app_assets_modern_stone_logo_invoice_document_motif, app_assets_modern_stone_logo_calculator_motif [INFERRED 0.85]

## Communities (97 total, 17 thin omitted)

### Community 0 - "store/settings/types.ts"
Cohesion: 0.12
Nodes (31): Header(), IdentityInput, SettingsSectionDescriptor, useCompanyDataErrors(), useCompanyFieldError(), createBackupSection(), initialBackupSettings, createCompanySection() (+23 more)

### Community 1 - "receipt.tsx"
Cohesion: 0.11
Nodes (25): AdditionalNote(), deliveryPages(), DeliveryReceipt(), InfoBox(), InfoRow(), Props, Note(), ReceiptPage() (+17 more)

### Community 2 - "convertToPersianDigits"
Cohesion: 0.14
Nodes (35): AMOUNT_CLASS, InstrumentCard(), METHOD_OPTIONS, InstrumentList(), MoneySummary(), PersonBalance(), FORM_TEXT, MoneyDialog() (+27 more)

### Community 3 - "dependencies"
Cohesion: 0.05
Nodes (42): dependencies, add@^2.0.6, clsx@^2.1.1, @fontsource-variable/vazirmatn@^5.2.8, lucide-react@^0.562.0, next-themes@^0.4.6, radix-ui@^1.4.3, @radix-ui/react-accordion@^1.2.0 (+34 more)

### Community 4 - "invoices/helpers.ts"
Cohesion: 0.20
Nodes (18): InvoicesSection(), BLOCK_INPUTS, BuyerResolution, canEditInvoice(), finalizeInvoice(), hasChanges(), invoiceProblems(), isBlank() (+10 more)

### Community 5 - "useIsMobile"
Cohesion: 0.27
Nodes (15): MoneyForm, FloatingTable(), FIELD_INPUT, MIN_TABLE_WIDTH, RESULT_INPUT, ROW, ROW_BLANK, TotalBar() (+7 more)

### Community 6 - "helpers/cheques.ts"
Cohesion: 0.15
Nodes (29): chequeMoveProblems(), chequeMoves(), chequeStatus(), chequeStepLines(), liveSteps(), lostChequesTotal(), MOVE_STATUS, MOVES (+21 more)

### Community 7 - "cn"
Cohesion: 0.10
Nodes (38): SheetDescription(), SheetHeader(), Sidebar(), SidebarContent(), SidebarContext, SidebarContextProps, SidebarFooter(), SidebarGroup() (+30 more)

### Community 8 - "package.json"
Cohesion: 0.06
Nodes (31): motion@^13.1.0, @radix-ui/react-alert-dialog@^1.1.1, @radix-ui/react-checkbox@^1.1.1, @radix-ui/react-collapsible@^1.1.0, @radix-ui/react-dropdown-menu@^2.1.1, @radix-ui/react-hover-card@^1.1.1, @radix-ui/react-label@^2.1.0, @radix-ui/react-navigation-menu@^1.2.0 (+23 more)

### Community 9 - "BlockCards.tsx"
Cohesion: 0.05
Nodes (108): BlockCards(), ExpenseCards(), TEXT_INPUT, GoodsCards(), StoneCards(), blockLineSummary(), digits(), expenseLineSummary() (+100 more)

### Community 10 - "segmented-control.tsx"
Cohesion: 0.15
Nodes (20): IconTitle(), SEGMENT_ON, SEGMENT_TRACK, SEGMENT_TRANSITION, SegmentedControlProps, SegmentedOption, SidebarMenuButton(), sidebarMenuButtonVariants (+12 more)

### Community 11 - "helpers/money.ts"
Cohesion: 0.15
Nodes (28): MoneyFormText, defaultAccount(), FormState, initialState(), newInstrument(), useMoneyForm(), autoAllocate(), sameDocRef() (+20 more)

### Community 12 - "index.ts"
Cohesion: 0.12
Nodes (20): createCategoriesSlice(), isTaken(), SEED_NAMES, seedCategories, createLedgerSlice(), createNavigationSlice(), NO_FILTERS, createNumberingSlice() (+12 more)

### Community 13 - "AccountStatement.tsx"
Cohesion: 0.15
Nodes (24): MoneyList(), partyOf(), matches(), normalize(), PurchasesList(), sourceTitle(), useOpenDocument(), AccountStatement() (+16 more)

### Community 14 - "Modern Stone Logo (Rock Fact brand mark)"
Cohesion: 0.32
Nodes (8): Modern Stone Logo (Rock Fact brand mark), Calculator icon (accounting), Dark hexagonal shield frame, Embedded base64 PNG raster (1174x1254 RGBA), Gold/bronze swoosh accent, Invoice document icon, Marble and stone slab motif, Warehouse with shelved stone blocks motif

### Community 15 - "utils.ts"
Cohesion: 0.24
Nodes (23): AllocationList(), COLUMNS, NUMBER_COLUMN, BlockRow(), NumberField, ExpenseRow(), GoodsRow(), NumberField (+15 more)

### Community 16 - "lucide-react"
Cohesion: 0.18
Nodes (22): DigitsField, DigitsFieldProps, DigitsInputProps, SelectField, SelectFieldProps, TextField, TextFieldProps, ToggleField (+14 more)

### Community 17 - "sections/treasury.ts"
Cohesion: 0.19
Nodes (21): jalaliKey(), can(), balanceOf(), balances(), chequesInHand(), moneyInOut(), moneyTotals(), NOT_IN_OR_OUT (+13 more)

### Community 18 - "useWarehouse.ts"
Cohesion: 0.11
Nodes (29): canBeDisabled(), createBlocksSlice(), emptyBlock, createEditorSlice(), createMiscSlice(), emptyMisc, DOCUMENT_REASON, STOCK_LINES (+21 more)

### Community 19 - "store/types.ts"
Cohesion: 0.08
Nodes (29): code(), buyerFromCustomer(), computeBlockTotals(), computePaymentTotals(), computeTotals(), createInvoiceFormSlice(), emptyService(), initialFormState (+21 more)

### Community 20 - "default-exports.ts"
Cohesion: 0.15
Nodes (17): ReceiptProps, ReceiptTableProps, DeliveryTableBodyProps, CustomerInfoBox(), CustomerInfoBoxProps, RequestProduct(), RequestReceiptHeader(), RequestReceiptPage() (+9 more)

### Community 21 - "settings/common.tsx"
Cohesion: 0.11
Nodes (21): ACCENT, ACCENTS, ALERT, DANGER, IconComponent, SectionCard(), SectionCardProps, Segmented() (+13 more)

### Community 22 - "Alert"
Cohesion: 0.25
Nodes (14): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogMedia() (+6 more)

### Community 23 - "shadcn components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 24 - "Badge"
Cohesion: 0.17
Nodes (13): DIRECTION_OPTIONS, METHOD_LABELS, MoneyDirectionBadge(), documentTitle(), AccountCard(), KIND, AccountsPanel(), OpenDialog (+5 more)

### Community 25 - "TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, baseUrl, esModuleInterop, jsx, lib, module, moduleResolution, noEmit (+9 more)

### Community 26 - "useInvoiceForm.ts"
Cohesion: 0.15
Nodes (23): InvoiceActions(), InvoiceEditor(), Saved, useInvoiceSaver(), BLOCK_DRAFT, BlockInvoiceSection(), InvoiceSection(), ReceiptKind (+15 more)

### Community 27 - "receipts/index.tsx"
Cohesion: 0.15
Nodes (15): dashboardItems, DashboardCard(), DashboardCardProps, PersianCalendar(), getHolidays(), hijriFormatter, HOLIDAY_OVERRIDES, isFriday() (+7 more)

### Community 28 - "Toast Hook"
Cohesion: 0.17
Nodes (15): ToastActionElement, Action, ActionType, actionTypes, addToRemoveQueue(), dispatch(), genId(), listeners (+7 more)

### Community 29 - "useWarehouseStore"
Cohesion: 0.20
Nodes (22): useNewStockItem(), BlockWarehouseSection(), IconComponent, ICONS_BY_NAME, WAREHOUSE_SECTIONS, WarehouseSectionDescriptor, ItemDialog(), NewItemProps (+14 more)

### Community 30 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, @babel/core@^7.22.0, babel-plugin-react-compiler@^1.0.0, @babel/preset-typescript@^7.22.0, @locator/babel-jsx@^0.5.1, prettier@^3.7.4, @react-router/dev@^7.10.1, tailwindcss@^4.1.13 (+25 more)

### Community 31 - "Design-sync Previews"
Cohesion: 0.12
Nodes (4): columns, customers, invoiceItems, roleColors

### Community 32 - "Tooling & Theme Docs"
Cohesion: 0.19
Nodes (10): Direct slate/teal/emerald palette usage, Theme token classes, cfg.cssEntry (compiled root-*.css), Tailwind v4 CSS-only config (app/app.css), Warm slate/gray remap and brand-* scale, yarn package manager, yarn typecheck (only static check), Docker deployment (+2 more)

### Community 33 - "NumberingSection.tsx"
Cohesion: 0.19
Nodes (18): NONE, ToggleRow(), BackupSection(), InvoiceSection(), CURRENT_JALALI_YEAR, Months, Years, NumberingSection() (+10 more)

### Community 34 - "SalesReceiptPage.tsx"
Cohesion: 0.12
Nodes (22): ReceiptPageProps, SalesInvoice(), salesPages(), InfoRow(), Props, SalesInfoBox(), Props, rial() (+14 more)

### Community 35 - "Invoice Architecture Concepts"
Cohesion: 0.17
Nodes (12): Prop-less page-level components, Draft and editor invoice store instances, InvoiceBody (components/invoice/index.tsx), invoiceFormSlice (withTotals), InvoiceKind (stone | block), InvoiceStoreContext / InvoiceStoreKey, Config-based routing (app/routes.ts), selectInvoiceStones / selectInvoiceBlocks (+4 more)

### Community 36 - "Design-sync Bundle Rules"
Cohesion: 0.18
Nodes (10): Sidebar parts require SidebarProvider, componentSrcMap pins, dtsPropsFor overrides for shadcn wrappers, Folder-qualified exports for colliding names, gen-types.mjs prop-contract generator, package.json publishConfig.types, lib/source-kit.mjs component derivation, tsconfigPathsPlugin (lib/bundle.mjs) (+2 more)

### Community 38 - "warehouse/helpers.ts"
Cohesion: 0.14
Nodes (24): ItemForm(), TransferDialogProps, AREA_INPUTS, calcStoneArea(), deriveStone(), formatQuantity(), isNegativeVolume(), makeMovement() (+16 more)

### Community 39 - "Button"
Cohesion: 0.25
Nodes (19): FormDialog(), CustomerForm(), PersianDatePicker(), PersianDatePickerProps, SingleCalendar, previewTitle(), ReceiptOutputDialog(), switchTriggerClass (+11 more)

### Community 40 - "helpers/purchaseDraft.ts"
Cohesion: 0.15
Nodes (28): todayJalali(), baseOf(), blankBlock(), blankExpense(), blankGoods(), blankStone(), DraftBase, draftFromSaved() (+20 more)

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

### Community 47 - "lines/columns.ts"
Cohesion: 0.13
Nodes (21): BLOCK_TABLE, EXPENSE_TABLE, GOODS_TABLE, STONE_TABLE, DELETE_COLUMN, FloatingColumn, ROW_NUMBER_COLUMN, CODE_CHIP (+13 more)

### Community 48 - "Design-sync Conventions"
Cohesion: 0.29
Nodes (7): Button variant and size props, Customer card example (Card + Table), dir=rtl on each Persian container, Destructive button dark-text render warn, Preview story format, Undefined --destructive-foreground, Per-container dir=rtl

### Community 49 - "InvoiceDetails.tsx"
Cohesion: 0.19
Nodes (26): CustomersList(), ROLE_FILTER_OPTIONS, InvoiceTableCard(), CREAM_BODY, AddRowFooter(), ExplanationCard(), InvoiceBody(), INVOICE_TYPE_OPTIONS (+18 more)

### Community 50 - "Invoice Saving Concepts"
Cohesion: 0.29
Nodes (7): Shared Alert dialog (warehouse/Alert.tsx), Generic DataTable with DataTableColumn, Sales invoice locking (isLocked), InvoicesSection (list / detail / editor), saveInvoice (validate, number, finalize), useInvoiceSaver, useInvoicesStore (saved invoices)

### Community 51 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, format:check, start, typecheck

### Community 52 - "DateFilter.tsx"
Cohesion: 0.15
Nodes (23): DATE_OPTIONS, DateFilterPopover(), DateFilterPopoverProps, DateRangePanel(), DateRangePanelProps, TodayButtonProps, filterTriggerActiveClass, filterTriggerClass (+15 more)

### Community 53 - "Fonts & Printing"
Cohesion: 0.33
Nodes (5): Samim body font and font-vazirmatn for print, cfg.extraFonts (Samim, Vazirmatn), Samim body font, font-vazirmatn for print, receiptPager / salesReceiptPager, Receipt printing (receiptOutputDialog, window.print)

### Community 60 - "store/types.ts"
Cohesion: 0.12
Nodes (42): FloatingHeader(), deliveryTableItems, InvoiceTableItem, RECEIPT_ROW_NUMBER, RECEIPT_ROW_NUMBER_CELL, ReceiptColumnLabel(), BlockDeliveryTable(), blockDeliveryTableItems (+34 more)

### Community 61 - "useAccountingStore"
Cohesion: 0.15
Nodes (28): SettlementList(), documentName(), PURCHASE_KIND_LABELS, PURCHASE_KIND_OPTIONS, PURCHASE_KIND_SWITCH, PURCHASE_LINES_TITLE, PurchaseKindBadge(), PurchaseEditor() (+20 more)

### Community 62 - "AccountStatement.tsx"
Cohesion: 0.09
Nodes (31): amount, date, direction, method, MONEY_CARD_COLUMNS, MONEY_COLUMNS, number, person (+23 more)

### Community 63 - "useMoneyRows.ts"
Cohesion: 0.19
Nodes (16): LINKED, NONE, methodText(), MoneyRow, newestFirst(), purposeText(), useMoneyRows(), DOC_TYPE_LABELS (+8 more)

### Community 64 - "receipts/index.tsx"
Cohesion: 0.16
Nodes (16): AnimatedSections(), TRANSITION, PageTab, ACCENT, IconComponent, ICONS_BY_NAME, RECEIPT_SECTIONS, PlaceholderSection() (+8 more)

### Community 65 - "sections/money.ts"
Cohesion: 0.27
Nodes (15): newId(), changed(), chequeLineProblems(), movedChequeProblems(), ownsCheque(), prepareChequeLines(), serialOf(), writeCheques() (+7 more)

### Community 66 - "InvoicesList.tsx"
Cohesion: 0.18
Nodes (14): TodayButton(), invoiceColumns(), INVOICE_KIND_LABELS, InvoicesList(), KIND_OPTIONS, matches(), normalize(), TYPE_OPTIONS (+6 more)

### Community 67 - "customers/helpers.ts"
Cohesion: 0.07
Nodes (66): PersonPicker(), ACCOUNT_ROLE_OPTIONS, PERSON_TYPE_OPTIONS, roleColors, SALE_RATE_OPTIONS, BuyerInput(), buyerInputClass, CustomerOption() (+58 more)

### Community 68 - "sections/purchases.ts"
Cohesion: 0.23
Nodes (15): isLinkedTo(), settledDocProblems(), methodOf(), writeLinkedDoc(), blockFromLine(), nextBlockCodes(), purchaseStock(), Counters (+7 more)

### Community 69 - "field.tsx"
Cohesion: 0.32
Nodes (12): FieldShell(), LogoHandler, StampUploader(), StampUploaderProps, Field(), FieldDescription(), FieldError(), FieldGroup() (+4 more)

### Community 70 - "The ledger (`app/store/accounting/sections/ledger.ts`)"
Cohesion: 0.26
Nodes (12): BlockLines(), ExpenseLines(), GoodsLines(), StoneLines(), PurchaseLinesCard(), InvoiceTypeBadge(), InvoiceViewHeader(), ViewHeader() (+4 more)

### Community 71 - "ItemDialog.tsx"
Cohesion: 0.18
Nodes (18): FieldContent(), FieldTitle(), TabsContent, renderStock(), FormFieldConfig, formatDateTime(), formatNumber(), formatPrice() (+10 more)

### Community 72 - "helpers/ledger.ts"
Cohesion: 0.12
Nodes (20): restate(), Restatement, RestateOptions, Reversal, sameTotals(), totals(), DatedLine, entriesToPost() (+12 more)

### Community 73 - "stockLink.ts"
Cohesion: 0.28
Nodes (11): amount(), goodsOptions(), LineChange, linkChange(), SIZE_FIELDS, StockLine, stockOptions(), stoneOptions() (+3 more)

### Community 74 - "allocations.ts"
Cohesion: 0.29
Nodes (12): allocatedTo(), dayOf(), invoiceSettlement(), invoiceTitle(), MONEY_PLURAL, purchaseTitle(), SettleableDoc, settleableDocs() (+4 more)

### Community 75 - "warehouse/columns.tsx"
Cohesion: 0.09
Nodes (22): blockColumns, goodsCodeColumn, goodsUnitColumn, miscColumns, rawColumns, stoneColumns, blockFormFields, categoryColors (+14 more)

### Community 76 - "mobile.tsx"
Cohesion: 0.37
Nodes (9): MobilePageTabs(), PageTabs(), PageTabsProps, ICONS_BY_NAME, SETTINGS_SECTIONS, SettingsTopBar(), SettingsMobileTablist(), TabsList (+1 more)

### Community 78 - "routes/constants.ts"
Cohesion: 0.27
Nodes (11): ACCOUNTING, CARGO, CUSTOMER_REGISTER, DOC_REQUEST, INFO, PRIVATE_INVOICE, PURCHASE_REG, RECEIPT_ISSUE (+3 more)

### Community 79 - "useMoneyDialog.tsx"
Cohesion: 0.27
Nodes (8): MoneyPrefill, MoneySection(), MoneyTiles(), OpenForm, useMoneyDialog(), StatTile(), TONE_CLASS, monthOf()

### Community 80 - "ListHeader.tsx"
Cohesion: 0.19
Nodes (19): NewDocButtons(), clearFilters(), isFilterActive(), resetFilter(), FilterSheet(), FilterSheetProps, ListHeaderProps, ListFilter (+11 more)

### Community 81 - "settings/index.tsx"
Cohesion: 0.29
Nodes (8): PageHeader(), Accounting(), HOME, Customers(), AnimatedSection, SECTION_COMPONENTS, Settings(), TRANSITION

### Community 82 - "purchaseLines.ts"
Cohesion: 0.15
Nodes (30): detailOf(), PurchaseColumnContext, purchaseColumns(), PurchaseTotalBar(), saveNote(), measure(), purchaseTotalStats(), purchaseSettlement() (+22 more)

### Community 83 - "RowCard.tsx"
Cohesion: 0.33
Nodes (7): BODY_VARIANTS, EditingLabel(), RowCard(), RowCardProps, SummaryLine(), FieldSeparator(), Separator()

### Community 84 - "Textarea"
Cohesion: 0.42
Nodes (7): BulletTextarea(), BulletTextareaProps, displayCaret(), fromDisplay(), toDisplay(), Textarea, TextareaProps

### Community 86 - "StockCard.tsx"
Cohesion: 0.39
Nodes (8): stockUnit(), amountClass(), COLUMNS, describe(), isDocument(), sectionTitle(), signedDelta(), StockCard()

### Community 87 - "DateRangePicker.client.tsx"
Cohesion: 0.38
Nodes (6): DateRangePicker, DateRangePicker(), DateRangePickerProps, fromDay(), RangeCalendar, toDay()

### Community 88 - "sales/ReceiptHeader.tsx"
Cohesion: 0.53
Nodes (5): Divider(), IconTxtRow(), MetaRow(), Props, SalesReceiptHeader()

## Ambiguous Edges - Review These
- `Direct slate/teal/emerald palette usage` → `Warm slate/gray remap and brand-* scale`  [AMBIGUOUS]
  .design-sync/conventions.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER`, `TEXT`, `CALCULATED` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 335 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `useIsMobile` to `store/settings/types.ts`, `receipt.tsx`, `convertToPersianDigits`, `dependencies`, `invoices/helpers.ts`, `cn`, `package.json`, `BlockCards.tsx`, `segmented-control.tsx`, `helpers/money.ts`, `AccountStatement.tsx`, `utils.ts`, `lucide-react`, `default-exports.ts`, `settings/common.tsx`, `Alert`, `Badge`, `useInvoiceForm.ts`, `receipts/index.tsx`, `Toast Hook`, `useWarehouseStore`, `NumberingSection.tsx`, `SalesReceiptPage.tsx`, `Button`, `accounting/index.tsx`, `root.tsx`, `TablePagination.tsx`, `lines/columns.ts`, `InvoiceDetails.tsx`, `DateFilter.tsx`, `store/types.ts`, `useAccountingStore`, `AccountStatement.tsx`, `useMoneyRows.ts`, `receipts/index.tsx`, `InvoicesList.tsx`, `customers/helpers.ts`, `field.tsx`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `ItemDialog.tsx`, `stockLink.ts`, `warehouse/columns.tsx`, `mobile.tsx`, `useMoneyDialog.tsx`, `ListHeader.tsx`, `settings/index.tsx`, `purchaseLines.ts`, `RowCard.tsx`, `Textarea`, `StockCard.tsx`, `DateRangePicker.client.tsx`, `sales/ReceiptHeader.tsx`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `convertToPersianDigits()` (e.g. with `accounting-design.md` and `accounting-review-later.md`) actually correct?**
  _`convertToPersianDigits()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store/settings/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11951219512195121 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `store/settings/types.ts`, `receipt.tsx`, `convertToPersianDigits`, `useIsMobile`, `BlockCards.tsx`, `segmented-control.tsx`, `AccountStatement.tsx`, `utils.ts`, `lucide-react`, `store/types.ts`, `default-exports.ts`, `settings/common.tsx`, `Alert`, `Badge`, `receipts/index.tsx`, `NumberingSection.tsx`, `Button`, `TablePagination.tsx`, `InvoiceDetails.tsx`, `DateFilter.tsx`, `store/types.ts`, `useAccountingStore`, `AccountStatement.tsx`, `useMoneyRows.ts`, `receipts/index.tsx`, `InvoicesList.tsx`, `customers/helpers.ts`, `field.tsx`, `The ledger (`app/store/accounting/sections/ledger.ts`)`, `ItemDialog.tsx`, `mobile.tsx`, `useMoneyDialog.tsx`, `ListHeader.tsx`, `RowCard.tsx`, `Textarea`, `StockCard.tsx`, `sales/ReceiptHeader.tsx`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Are the 106 inferred relationships involving `The ledger (`app/store/accounting/sections/ledger.ts`)` (e.g. with `MoneyDirectionBadge()` and `AllocationList()`) actually correct?**
  _`The ledger (`app/store/accounting/sections/ledger.ts`)` has 106 INFERRED edges - model-reasoned connections that need verification._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Direct slate/teal/emerald palette usage` and `Warm slate/gray remap and brand-* scale`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._