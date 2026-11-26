# Graph Report - TheRockAccounting  (2026-11-26)

## Corpus Check
- 319 files · ~89,449 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 6 file(s) not represented in the graph (top: (none) 4, .css 1, .ico 1)

## Summary
- 1603 nodes · 6063 edges · 88 communities (63 shown, 25 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 157 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `34dfac03`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useSettingsStore
- Button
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
- Button
- Modern Stone Logo (Rock Fact brand mark)
- BlockTableRow.tsx
- ServiceCardBody.tsx
- index.ts
- ItemDialog.tsx
- segmented-control.tsx
- helpers/ledger.ts
- settings/common.tsx
- Alert
- shadcn components.json
- lucide-react
- TypeScript Config
- validate.ts
- @radix-ui/react-aspect-ratio@^1.1.0
- Toast Hook
- DataTable.tsx
- devDependencies
- Design-sync Previews
- Tooling & Theme Docs
- InvoiceEditor.tsx
- receipt.tsx
- Invoice Architecture Concepts
- Design-sync Bundle Rules
- graphify
- Label
- InvoiceDetails.tsx
- convertToPersianDigits
- gen-types Script
- Accounting page (حسابداری) — plan
- SSR Entry Points
- Stock Ledger Concepts
- Design-sync Pipeline
- utils.ts
- react
- Design-sync Conventions
- receipts/index.tsx
- Invoice Saving Concepts
- Package Scripts
- @radix-ui/react-slot
- Fonts & Printing
- graphify Rules
- Persian Digits & Rial
- Client-only Code & Jalali Dates
- alphaAgent Template
- React Compiler Plugin
- sections/treasury.ts
- customers/helpers.ts
- block/BlockTable.tsx
- StoneCardBody.tsx
- invoices/types.ts
- ItemDetails.tsx
- useInvoiceForm.ts
- PageTabs.tsx
- sales/Note.tsx
- receiptOutputDialog.tsx
- types/navigation.ts
- FormField.tsx
- @fontsource-variable/vazirmatn@^5.2.8
- @hassanmojab/react-modern-calendar-datepicker
- motion
- @radix-ui/react-checkbox@^1.1.1
- @radix-ui/react-collapsible@^1.1.0
- @radix-ui/react-context-menu@^2.2.1
- @radix-ui/react-dialog@^1.1.2
- @radix-ui/react-dropdown-menu@^2.1.1
- @radix-ui/react-navigation-menu@^1.2.0
- @radix-ui/react-slider@^1.2.0
- @radix-ui/react-radio-group@^1.2.0
- @radix-ui/react-switch@^1.1.0
- @radix-ui/react-tooltip@^1.1.4
- react-aria-components
- shadcn@^3.8.4

## God Nodes (most connected - your core abstractions)
1. `cn()` - 227 edges
2. `react` - 192 edges
3. `convertToPersianDigits()` - 147 edges
4. `lucide-react` - 65 edges
5. `Button` - 55 edges
6. `convertToEnDigits()` - 44 edges
7. `Card` - 42 edges
8. `Input` - 39 edges
9. `zustand` - 39 edges
10. `TableCell()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `Context` --references--> `DataTable()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/data-table/DataTable.tsx
- `Links to the rest of the app` --references--> `Permission`  [INFERRED]
  .claude/plans/accounting-page.md → app/lib/permissions.ts
- `The ledger (`app/store/accounting/sections/ledger.ts`)` --references--> `DocView`  [INFERRED]
  .claude/plans/accounting-page.md → app/store/accounting/types/navigation.ts
- `Page and design` --references--> `ListHeader()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/data-table/ListHeader.tsx
- `Phase 0 outcome (approved 2026-11-20)` --references--> `ListHeader()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/data-table/ListHeader.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **design-sync bundle build inputs** — _design_sync_notes_synth_entry_mode, _design_sync_notes_default_exports_module, _design_sync_notes_gen_types_mjs, _design_sync_notes_cfg_cssentry, _design_sync_notes_cfg_extrafonts [EXTRACTED 1.00]
- **Invoice store selection via InvoiceStoreKey** — claude_invoicestorecontext, claude_useinvoiceform, claude_draft_editor_stores, claude_invoiceformslice, claude_invoicebody [EXTRACTED 1.00]
- **Append-only stock ledger (کاردکس)** — claude_stock_movements_ledger, claude_makemovement, claude_adjuststock, claude_stockcard [EXTRACTED 1.00]
- **Rock Fact business domains depicted in logo (stone products, warehouse stock, invoicing, accounting)** — app_assets_modern_stone_logo_stone_slabs_motif, app_assets_modern_stone_logo_warehouse_motif, app_assets_modern_stone_logo_invoice_document_motif, app_assets_modern_stone_logo_calculator_motif [INFERRED 0.85]

## Communities (88 total, 25 thin omitted)

### Community 0 - "useSettingsStore"
Cohesion: 0.12
Nodes (28): SETTINGS_SECTIONS, SettingsMobileTablist(), SettingsSectionDescriptor, AnimatedSection, SECTION_COMPONENTS, Settings(), TRANSITION, createBackupSection() (+20 more)

### Community 1 - "Button"
Cohesion: 0.25
Nodes (18): CustomerForm(), StatusSection, PersianDatePicker(), ReceiptOutputDialog(), Button, ButtonProps, buttonVariants, Dialog() (+10 more)

### Community 2 - "root.tsx"
Cohesion: 0.23
Nodes (4): Header(), Toaster(), App(), HOME

### Community 3 - "dependencies"
Cohesion: 0.06
Nodes (33): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, lucide-react@^0.562.0, radix-ui@^1.4.3, @radix-ui/react-accordion@^1.2.0, @radix-ui/react-avatar@^1.1.0, @radix-ui/react-popover@^1.1.1 (+25 more)

### Community 4 - "package.json"
Cohesion: 0.08
Nodes (25): add@^2.0.6, next-themes@^0.4.6, @radix-ui/react-alert-dialog@^1.1.1, @radix-ui/react-hover-card@^1.1.1, @radix-ui/react-label@^2.1.0, @radix-ui/react-menubar@^1.1.1, @radix-ui/react-separator@^1.1.0, @radix-ui/react-toggle-group@^1.1.0 (+17 more)

### Community 5 - "useBlockInvoiceStore.ts"
Cohesion: 0.11
Nodes (28): ReceiptPageProps, computeBlockTotals(), computePaymentTotals(), computeTotals(), createInvoiceFormSlice(), emptyService(), initialFormState, PaymentInputs (+20 more)

### Community 6 - "details/columns.tsx"
Cohesion: 0.13
Nodes (20): DELETE_COLUMN, FloatingColumn, ROW_NUMBER_COLUMN, RowCountBadge(), CODE_CHIP, BLOCK_COLUMNS, blockTableItems, STONE_COLUMNS (+12 more)

### Community 7 - "cn"
Cohesion: 0.11
Nodes (33): FieldSeparator(), PopoverDescription(), PopoverHeader(), PopoverTitle(), PopoverTrigger(), Separator(), SidebarContent(), SidebarContext (+25 more)

### Community 8 - "routes/constants.ts"
Cohesion: 0.10
Nodes (26): dashboardItems, DashboardCard(), DashboardCardProps, PersianCalendar(), getHolidays(), hijriFormatter, HOLIDAY_OVERRIDES, isFriday() (+18 more)

### Community 9 - "summary.ts"
Cohesion: 0.20
Nodes (25): BLOCK_ROW_FIELDS, BlockRowField, BlockCardBody(), BLOCK_MEASURE_UNIT, BLOCK_PRICE_LABEL, BLOCK_SIZE_FIELDS, STONE_MEASURE_UNIT, STONE_PRICE_LABEL (+17 more)

### Community 10 - "toast.tsx"
Cohesion: 0.25
Nodes (8): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport

### Community 11 - "InvoicesList.tsx"
Cohesion: 0.14
Nodes (28): filterTriggerActiveClass, filterTriggerClass, invoiceColumns(), DATE_OPTIONS, DateFilterPopover(), DateRangePanel(), DateRangePanelProps, DateRangePicker (+20 more)

### Community 12 - "RowCard.tsx"
Cohesion: 0.25
Nodes (11): BODY_VARIANTS, EditingLabel(), RowCard(), RowCardProps, SummaryLine(), CARD_TRANSITION, RowCardList(), RowCardListProps (+3 more)

### Community 13 - "Button"
Cohesion: 0.32
Nodes (12): FilterSheet(), Sheet(), SheetClose(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay() (+4 more)

### Community 14 - "Modern Stone Logo (Rock Fact brand mark)"
Cohesion: 0.32
Nodes (8): Modern Stone Logo (Rock Fact brand mark), Calculator icon (accounting), Dark hexagonal shield frame, Embedded base64 PNG raster (1174x1254 RGBA), Gold/bronze swoosh accent, Invoice document icon, Marble and stone slab motif, Warehouse with shelved stone blocks motif

### Community 15 - "BlockTableRow.tsx"
Cohesion: 0.26
Nodes (15): DeleteCell(), FloatingRow(), NumberCell(), CELL, CODE_INPUT, CREAM_BODY, FIELD_INPUT, RESULT_INPUT (+7 more)

### Community 16 - "ServiceCardBody.tsx"
Cohesion: 0.20
Nodes (13): SERVICE_PRICE_LABEL, TEXT_INPUT, CARD_FIELD_LABEL, CARD_INPUT, CARD_LABEL, CARD_TEXT_SIZE, CARD_VALUE, ServiceTypeInput() (+5 more)

### Community 17 - "index.ts"
Cohesion: 0.14
Nodes (22): createCategoriesSlice(), isTaken(), SEED_NAMES, seedCategories, createLedgerSlice(), createNavigationSlice(), NO_FILTERS, Counters (+14 more)

### Community 18 - "ItemDialog.tsx"
Cohesion: 0.06
Nodes (101): TabsContent, BlockWarehouseSection(), blockColumns, miscColumns, rawColumns, renderStock(), stoneColumns, IconComponent (+93 more)

### Community 19 - "segmented-control.tsx"
Cohesion: 0.13
Nodes (22): ToggleField, IconTitle(), SEGMENT_ON, SEGMENT_TRACK, SEGMENT_TRANSITION, SegmentedControl(), SegmentedControlProps, SegmentedOption (+14 more)

### Community 20 - "helpers/ledger.ts"
Cohesion: 0.18
Nodes (19): balanceOf(), balances(), chequesInHand(), moneyInOut(), moneyTotals(), NOT_IN_OR_OUT, personBalance(), personTotals() (+11 more)

### Community 21 - "settings/common.tsx"
Cohesion: 0.11
Nodes (22): ACCENT, ACCENTS, ALERT, DANGER, IconComponent, ICONS_BY_NAME, SectionCard(), SectionCardProps (+14 more)

### Community 22 - "Alert"
Cohesion: 0.25
Nodes (14): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogMedia() (+6 more)

### Community 23 - "shadcn components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 24 - "lucide-react"
Cohesion: 0.06
Nodes (85): ChequesSection(), ACCOUNTING_SECTIONS, AccountingSection, MoneySection(), OverviewSection(), PurchasesSection(), SectionPlaceholder(), TreasurySection() (+77 more)

### Community 25 - "TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, baseUrl, esModuleInterop, jsx, lib, module, moduleResolution, noEmit (+9 more)

### Community 26 - "validate.ts"
Cohesion: 0.25
Nodes (19): CompanyDataErrors, formatDataErrors(), useCompanyFieldError(), digitsOnly(), isValidBankAccount(), isValidCardNumber(), isValidEconomicCode(), isValidEmail() (+11 more)

### Community 28 - "Toast Hook"
Cohesion: 0.17
Nodes (15): ToastProps, Action, ActionType, actionTypes, addToRemoveQueue(), dispatch(), genId(), listeners (+7 more)

### Community 29 - "DataTable.tsx"
Cohesion: 0.08
Nodes (42): customerColumns, ACCOUNT_ROLE_OPTIONS, PERSON_TYPE_OPTIONS, roleColors, SALE_RATE_OPTIONS, CustomersList(), ROLE_FILTER_OPTIONS, EMPTY (+34 more)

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
Cohesion: 0.23
Nodes (14): InvoiceBody(), InvoiceActions(), InvoiceServices(), InvoiceEditor(), Saved, useInvoiceSaver(), BLOCK_DRAFT, BlockInvoiceSection() (+6 more)

### Community 34 - "receipt.tsx"
Cohesion: 0.22
Nodes (13): AdditionalNote(), InfoBox(), InfoRow(), Props, Note(), ReceiptPage(), Divider(), MetaRow() (+5 more)

### Community 35 - "Invoice Architecture Concepts"
Cohesion: 0.17
Nodes (12): Prop-less page-level components, Draft and editor invoice store instances, InvoiceBody (components/invoice/index.tsx), invoiceFormSlice (withTotals), InvoiceKind (stone | block), InvoiceStoreContext / InvoiceStoreKey, Config-based routing (app/routes.ts), selectInvoiceStones / selectInvoiceBlocks (+4 more)

### Community 36 - "Design-sync Bundle Rules"
Cohesion: 0.18
Nodes (10): Sidebar parts require SidebarProvider, componentSrcMap pins, dtsPropsFor overrides for shadcn wrappers, Folder-qualified exports for colliding names, gen-types.mjs prop-contract generator, package.json publishConfig.types, lib/source-kit.mjs component derivation, tsconfigPathsPlugin (lib/bundle.mjs) (+2 more)

### Community 38 - "Label"
Cohesion: 0.32
Nodes (13): BuyerInput(), matches(), buyerInputClass, CustomerOption(), useActiveCustomers(), idsOf(), NationalIdInput(), Label (+5 more)

### Community 39 - "InvoiceDetails.tsx"
Cohesion: 0.17
Nodes (24): Field(), InvoiceDetails(), SummaryRow(), InvoicesSection(), useCustomersStore, BLOCK_INPUTS, BuyerResolution, canEditInvoice() (+16 more)

### Community 40 - "convertToPersianDigits"
Cohesion: 0.30
Nodes (14): InvoiceSummary, normalize(), PersianNumericInput(), PersianNumericInputProps, toPersianDisplay(), totalAmountStat(), PaymentSummary(), rial() (+6 more)

### Community 41 - "gen-types Script"
Cohesion: 0.20
Nodes (6): files, lines, out, root, specifier(), srcDir

### Community 42 - "Accounting page (حسابداری) — plan"
Cohesion: 0.14
Nodes (14): restate(), Restatement, RestateOptions, Reversal, sameTotals(), totals(), Accounting page (حسابداری) — plan, Accounting store (`app/store/accounting/`, sliced like the warehouse store) (+6 more)

### Community 43 - "SSR Entry Points"
Cohesion: 0.15
Nodes (10): streamTimeout, RFC-9110, isbot@^5.1.32, react-dom@^19.2.3, react-router@^7.10.1, @react-router/node@^7.10.1, isbot, react-dom (+2 more)

### Community 44 - "Stock Ledger Concepts"
Cohesion: 0.25
Nodes (8): Rock Fact design system, adjustStock (adjustment with reason), makeMovement helper, Rock Fact (rock-fact) app, Sliced Zustand stores, Append-only stock movements (کاردکس), StockCard (کاردکس tab), Warehouse editor slice

### Community 45 - "Design-sync Pipeline"
Cohesion: 0.31
Nodes (5): .design-sync/default-exports.ts re-export module, /design-login upload authorization, design-sync pipeline, [EXPORT_COLLISION] synth-entry artifact, window.RockFact bundle global

### Community 46 - "utils.ts"
Cohesion: 0.13
Nodes (19): DayValue, INVOICE_TYPE_OPTIONS, InvoiceInfo, PersianDatePicker, PersianDatePickerProps, SingleCalendar, DateRangePicker(), DateRangePickerProps (+11 more)

### Community 47 - "react"
Cohesion: 0.06
Nodes (88): FloatingHeader(), deliveryTableItems, InvoiceTableItem, RECEIPT_ROW_NUMBER, RECEIPT_ROW_NUMBER_CELL, ReceiptColumnLabel(), ReceiptProps, requestLowerTableItems (+80 more)

### Community 48 - "Design-sync Conventions"
Cohesion: 0.29
Nodes (7): Button variant and size props, Customer card example (Card + Table), dir=rtl on each Persian container, Destructive button dark-text render warn, Preview story format, Undefined --destructive-foreground, Per-container dir=rtl

### Community 49 - "receipts/index.tsx"
Cohesion: 0.15
Nodes (19): AnimatedSections(), TRANSITION, PageTabs(), PageTab, ACCENT, IconComponent, ICONS_BY_NAME, RECEIPT_SECTIONS (+11 more)

### Community 50 - "Invoice Saving Concepts"
Cohesion: 0.29
Nodes (7): Shared Alert dialog (warehouse/Alert.tsx), Generic DataTable with DataTableColumn, Sales invoice locking (isLocked), InvoicesSection (list / detail / editor), saveInvoice (validate, number, finalize), useInvoiceSaver, useInvoicesStore (saved invoices)

### Community 51 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, format:check, start, typecheck

### Community 53 - "Fonts & Printing"
Cohesion: 0.33
Nodes (5): Samim body font and font-vazirmatn for print, cfg.extraFonts (Samim, Vazirmatn), Samim body font, font-vazirmatn for print, receiptPager / salesReceiptPager, Receipt printing (receiptOutputDialog, window.print)

### Community 60 - "sections/treasury.ts"
Cohesion: 0.26
Nodes (14): can(), Permission, entriesToPost(), formatAmount(), parseAmount(), DEFAULT_CASH_ID, emptyMoneyAccount, transferLines() (+6 more)

### Community 61 - "customers/helpers.ts"
Cohesion: 0.20
Nodes (15): BuyerFields, buyerFromCustomer(), BuyerMatch, customerFromBuyer(), customerTimestamp(), digitsOnly(), findCustomerByNationalId(), findCustomerForBuyer() (+7 more)

### Community 62 - "block/BlockTable.tsx"
Cohesion: 0.18
Nodes (23): FloatingTable(), MIN_TABLE_WIDTH, TotalBar(), BlockTable(), invoiceTableItems, BlockRowCards(), RowCardTotals(), TotalStat (+15 more)

### Community 63 - "StoneCardBody.tsx"
Cohesion: 0.19
Nodes (19): STONE_SIZE_FIELDS, IdentityField(), IdentityFieldProps, IdentityPart, INPUT, StoneCodeInput(), StoneCodeInputProps, StoneTypeInput() (+11 more)

### Community 65 - "invoices/types.ts"
Cohesion: 0.24
Nodes (10): INVOICE_KIND_LABELS, InvoiceTypeBadge(), InvoiceViewHeader(), INVOICE_TYPES, InvoiceFilters, InvoiceListView, InvoicesStore, SavedInvoice (+2 more)

### Community 66 - "ItemDetails.tsx"
Cohesion: 0.33
Nodes (10): FieldContent(), FieldTitle(), formatDateTime(), formatNumber(), formatPrice(), isolateNegative(), DetailItem, DetailRow() (+2 more)

### Community 67 - "useInvoiceForm.ts"
Cohesion: 0.29
Nodes (9): InvoiceItemsCard(), BlockInvoiceState, InvoiceFormState, InvoiceState, BLOCK_STORES, InvoiceMode, STONE_STORES, useAddInvoiceItem() (+1 more)

### Community 68 - "PageTabs.tsx"
Cohesion: 0.49
Nodes (5): MobilePageTabs(), PageTabsProps, SettingsTopBar(), TabsList, TabsTrigger

### Community 69 - "sales/Note.tsx"
Cohesion: 0.25
Nodes (9): Props, rial(), SalesNote(), TotalRow(), DEFAULT_DELIVERY_NOTE, DEFAULT_INVOICE_NOTE, initialInvoice, InvoiceData (+1 more)

### Community 70 - "receiptOutputDialog.tsx"
Cohesion: 0.42
Nodes (6): previewTitle(), switchTriggerClass, ReceiptKind, ReceiptPreview, ReceiptType, resetInvoice()

### Community 71 - "types/navigation.ts"
Cohesion: 0.33
Nodes (6): DateFilterPopoverProps, DocTabId, DocView, ListFilters, ListTabId, InvoiceDateFilter

### Community 72 - "FormField.tsx"
Cohesion: 0.33
Nodes (6): FieldTypes, CALCULATED, NUMBER, PRICE, TEXT, FormFieldProps

## Ambiguous Edges - Review These
- `Direct slate/teal/emerald palette usage` → `Warm slate/gray remap and brand-* scale`  [AMBIGUOUS]
  .design-sync/conventions.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER`, `TEXT`, `CALCULATED` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 278 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useSettingsStore`, `Button`, `root.tsx`, `dependencies`, `package.json`, `details/columns.tsx`, `cn`, `routes/constants.ts`, `summary.ts`, `toast.tsx`, `InvoicesList.tsx`, `RowCard.tsx`, `Button`, `BlockTableRow.tsx`, `ServiceCardBody.tsx`, `ItemDialog.tsx`, `segmented-control.tsx`, `settings/common.tsx`, `Alert`, `lucide-react`, `Toast Hook`, `DataTable.tsx`, `InvoiceEditor.tsx`, `receipt.tsx`, `Label`, `InvoiceDetails.tsx`, `convertToPersianDigits`, `SSR Entry Points`, `utils.ts`, `receipts/index.tsx`, `block/BlockTable.tsx`, `StoneCardBody.tsx`, `invoices/types.ts`, `ItemDetails.tsx`, `useInvoiceForm.ts`, `PageTabs.tsx`, `sales/Note.tsx`, `receiptOutputDialog.tsx`, `FormField.tsx`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **What connects `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useSettingsStore` be split into smaller, more focused modules?**
  _Cohesion score 0.11932773109243698 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `useSettingsStore`, `Button`, `details/columns.tsx`, `routes/constants.ts`, `summary.ts`, `toast.tsx`, `InvoicesList.tsx`, `RowCard.tsx`, `Button`, `BlockTableRow.tsx`, `ServiceCardBody.tsx`, `ItemDialog.tsx`, `segmented-control.tsx`, `settings/common.tsx`, `Alert`, `lucide-react`, `DataTable.tsx`, `receipt.tsx`, `Label`, `InvoiceDetails.tsx`, `utils.ts`, `react`, `receipts/index.tsx`, `block/BlockTable.tsx`, `StoneCardBody.tsx`, `invoice-table-restyle.md`, `invoices/types.ts`, `ItemDetails.tsx`, `PageTabs.tsx`, `receiptOutputDialog.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._
- **Why does `convertToPersianDigits()` connect `convertToPersianDigits` to `Button`, `details/columns.tsx`, `routes/constants.ts`, `summary.ts`, `InvoicesList.tsx`, `RowCard.tsx`, `Button`, `BlockTableRow.tsx`, `ServiceCardBody.tsx`, `ItemDialog.tsx`, `lucide-react`, `DataTable.tsx`, `InvoiceEditor.tsx`, `receipt.tsx`, `Label`, `InvoiceDetails.tsx`, `utils.ts`, `react`, `block/BlockTable.tsx`, `StoneCardBody.tsx`, `ItemDetails.tsx`, `sales/Note.tsx`, `receiptOutputDialog.tsx`, `FormField.tsx`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Direct slate/teal/emerald palette usage` and `Warm slate/gray remap and brand-* scale`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._