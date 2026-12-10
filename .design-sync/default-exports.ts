// Re-exports components that design-sync's synthesized entry can't reach.
//
// The converter builds its bundle entry as `export * from "<file>"` per
// source file. That loses two kinds of component, so this module re-exports
// them by name (wired in via `extraEntries` in .design-sync/config.json):
//
// 1. Default exports - `export *` skips them entirely.
// 2. Named exports defined in more than one file (AdditionalNote) - when two
//    `export *` lines provide the same name, JavaScript drops that name.
//
// Names that collide across folders (Header, Body, Row, InvoiceSection,
// TableFooter, AdditionalNote) are folder-qualified so the design agent can
// tell them apart; the bare names are excluded in `componentSrcMap`.
// Add a line here when a new default-exported component is created.

// App shell
export { default as AppHeader } from '../app/components/header';
export { default as PageHeader } from '../app/components/ui/PageHeader';
export { default as PersianCalendar } from '../app/components/PersianCalendar';

// Customers
export { default as CustomerForm } from '../app/components/customers/CustomerForm';
export { default as CustomersList } from '../app/components/customers/CustomersList';
export { default as BankSection } from '../app/components/customers/form/BankSection';
export { default as ContactSection } from '../app/components/customers/form/ContactSection';
export { default as IdentitySection } from '../app/components/customers/form/IdentitySection';
export { default as StatusSection } from '../app/components/customers/form/StatusSection';

// Invoice
export { default as InvoiceBody } from '../app/components/invoice/index';
export { default as ExplanationCard } from '../app/components/invoice/ExplanaitionCard';
export { default as InvoiceInfo } from '../app/components/invoice/InvoiceInfo';
export { default as InvoiceItemsCard } from '../app/components/invoice/InvoiceItemCards';
export { default as AddRowFooter } from '../app/components/invoice/AddRowFooter';
export { default as InvoiceSummary } from '../app/components/invoice/InvoiceSummary';
export { default as InvoiceTable } from '../app/components/invoice/Table';
export { default as InvoiceTableRow } from '../app/components/invoice/TableRow';
export { default as PersianDatePicker } from '../app/components/invoice/PersianDatePicker.client';
export { default as PersianNumericInput } from '../app/components/invoice/PersianNumericInput';
export { default as DateInput } from '../app/components/invoice/DateInput';
export { default as StoneCodeInput } from '../app/components/invoice/StoneCodeInput';
export { default as StoneTypeInput } from '../app/components/invoice/StoneTypeInput';
export { default as SuggestInput } from '../app/components/invoice/SuggestInput';
export { default as BuyerInput } from '../app/components/invoice/BuyerInput';
export { default as NationalIdInput } from '../app/components/invoice/NationalIdInput';
export { default as InvoiceServices } from '../app/components/invoice/services/InvoiceServices';
export { default as ServiceRow } from '../app/components/invoice/services/ServiceRow';
export { default as ServicesTable } from '../app/components/invoice/services/ServicesTable';
export { default as ServiceTypeInput } from '../app/components/invoice/services/ServiceTypeInput';
export { default as BlockInvoiceTable } from '../app/components/invoice/block/BlockTable';
export { default as BlockInvoiceTableRow } from '../app/components/invoice/block/BlockTableRow';
export { default as InvoiceRowCard } from '../app/components/invoice/row-cards/RowCard';
export { default as InvoiceRowCardList } from '../app/components/invoice/row-cards/RowCardList';
export { default as InvoiceRowCardTotals } from '../app/components/invoice/row-cards/RowCardTotals';
export { default as RowCardIdentityField } from '../app/components/invoice/row-cards/IdentityField';
export { default as RowCardIdentityFrame } from '../app/components/invoice/row-cards/IdentityFrame';
export { default as RowCardNumberField } from '../app/components/invoice/row-cards/NumberField';
export { default as RowCardPriceStrip } from '../app/components/invoice/row-cards/PriceStrip';
export { default as StoneRowCards } from '../app/components/invoice/row-cards/StoneRowCards';
export { default as StoneCardBody } from '../app/components/invoice/row-cards/StoneCardBody';
export { default as BlockRowCards } from '../app/components/invoice/row-cards/BlockRowCards';
export { default as BlockCardBody } from '../app/components/invoice/row-cards/BlockCardBody';
export { default as SavedRowCards } from '../app/components/invoice/row-cards/SavedRowCards';
export { default as ServiceRowCards } from '../app/components/invoice/row-cards/ServiceRowCards';
export { default as ServiceCardBody } from '../app/components/invoice/row-cards/ServiceCardBody';
export { default as SavedServiceCards } from '../app/components/invoice/row-cards/SavedServiceCards';
export { default as InvoiceActions } from '../app/components/invoice/InvoiceActions';

