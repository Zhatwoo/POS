# POSystem notes

From reading the code on 2026-12-29. Nothing was run against Firebase.

Stack: Next.js 16, React 19, Tailwind 4, Firebase (Auth + Firestore). Currency shown as ₱.
Data is stored under `Company/{companyCode}/Account/{userId}/...`.

## Point of sale (`/sales`)
- Add items by barcode/SKU scan, name search, or tapping a product in a category tab
- Cart with quantity controls; blocks quantities above stock
- Checkout saves the transaction, deducts stock, downloads a `.txt` receipt
- Always records payment "Cash", customer "Walk-in Customer", cashier "System"

## Inventory (`/inventory`)
- Add, edit, delete products (barcode, supplier, purchase price, unit, reorder point, image URL)
- Stock in/out with reason and history; stock take; bulk percentage price change; CSV export

## Dashboard (`/dashboard`)
- Top items and categories, low stock, expiring within 30 days, recent transactions

## Transactions (`/transactions`)
- List, details, receipt download

## Reports (`/reports`)
- Daily sales, by item, by category, by cashier, VAT, Z-report, inventory valuation, low stock, profit margin; CSV export

## Settings and access
- Profile, store, tax, currency, receipt, printer, payment, barcode, system, backup, fiscal
- Company + username login; `/superadmin` creates company codes

## Gaps (left off the landing page)
- Refund, purchase order and reorder buttons on the dashboard are placeholders
- Checkout does not read Settings (tax, receipt text, payment methods)
- Card / mobile payment cannot be chosen at checkout
- VAT report stays empty: checkout never sets `vatIncluded` on items
- Sales by cashier shows only "System"

## Security issues (`firestore.rules`)
- `Company/{code}/Account/{id}` is `allow read: if true`: anyone can read names, usernames and login emails
- The admin email check is an unanchored pattern (`.*admin@posystem\.com.*`), so an email such as `xadmin@posystem.com` passes
- `users/{uid}` can be written by its owner, so a user can set their own `role: 'admin'`
