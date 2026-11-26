# Graph Report - rock-fact  (2026-11-26)

## Corpus Check
- 307 files · ~84,985 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .graphify-bak 1, .css 1)

## Summary
- 1532 nodes · 5848 edges · 69 communities (52 shown, 17 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 145 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `13fc21dc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- warehouse/types.ts
- Button
- root.tsx
- dependencies
- package.json
- useBlockInvoiceStore.ts
- DeleteCell.tsx
- cn
- routes/constants.ts
- summary.ts
- toast.tsx
- InvoicesList.tsx
- services/ServicesTable.tsx
- Button
- Modern Stone Logo (Rock Fact brand mark)
- TableRow.tsx
- ServiceCardBody.tsx
- WarehouseId
- useWarehouse.ts
- segmented-control.tsx
- TransferDialog.tsx
- settings/common.tsx
- Alert
- shadcn components.json
- lucide-react
- TypeScript Config
- customers/helpers.ts
- @radix-ui/react-aspect-ratio@^1.1.0
- Toast Hook
- convertToPersianDigits
- devDependencies
- Design-sync Previews
- Tooling & Theme Docs
- block/BlockTable.tsx
- sales/ReceiptHeader.tsx
- Invoice Architecture Concepts
- Design-sync Bundle Rules
- graphify
- @radix-ui/react-hover-card@^1.1.1
- InvoiceDetails.tsx
- @radix-ui/react-select
- gen-types Script
- toggle-group.tsx
- SSR Entry Points
- Stock Ledger Concepts
- Design-sync Pipeline
- utils.ts
- react
- Design-sync Conventions
- useWarehouseStore
- Invoice Saving Concepts
- Package Scripts
- @radix-ui/react-slot
- Fonts & Printing
- graphify Rules
- Persian Digits & Rial
- Client-only Code & Jalali Dates
- alphaAgent Template
- React Compiler Plugin
- @radix-ui/react-toast
- @react-router/serve@^7.10.1
- invoice/Table.tsx
- SuggestInput.tsx
- StockCard.tsx
- @radix-ui/react-popover@^1.1.1
- @radix-ui/react-scroll-area@^1.1.0
- @radix-ui/react-slider@^1.2.0
- @radix-ui/react-toggle@^1.1.0

## God Nodes (most connected - your core abstractions)
1. `cn()` - 227 edges
2. `react` - 192 edges
3. `convertToPersianDigits()` - 147 edges
4. `lucide-react` - 65 edges
5. `Button` - 55 edges
6. `convertToEnDigits()` - 44 edges
7. `Card` - 42 edges
8. `Input` - 39 edges
9. `TableCell()` - 38 edges
10. `useWarehouseStore` - 37 edges

## Surprising Connections (you probably didn't know these)
- `Context` --references--> `DataTable()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/data-table/DataTable.tsx
- `Links to the rest of the app` --references--> `Permission`  [INFERRED]
  .claude/plans/accounting-page.md → app/lib/permissions.ts
- `Page and design` --references--> `DataTable()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/data-table/DataTable.tsx
- `Phase 0 outcome (approved 2026-11-20)` --references--> `DataTable()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/data-table/DataTable.tsx
- `Phase 0 outcome (approved 2026-11-20)` --references--> `DataTableCard()`  [INFERRED]
  .claude/plans/accounting-page.md → app/components/data-table/DataTableCard.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **design-sync bundle build inputs** — _design_sync_notes_synth_entry_mode, _design_sync_notes_default_exports_module, _design_sync_notes_gen_types_mjs, _design_sync_notes_cfg_cssentry, _design_sync_notes_cfg_extrafonts [EXTRACTED 1.00]
- **Invoice store selection via InvoiceStoreKey** — claude_invoicestorecontext, claude_useinvoiceform, claude_draft_editor_stores, claude_invoiceformslice, claude_invoicebody [EXTRACTED 1.00]
- **Append-only stock ledger (کاردکس)** — claude_stock_movements_ledger, claude_makemovement, claude_adjuststock, claude_stockcard [EXTRACTED 1.00]
- **Rock Fact business domains depicted in logo (stone products, warehouse stock, invoicing, accounting)** — app_assets_modern_stone_logo_stone_slabs_motif, app_assets_modern_stone_logo_warehouse_motif, app_assets_modern_stone_logo_invoice_document_motif, app_assets_modern_stone_logo_calculator_motif [INFERRED 0.85]

## Communities (69 total, 17 thin omitted)

### Community 0 - "warehouse/types.ts"
Cohesion: 0.09
Nodes (24): blockColumns, miscColumns, rawColumns, renderStock(), stoneColumns, blockFormFields, categoryColors, miscFormFields (+16 more)

### Community 1 - "Button"
Cohesion: 0.15
Nodes (32): CustomerForm(), PersianDatePicker(), PersianDatePickerProps, SingleCalendar, previewTitle(), ReceiptOutputDialog(), switchTriggerClass, Button (+24 more)

### Community 2 - "root.tsx"
Cohesion: 0.20
Nodes (6): Header(), Toaster(), App(), HOME, react-router@^7.10.1, react-router

### Community 3 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, add@^2.0.6, class-variance-authority@^0.7.1, clsx@^2.1.1, @fontsource-variable/vazirmatn@^5.2.8, lucide-react@^0.562.0, motion@^13.1.0, next-themes@^0.4.6 (+33 more)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (31): @hassanmojab/react-modern-calendar-datepicker@^3.1.7, @radix-ui/react-accordion@^1.2.0, @radix-ui/react-alert-dialog@^1.1.1, @radix-ui/react-dialog@^1.1.2, @radix-ui/react-label@^2.1.0, @radix-ui/react-menubar@^1.1.1, @radix-ui/react-navigation-menu@^1.2.0, @radix-ui/react-separator@^1.1.0 (+23 more)

### Community 5 - "useBlockInvoiceStore.ts"
Cohesion: 0.08
Nodes (35): buyerFromCustomer(), computeBlockTotals(), computePaymentTotals(), computeTotals(), createInvoiceFormSlice(), emptyService(), initialFormState, PaymentInputs (+27 more)

### Community 6 - "DeleteCell.tsx"
Cohesion: 0.31
Nodes (7): DELETE_COLUMN, FloatingColumn, ROW_NUMBER_COLUMN, BLOCK_COLUMNS, blockTableItems, SERVICE_COLUMNS, servicesTableItems

### Community 7 - "cn"
Cohesion: 0.09
Nodes (38): FieldGroup(), FieldLegend(), FieldSeparator(), FieldSet(), Popover(), PopoverDescription(), PopoverHeader(), PopoverTitle() (+30 more)

### Community 8 - "routes/constants.ts"
Cohesion: 0.10
Nodes (26): dashboardItems, DashboardCard(), DashboardCardProps, PersianCalendar(), getHolidays(), hijriFormatter, HOLIDAY_OVERRIDES, isFriday() (+18 more)

### Community 9 - "summary.ts"
Cohesion: 0.30
Nodes (16): BLOCK_MEASURE_UNIT, BLOCK_PRICE_LABEL, BLOCK_SIZE_FIELDS, SERVICE_PRICE_LABEL, STONE_MEASURE_UNIT, STONE_PRICE_LABEL, STONE_SIZE_FIELDS, blockSummary() (+8 more)

### Community 10 - "toast.tsx"
Cohesion: 0.25
Nodes (8): Toast, ToastAction, ToastActionElement, ToastClose, ToastDescription, ToastTitle, toastVariants, ToastViewport

### Community 11 - "InvoicesList.tsx"
Cohesion: 0.10
Nodes (36): filterTriggerActiveClass, filterTriggerClass, invoiceColumns(), DATE_OPTIONS, DateFilterPopover(), DateFilterPopoverProps, DateRangePanel(), DateRangePanelProps (+28 more)

### Community 12 - "services/ServicesTable.tsx"
Cohesion: 0.16
Nodes (23): NumberField(), PriceStrip(), BODY_VARIANTS, EditingLabel(), RowCard(), RowCardProps, SummaryLine(), CARD_TRANSITION (+15 more)

### Community 13 - "Button"
Cohesion: 0.20
Nodes (20): clearFilters(), isFilterActive(), resetFilter(), FilterSheet(), FilterSheetProps, ListHeader(), ListHeaderProps, ListFilter (+12 more)

### Community 14 - "Modern Stone Logo (Rock Fact brand mark)"
Cohesion: 0.32
Nodes (8): Modern Stone Logo (Rock Fact brand mark), Calculator icon (accounting), Dark hexagonal shield frame, Embedded base64 PNG raster (1174x1254 RGBA), Gold/bronze swoosh accent, Invoice document icon, Marble and stone slab motif, Warehouse with shelved stone blocks motif

### Community 15 - "TableRow.tsx"
Cohesion: 0.15
Nodes (19): CELL, CODE_CHIP, CODE_INPUT, CREAM_BODY, FIELD_INPUT, MIN_TABLE_WIDTH, RESULT_INPUT, ROW (+11 more)

### Community 16 - "ServiceCardBody.tsx"
Cohesion: 0.19
Nodes (14): normalize(), PersianNumericInput(), PersianNumericInputProps, toPersianDisplay(), serviceOptions(), TEXT_INPUT, CARD_FIELD_LABEL, CARD_INPUT (+6 more)

### Community 17 - "WarehouseId"
Cohesion: 0.50
Nodes (5): FormFieldConfig, ItemDialogProps, ItemFormProps, WarehouseGateProps, WarehouseId

### Community 18 - "useWarehouse.ts"
Cohesion: 0.15
Nodes (25): newId(), AREA_INPUTS, calcBlockVolume(), calcStoneArea(), canBeDisabled(), deriveBlock(), deriveStone(), makeMovement() (+17 more)

### Community 19 - "segmented-control.tsx"
Cohesion: 0.23
Nodes (14): IconTitle(), SEGMENT_ON, SEGMENT_TRACK, SEGMENT_TRANSITION, SegmentedControl(), SegmentedControlProps, SegmentedOption, SidebarMenuButton() (+6 more)

### Community 20 - "TransferDialog.tsx"
Cohesion: 0.43
Nodes (6): stoneFormFields, sectionTitle(), TransferDialogProps, TRANSFER_TARGET, StoneStockItem, StoneWarehouseId

### Community 21 - "settings/common.tsx"
Cohesion: 0.06
Nodes (54): ChequesSection(), ACCOUNTING_SECTIONS, AccountingSection, MoneySection(), OverviewSection(), PurchasesSection(), SectionPlaceholder(), TreasurySection() (+46 more)

### Community 22 - "Alert"
Cohesion: 0.25
Nodes (14): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogMedia() (+6 more)

### Community 23 - "shadcn components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 24 - "lucide-react"
Cohesion: 0.06
Nodes (101): CustomersList(), ROLE_FILTER_OPTIONS, DigitsField, DigitsFieldProps, FieldShell(), SelectField, SelectFieldProps, TextField (+93 more)

### Community 25 - "TypeScript Config"
Cohesion: 0.11
Nodes (17): compilerOptions, baseUrl, esModuleInterop, jsx, lib, module, moduleResolution, noEmit (+9 more)

### Community 26 - "customers/helpers.ts"
Cohesion: 0.09
Nodes (46): ACCOUNT_ROLE_OPTIONS, PERSON_TYPE_OPTIONS, roleColors, SALE_RATE_OPTIONS, SectionProps, BuyerInput(), matches(), buyerInputClass (+38 more)

### Community 28 - "Toast Hook"
Cohesion: 0.17
Nodes (15): ToastProps, Action, ActionType, actionTypes, addToRemoveQueue(), dispatch(), genId(), listeners (+7 more)

### Community 29 - "convertToPersianDigits"
Cohesion: 0.05
Nodes (65): customerColumns, EMPTY, LIST_NUMBER_COLUMN, DataTable(), DataTableProps, DataTableCard(), DataTableCardProps, roleOf() (+57 more)

### Community 30 - "devDependencies"
Cohesion: 0.06
Nodes (33): devDependencies, @babel/core@^7.22.0, babel-plugin-react-compiler@^1.0.0, @babel/preset-typescript@^7.22.0, @locator/babel-jsx@^0.5.1, prettier@^3.7.4, @react-router/dev@^7.10.1, tailwindcss@^4.1.13 (+25 more)

### Community 31 - "Design-sync Previews"
Cohesion: 0.12
Nodes (4): columns, customers, invoiceItems, roleColors

### Community 32 - "Tooling & Theme Docs"
Cohesion: 0.19
Nodes (10): Direct slate/teal/emerald palette usage, Theme token classes, cfg.cssEntry (compiled root-*.css), Tailwind v4 CSS-only config (app/app.css), Warm slate/gray remap and brand-* scale, yarn package manager, yarn typecheck (only static check), Docker deployment (+2 more)

### Community 33 - "block/BlockTable.tsx"
Cohesion: 0.28
Nodes (11): BlockTable(), BLOCK_ROW_FIELDS, BlockRowField, BlockCardBody(), BlockRowCards(), blockTotalStats(), BLOCK_DETAILS, normalize() (+3 more)

### Community 34 - "sales/ReceiptHeader.tsx"
Cohesion: 0.53
Nodes (5): Divider(), IconTxtRow(), MetaRow(), Props, SalesReceiptHeader()

### Community 35 - "Invoice Architecture Concepts"
Cohesion: 0.17
Nodes (12): Prop-less page-level components, Draft and editor invoice store instances, InvoiceBody (components/invoice/index.tsx), invoiceFormSlice (withTotals), InvoiceKind (stone | block), InvoiceStoreContext / InvoiceStoreKey, Config-based routing (app/routes.ts), selectInvoiceStones / selectInvoiceBlocks (+4 more)

### Community 36 - "Design-sync Bundle Rules"
Cohesion: 0.18
Nodes (10): Sidebar parts require SidebarProvider, componentSrcMap pins, dtsPropsFor overrides for shadcn wrappers, Folder-qualified exports for colliding names, gen-types.mjs prop-contract generator, package.json publishConfig.types, lib/source-kit.mjs component derivation, tsconfigPathsPlugin (lib/bundle.mjs) (+2 more)

### Community 39 - "InvoiceDetails.tsx"
Cohesion: 0.05
Nodes (75): InvoiceBody(), InvoiceActions(), InvoiceItemsCard(), INVOICE_KIND_LABELS, InvoiceTypeBadge(), Field(), InvoiceDetails(), InvoiceEditor() (+67 more)

### Community 41 - "gen-types Script"
Cohesion: 0.20
Nodes (6): files, lines, out, root, specifier(), srcDir

### Community 42 - "toggle-group.tsx"
Cohesion: 0.31
Nodes (7): Switch(), ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants, class-variance-authority, radix-ui

### Community 43 - "SSR Entry Points"
Cohesion: 0.17
Nodes (8): streamTimeout, RFC-9110, isbot@^5.1.32, react-dom@^19.2.3, @react-router/node@^7.10.1, isbot, react-dom, @react-router/node

### Community 44 - "Stock Ledger Concepts"
Cohesion: 0.25
Nodes (8): Rock Fact design system, adjustStock (adjustment with reason), makeMovement helper, Rock Fact (rock-fact) app, Sliced Zustand stores, Append-only stock movements (کاردکس), StockCard (کاردکس tab), Warehouse editor slice

### Community 45 - "Design-sync Pipeline"
Cohesion: 0.31
Nodes (5): .design-sync/default-exports.ts re-export module, /design-login upload authorization, design-sync pipeline, [EXPORT_COLLISION] synth-entry artifact, window.RockFact bundle global

### Community 46 - "utils.ts"
Cohesion: 0.22
Nodes (8): baseName, dahgan, dahyek, handleArrowNavigation(), numberToWords(), sadgan, threeDigitToWords(), yekan

### Community 47 - "react"
Cohesion: 0.05
Nodes (98): FloatingHeader(), deliveryTableItems, InvoiceTableItem, RECEIPT_ROW_NUMBER, RECEIPT_ROW_NUMBER_CELL, ReceiptColumnLabel(), ReceiptProps, requestLowerTableItems (+90 more)

### Community 48 - "Design-sync Conventions"
Cohesion: 0.29
Nodes (7): Button variant and size props, Customer card example (Card + Table), dir=rtl on each Persian container, Destructive button dark-text render warn, Preview story format, Undefined --destructive-foreground, Per-container dir=rtl

### Community 49 - "useWarehouseStore"
Cohesion: 0.23
Nodes (18): BlockWarehouseSection(), IconComponent, ICONS_BY_NAME, WAREHOUSE_SECTIONS, WarehouseSectionDescriptor, ItemsCard(), ItemsCardProps, ListItem (+10 more)

### Community 50 - "Invoice Saving Concepts"
Cohesion: 0.29
Nodes (7): Shared Alert dialog (warehouse/Alert.tsx), Generic DataTable with DataTableColumn, Sales invoice locking (isLocked), InvoicesSection (list / detail / editor), saveInvoice (validate, number, finalize), useInvoiceSaver, useInvoicesStore (saved invoices)

### Community 51 - "Package Scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, format, format:check, start, typecheck

### Community 53 - "Fonts & Printing"
Cohesion: 0.33
Nodes (5): Samim body font and font-vazirmatn for print, cfg.extraFonts (Samim, Vazirmatn), Samim body font, font-vazirmatn for print, receiptPager / salesReceiptPager, Receipt printing (receiptOutputDialog, window.print)

### Community 62 - "invoice/Table.tsx"
Cohesion: 0.29
Nodes (11): FloatingTable(), TotalBar(), invoiceTableItems, TotalStat, StoneCardBody(), StoneRowCards(), stoneTotalStats(), InvoiceTable() (+3 more)

### Community 63 - "SuggestInput.tsx"
Cohesion: 0.16
Nodes (24): DeleteCell(), FloatingRow(), NumberCell(), BlockRow, IdentityField(), IdentityFieldProps, IdentityPart, INPUT (+16 more)

### Community 69 - "StockCard.tsx"
Cohesion: 0.21
Nodes (18): MOVEMENT_REASONS, stockUnit(), amountClass(), COLUMNS, describe(), sectionTitle(), signedDelta(), StockCard() (+10 more)

## Ambiguous Edges - Review These
- `Direct slate/teal/emerald palette usage` → `Warm slate/gray remap and brand-* scale`  [AMBIGUOUS]
  .design-sync/conventions.md · relation: conceptually_related_to

## Knowledge Gaps
- **38 isolated node(s):** `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER`, `TEXT`, `CALCULATED` (+33 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 264 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Button`, `root.tsx`, `dependencies`, `package.json`, `DeleteCell.tsx`, `cn`, `routes/constants.ts`, `summary.ts`, `toast.tsx`, `InvoicesList.tsx`, `services/ServicesTable.tsx`, `Button`, `TableRow.tsx`, `ServiceCardBody.tsx`, `segmented-control.tsx`, `TransferDialog.tsx`, `settings/common.tsx`, `Alert`, `lucide-react`, `customers/helpers.ts`, `Toast Hook`, `convertToPersianDigits`, `block/BlockTable.tsx`, `sales/ReceiptHeader.tsx`, `InvoiceDetails.tsx`, `toggle-group.tsx`, `SSR Entry Points`, `useWarehouseStore`, `invoice/Table.tsx`, `SuggestInput.tsx`, `StockCard.tsx`?**
  _High betweenness centrality (0.218) - this node is a cross-community bridge._
- **What connects `C:/Users/Ali/AppData/Roaming/uv/tools/graphifyy/Scripts/python.exe`, `PRICE`, `NUMBER` to the rest of the system?**
  _38 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `warehouse/types.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09195402298850575 - nodes in this community are weakly interconnected._
- **Why does `cn()` connect `cn` to `Button`, `DeleteCell.tsx`, `routes/constants.ts`, `toast.tsx`, `InvoicesList.tsx`, `services/ServicesTable.tsx`, `Button`, `TableRow.tsx`, `ServiceCardBody.tsx`, `segmented-control.tsx`, `settings/common.tsx`, `Alert`, `lucide-react`, `customers/helpers.ts`, `convertToPersianDigits`, `sales/ReceiptHeader.tsx`, `InvoiceDetails.tsx`, `toggle-group.tsx`, `utils.ts`, `react`, `invoice/Table.tsx`, `SuggestInput.tsx`, `StockCard.tsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.04878048780487805 - nodes in this community are weakly interconnected._
- **Why does `convertToPersianDigits()` connect `convertToPersianDigits` to `warehouse/types.ts`, `Button`, `routes/constants.ts`, `summary.ts`, `InvoicesList.tsx`, `services/ServicesTable.tsx`, `Button`, `TableRow.tsx`, `ServiceCardBody.tsx`, `lucide-react`, `customers/helpers.ts`, `block/BlockTable.tsx`, `sales/ReceiptHeader.tsx`, `InvoiceDetails.tsx`, `utils.ts`, `react`, `useWarehouseStore`, `invoice/Table.tsx`, `SuggestInput.tsx`, `StockCard.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Direct slate/teal/emerald palette usage` and `Warm slate/gray remap and brand-* scale`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._