// Invoice list
export { default as InvoicesList } from '../app/components/invoices/InvoicesList';
export { default as DateRangePicker } from '../app/components/data-table/DateRangePicker.client';
export { default as InvoiceDetails } from '../app/components/invoices/InvoiceDetails';
export { default as InvoiceEditor } from '../app/components/invoices/InvoiceEditor';
export { default as InvoiceViewHeader } from '../app/components/invoices/InvoiceViewHeader';
export { default as InvoiceDetailsTable } from '../app/components/invoices/details/DetailsTable';

// Receipt issue
export { default as ReceiptIssueInvoiceSection } from '../app/components/receipt_issue/sections/InvoiceSection';
export { default as ReceiptIssueBlockInvoiceSection } from '../app/components/receipt_issue/sections/BlockInvoiceSection';
export { default as ReceiptIssueInvoicesSection } from '../app/components/receipt_issue/sections/InvoicesSection';
export { default as PlaceholderSection } from '../app/components/receipt_issue/sections/PlaceholderSection';

// Receipts: delivery
export { AdditionalNote as DeliveryAdditionalNote } from '../app/components/receipts/delivery/AdditionalNote';
export { default as DeliveryReceipt } from '../app/components/receipts/delivery/index';
export { default as InfoBox } from '../app/components/receipts/delivery/InfoBox';
export { default as ReceiptHeader } from '../app/components/receipts/delivery/ReceiptHeader';
export { default as ReceiptPage } from '../app/components/receipts/delivery/receipt';
export { default as ReceiptTable } from '../app/components/receipts/delivery/Table';
export { default as BlockDeliveryTable } from '../app/components/receipts/delivery/BlockTable';

// Receipts: dialogs
export { default as ReceiptOutputDialog } from '../app/components/receipts/dialogs/receiptOutputDialog';

// Receipts: request
export { default as RequestProduct } from '../app/components/receipts/request/index';
export { default as CustomerInfoBox } from '../app/components/receipts/request/CustomerInfoBox';
export { default as RequestReceiptHeader } from '../app/components/receipts/request/ReceiptHeader';
export { default as RequestReceiptPage } from '../app/components/receipts/request/RequestReceiptPage';
export { default as LowerTable } from '../app/components/receipts/request/LowerTable/Table';
export { default as RequestLowerTableBody } from '../app/components/receipts/request/LowerTable/Body';
export { default as RequestLowerTableHeader } from '../app/components/receipts/request/LowerTable/Header';
export { default as RequestLowerTableRow } from '../app/components/receipts/request/LowerTable/Row';
export { default as UpperTable } from '../app/components/receipts/request/UpperTable/Table';
export { default as RequestUpperTableBody } from '../app/components/receipts/request/UpperTable/Body';
export { default as RequestUpperTableHeader } from '../app/components/receipts/request/UpperTable/Header';
export { default as RequestUpperTableRow } from '../app/components/receipts/request/UpperTable/Row';

// Receipts: sales
export { AdditionalNote as SalesAdditionalNote } from '../app/components/receipts/sales/AdditionalNote';
export { default as SalesInvoice } from '../app/components/receipts/sales/index';
export { default as SalesInfoBox } from '../app/components/receipts/sales/InfoBox';
export { default as SalesNote } from '../app/components/receipts/sales/Note';
export { default as PriceBox } from '../app/components/receipts/sales/PriceBox';
export { default as SalesReceiptHeader } from '../app/components/receipts/sales/ReceiptHeader';
export { default as SalesReceiptsPage } from '../app/components/receipts/sales/SalesReceiptPage';
export { default as SalesServicesTable } from '../app/components/receipts/sales/ServicesTable';
export { default as SalesSignature } from '../app/components/receipts/sales/Signature';
export { default as SalesTable } from '../app/components/receipts/sales/Table';
export { default as BlockSalesTable } from '../app/components/receipts/sales/BlockTable';
export { default as SalesTableBody } from '../app/components/receipts/sales/TableBody';
export { default as SalesTableFooter } from '../app/components/receipts/sales/Footer';
export { default as SalesTableHeader } from '../app/components/receipts/sales/TableHeader';

