# SwarnaERP — Jewellery ERP & Billing Management System (Prototype)

A complete, interactive, desktop-style Jewellery ERP prototype built with **HTML5, Bootstrap 5.3, CSS3, JavaScript, Bootstrap Icons, and Chart.js**, using LocalStorage persistence (`swarna_erp_data_v1`) so it works seamlessly both via `file://` and local web servers (Laragon / Apache / Nginx).

## Quick Start
1. Open `http://localhost/digiyog/jwelleryerp/prototype/index.php` in Laragon (or any PHP 8+ server).
2. All changes (new accounts, tags, invoices, purchases, karigar issues/receives, receipts/payments, settings) persist in `localStorage`.
3. Use **User Profile → Reset Demo Data** anytime to restore the initial sample records.

## Implemented Modules
- **Dashboard**: 10 live KPIs (Gold/Silver Sales, Purchase, Cash/Bank Balance, Customer/Karigar Outstanding, Gold/Silver Stock, Profit Estimate), Daily & Monthly Sales Charts, Stock Summary, Recent Transactions, Pending Karigar Receipts, Low Stock Alerts, Quick Voucher Shortcuts.
- **Account & Party Master**: Customer, Supplier, Wholesaler, Karigar, Bank, Cash, Expense, Income; duplicate name validation; full ledger with running Dr/Cr balance; opening balances.
- **Item & Product Master**: Item Master, Categories & HSN, Metals, Purity (24K/999 to 14K/585, Silver 999/925, PT 950), Stones, Labour Rules, HUID/Hallmark config.
- **Tagging & Barcode**: Unique Tag & Barcode generator, automatic Net Weight & MRP, live Barcode Label Preview, Bulk Tag Generation, Branch Transfer, Status Management (`In Stock`, `Sold`, `Issued to Karigar`, `Under Repair`, `Returned`, `Cancelled`).
- **Retail Sales & Billing**: Barcode/Tag scanner entry, manual entry, multi-item GST billing (`Net = Gross - Stone`, `Metal = Net × Rate`, `Line = Metal + Labour + Stone - Discount + GST`), multi-mode split payments (Cash/UPI/Bank/Card), Draft/Post, A4 Tax Invoice & 80mm Thermal Receipt Print Preview.
- **Purchase Management**: Bullion & ornament purchases, touch %, stone deduction, GST, Cash/Bank/Fine/Credit settlement.
- **Karigar & Wholesaler**: Issue to Karigar, Receive from Karigar (`Fine Metal = Net × Touch / 100`), Pending Job Work, Karigar Fine & Cash Ledger, Wholesaler Receipts.
- **Receipt & Payment**: Multi-mode Receipt & Payment vouchers (Cash, Bank, UPI, Cheque, Card, Fine Metal, Adjustment) with print preview.
- **Other Vouchers**: Sales Return, Purchase Return, Journal, Contra, Repair Issue/Receive, Customer Orders, Order Delivery, Stock Transfer, Opening Stock.
- **Inventory & Stock**: Gold/Silver/Item-wise Stock, Tag & Karigar Stock, Stock Movement Register, Live Stock Valuation.
- **Accounting & Ledger**: Day Book, Cash & Bank Book, Trial Balance, Profit & Loss & Balance Sheet, Outstanding Reports.
- **Reports Center**: 16 filterable reports with CSV export simulation and Print Preview.
- **Settings & Utilities**: Company Profile, Branches, Metal Rates, GST, Voucher Series, Users & Roles, JSON Backup & Restore.

## Keyboard Shortcuts
- `F2` or `Ctrl+K`: Focus Global Barcode / Tag Search
- `Alt+D`: Dashboard
- `Alt+S`: New Retail Sales Invoice
- `Alt+P`: New Purchase Voucher
- `Alt+T`: Tagging & Barcode Management
- `Alt+K`: Karigar Issue
- `Alt+R`: Receipt & Payment Vouchers
- `Alt+L`: Account & Party Master
- `?`: Keyboard Shortcuts Help
