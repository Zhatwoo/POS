# Product

<!-- impeccable:product-schema 1 -->

Sources: answers from the project owner on 2026-12-29, and a read of the code on the same date. Items marked (code) come from the code and were not tested against live Firebase.

## Platform

web

## Users

Sari-sari stores and mini groceries. The owner or a single attendant works the counter, serving customers while also keeping track of the stock. They use a phone often, not only a computer.

## Product Purpose

POSystem records sales at the counter, keeps the inventory current and reports the day's sales. It succeeds when a new attendant can start ringing up sales quickly.

## Positioning

Simple and quick to learn. This is the owner's main reason to choose POSystem over a notebook or another POS. It has not been measured, so do not attach a training time or a comparison figure to it.

## Operating Context

- Counter: add items by barcode or SKU, name search, or category tabs, then check out. (code)
- Stockroom: stock in and out with a reason and history, stock take, bulk price changes. (code)
- End of day: daily sales and Z-report. (code)
- Each account belongs to a company, and registering needs a company code created by a super admin. (code)

## Capabilities and Constraints

Working (code):
- Checkout saves the sale, deducts stock and downloads a `.txt` receipt. The cart blocks quantities above stock.
- Product records with barcode, supplier, purchase price, unit, reorder point and image URL.
- Dashboard with top items, low stock and items expiring within 30 days.
- Reports for daily sales, items, categories, inventory valuation, low stock and profit margin, with CSV export.
- Prices are shown in pesos (₱).

Do not present these as working (code):
- Card or mobile payment. Checkout always records cash.
- Tax and receipt settings. Checkout does not read them, and the VAT report stays empty.
- Sales by cashier. Every sale is recorded under "System".
- Refund, purchase order and reorder buttons on the dashboard. They are placeholders.

Undecided:
- Pricing, and whether stores can sign up without being given a company code.

## Brand Commitments

- The name is POSystem, and it is final.
- Interface and marketing text is in English.

## Evidence on Hand

- An interactive counter demo with sample products: `src/app/landingpage/CounterDemo.jsx`.
- None yet: customer names, testimonials, store counts, sales figures, product photos. Do not invent them.

## Product Principles

1. A first-time attendant should understand the next step without training.
2. Every screen must work well on a phone.
3. Use plain English and the words a small store uses.
4. Only claim what the system does today.