// Settings
export { default as SettingsSidebar } from '../app/components/settings/Tablist/index';
export { default as SettingsMobileTablist } from '../app/components/settings/Tablist/mobile';
export { default as CompanySection } from '../app/components/settings/sections/company/CompanySection';
export { default as ContactInfo } from '../app/components/settings/sections/company/ContactInfo';
export { default as IdentityInput } from '../app/components/settings/sections/company/IdentityInput';
export { default as LogoHandler } from '../app/components/settings/sections/company/LogoHandler';
export { default as SettingsInvoiceSection } from '../app/components/settings/sections/invoice/InvoiceSection';
export { default as StampUploader } from '../app/components/settings/sections/invoice/StampUploader';
export { default as NumberingSection } from '../app/components/settings/sections/numbering-section/NumberingSection';
export { default as OpeningSection } from '../app/components/settings/sections/opening/OpeningSection';
export { default as OpeningHeader } from '../app/components/settings/sections/opening/OpeningHeader';
export { default as OpeningMoneyCard } from '../app/components/settings/sections/opening/OpeningMoneyCard';
export { default as OpeningPeopleCard } from '../app/components/settings/sections/opening/OpeningPeopleCard';
export { default as OpeningPersonLine } from '../app/components/settings/sections/opening/PersonLine';
export { default as OpeningStockCard } from '../app/components/settings/sections/opening/OpeningStockCard';
export { default as OpeningStockLine } from '../app/components/settings/sections/opening/StockLine';
export { default as OpeningChequesCard } from '../app/components/settings/sections/opening/OpeningChequesCard';
export { default as OpeningChequeLine } from '../app/components/settings/sections/opening/ChequeLine';
export { default as OpeningSummary } from '../app/components/settings/sections/opening/OpeningSummary';

// Warehouse
export { default as BlockWarehouseSection } from '../app/components/warehouse/BlockWarehouseSection';
export { default as FormField } from '../app/components/warehouse/FormField';
export { default as ItemDetails } from '../app/components/warehouse/ItemDetails';
export { default as ItemDialog } from '../app/components/warehouse/ItemDialog';
export { default as ItemsCard } from '../app/components/warehouse/ItemsCard';
export { default as MiscWarehouseSection } from '../app/components/warehouse/MiscWarehouseSection';
export { default as RawWarehouseSection } from '../app/components/warehouse/RawWarehouseSection';
export { default as StockCard } from '../app/components/warehouse/StockCard';
export { default as StoneItemDialog } from '../app/components/warehouse/StoneItemDialog';
export { default as MiscItemDialog } from '../app/components/warehouse/MiscItemDialog';
export { default as RawItemDialog } from '../app/components/warehouse/RawItemDialog';
export { default as StoneWarehouseSection } from '../app/components/warehouse/StoneWarehouseSection';
export { default as TransferDialog } from '../app/components/warehouse/TransferDialog';
export { default as WarehouseGate } from '../app/components/warehouse/WarehouseGate';

// Page tabs (the tab bar and animated sections of tabbed pages)
export { default as PageTabs } from '../app/components/page-tabs/PageTabs';
export { default as MobilePageTabs } from '../app/components/page-tabs/MobilePageTabs';
export { default as AnimatedSections } from '../app/components/page-tabs/AnimatedSections';

// Accounting (tabs not built yet show SectionPlaceholder)
export { default as AccountingSectionPlaceholder } from '../app/components/accounting/shared/SectionPlaceholder';
export { default as AccountingOverviewSection } from '../app/components/accounting/overview/OverviewSection';
export { default as AccountingPurchasesSection } from '../app/components/accounting/purchases/PurchasesSection';
export { default as AccountingPurchasesList } from '../app/components/accounting/purchases/PurchasesList';
export { default as AccountingFormCard } from '../app/components/accounting/shared/FormCard';
export { default as AccountingFormField } from '../app/components/accounting/shared/FormField';
export { default as AccountingAccountSelect } from '../app/components/accounting/shared/AccountSelect';
export { default as AccountingPersonPicker } from '../app/components/accounting/shared/PersonPicker';
export { default as PurchaseEditor } from '../app/components/accounting/purchases/editor/PurchaseEditor';
export { default as PurchaseKindSwitch } from '../app/components/accounting/purchases/editor/PurchaseKindSwitch';
export { default as PurchaseHeaderCard } from '../app/components/accounting/purchases/editor/PurchaseHeaderCard';
export { default as PurchaseWarehouseField } from '../app/components/accounting/purchases/editor/WarehouseField';
export { default as PurchaseLinesCard } from '../app/components/accounting/purchases/editor/PurchaseLinesCard';
export { default as PurchaseCategorySelect } from '../app/components/accounting/purchases/editor/CategorySelect';
export { default as PurchaseConsumptionFields } from '../app/components/accounting/purchases/editor/ConsumptionFields';
export { default as PurchaseExpenseRow } from '../app/components/accounting/purchases/editor/lines/ExpenseRow';
export { default as PurchaseExpenseLines } from '../app/components/accounting/purchases/editor/lines/ExpenseLines';
export { default as PurchaseStockPicker } from '../app/components/accounting/purchases/editor/lines/StockPicker';
export { default as PurchaseStoneLines } from '../app/components/accounting/purchases/editor/lines/StoneLines';
export { default as PurchaseStoneRow } from '../app/components/accounting/purchases/editor/lines/StoneRow';
export { default as PurchaseBlockLines } from '../app/components/accounting/purchases/editor/lines/BlockLines';
export { default as PurchaseBlockRow } from '../app/components/accounting/purchases/editor/lines/BlockRow';
export { default as PurchaseGoodsLines } from '../app/components/accounting/purchases/editor/lines/GoodsLines';
export { default as PurchaseGoodsRow } from '../app/components/accounting/purchases/editor/lines/GoodsRow';
export { default as PurchaseCostsCard } from '../app/components/accounting/purchases/editor/CostsCard';
export { default as PurchaseSettlementCard } from '../app/components/accounting/purchases/editor/SettlementCard';
export { default as PurchaseTotalBar } from '../app/components/accounting/purchases/editor/PurchaseTotalBar';
export { default as PurchaseStoneCards } from '../app/components/accounting/purchases/cards/StoneCards';
export { default as PurchaseBlockCards } from '../app/components/accounting/purchases/cards/BlockCards';
export { default as PurchaseGoodsCards } from '../app/components/accounting/purchases/cards/GoodsCards';
export { default as PurchaseExpenseCards } from '../app/components/accounting/purchases/cards/ExpenseCards';
export { default as PurchaseView } from '../app/components/accounting/purchases/view/PurchaseView';
export { default as PurchaseViewLines } from '../app/components/accounting/purchases/view/ViewLines';
export { default as PurchaseConsumptionDetails } from '../app/components/accounting/purchases/view/ConsumptionDetails';
export { default as PurchaseConsumptionSummary } from '../app/components/accounting/purchases/view/ConsumptionSummary';

// Record view (the top bar and fields of a record opened from a list)
export { default as ViewHeader } from '../app/components/record-view/ViewHeader';
export { default as ViewField } from '../app/components/record-view/ViewField';
export { default as SummaryRow } from '../app/components/record-view/SummaryRow';
export { default as AccountingMoneySection } from '../app/components/accounting/money/MoneySection';
export { default as AccountingChequesSection } from '../app/components/accounting/cheques/ChequesSection';
export { default as AccountingTreasurySection } from '../app/components/accounting/treasury/TreasurySection';
export { default as AccountingFormDialog } from '../app/components/accounting/shared/FormDialog';
export { default as TreasuryAccountsPanel } from '../app/components/accounting/treasury/AccountsPanel';
export { default as TreasuryAccountCard } from '../app/components/accounting/treasury/AccountCard';
export { default as TreasuryAccountStatement } from '../app/components/accounting/treasury/AccountStatement';
export { default as TreasuryAccountDialog } from '../app/components/accounting/treasury/AccountDialog';
export { default as TreasuryAccountFields } from '../app/components/accounting/treasury/AccountFields';
export { default as TreasuryTransferDialog } from '../app/components/accounting/treasury/TransferDialog';
export { default as AccountingMoneyAmount } from '../app/components/accounting/shared/MoneyAmount';
export { default as AccountingStatTile } from '../app/components/accounting/shared/StatTile';
export { default as MoneyList } from '../app/components/accounting/money/MoneyList';
export { default as MoneyTiles } from '../app/components/accounting/money/MoneyTiles';
export { default as MoneyNewDocButtons } from '../app/components/accounting/money/NewDocButtons';
export { default as MoneyDialog } from '../app/components/accounting/money/MoneyDialog';
export { default as MoneyInstrumentCard } from '../app/components/accounting/money/dialog/InstrumentCard';
export { default as MoneyInstrumentList } from '../app/components/accounting/money/dialog/InstrumentList';
export { default as MoneyAllocationList } from '../app/components/accounting/money/dialog/AllocationList';
export { default as MoneySummary } from '../app/components/accounting/money/dialog/MoneySummary';
export { default as MoneyPersonBalance } from '../app/components/accounting/money/dialog/PersonBalance';
export { default as MoneySettlementList } from '../app/components/accounting/money/SettlementList';
export { default as AccountingBankInput } from '../app/components/accounting/shared/BankInput';
export { default as MoneyChequeFields } from '../app/components/accounting/money/dialog/ChequeFields';
export { default as MoneyChequePicker } from '../app/components/accounting/money/dialog/ChequePicker';
export { default as MoneyChequeSummary } from '../app/components/accounting/money/dialog/ChequeSummary';
export { default as ChequesList } from '../app/components/accounting/cheques/ChequesList';
export { default as ChequeDialog } from '../app/components/accounting/cheques/ChequeDialog';
export { default as ChequeFacts } from '../app/components/accounting/cheques/ChequeFacts';
export { default as ChequeTimeline } from '../app/components/accounting/cheques/ChequeTimeline';
export { default as ChequeActions } from '../app/components/accounting/cheques/ChequeActions';
export { default as ChequeMoveForm } from '../app/components/accounting/cheques/ChequeMoveForm';
export { default as OverviewKpiTiles } from '../app/components/accounting/overview/KpiTiles';
export { default as OverviewQuickActions } from '../app/components/accounting/overview/QuickActions';
export { default as OverviewDueCheques } from '../app/components/accounting/overview/DueCheques';
export { default as OverviewDueChequeRow } from '../app/components/accounting/overview/DueChequeRow';
export { default as OverviewMoneyFlow } from '../app/components/accounting/overview/MoneyFlow';
export { default as OverviewMonthBars } from '../app/components/accounting/overview/MonthBars';
export { default as OverviewMonthChart } from '../app/components/accounting/overview/MonthChart.client';
export { default as OverviewRecentDocs } from '../app/components/accounting/overview/RecentDocs';

// Data table
export { default as DataTable } from '../app/components/data-table/DataTable';
export { default as DataTableFooter } from '../app/components/data-table/DataTableFooter';
export { default as DataTableRow } from '../app/components/data-table/DataTableRow';
export { default as DataTableCard } from '../app/components/data-table/DataTableCard';
export { default as TablePagination } from '../app/components/data-table/TablePagination';
export { default as ListHeader } from '../app/components/data-table/ListHeader';
export { default as FilterSheet } from '../app/components/data-table/FilterSheet';
export { default as ListEmpty } from '../app/components/data-table/ListEmpty';

// Floating table (desktop invoice tables, saved invoices and lists)
export { default as FloatingTable } from '../app/components/floating-table/FloatingTable';
export { default as FloatingHeader } from '../app/components/floating-table/FloatingHeader';
export { default as FloatingRow } from '../app/components/floating-table/FloatingRow';
export { default as NumberCell } from '../app/components/floating-table/NumberCell';
export { default as DeleteCell } from '../app/components/floating-table/DeleteCell';
export { default as TotalBar } from '../app/components/floating-table/TotalBar';
export { default as RowCountBadge } from '../app/components/floating-table/RowCountBadge';
export { default as InvoiceTableCard } from '../app/components/floating-table/InvoiceTableCard';
