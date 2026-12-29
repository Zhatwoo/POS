'use client';

import { useState } from 'react';

// Sample products for the demo only; nothing here touches Firebase.
const PRODUCTS = [
  { id: 'rice', name: 'Rice 1 kg', price: 58, stock: 20 },
  { id: 'coffee', name: '3-in-1 coffee', price: 12, stock: 48 },
  { id: 'sardines', name: 'Sardines', price: 27, stock: 15 },
  { id: 'soda', name: 'Soda 1.5 L', price: 85, stock: 6 },
  { id: 'soap', name: 'Bath soap', price: 34, stock: 3 },
  { id: 'noodles', name: 'Instant noodles', price: 16, stock: 30 },
];

const START = { cart: { rice: 2, coffee: 3, sardines: 1 }, sold: {}, receipt: null };

const peso = (n) => `₱${n.toLocaleString('en-PH')}`;
const onHand = (s, p) => p.stock - (s.sold[p.id] || 0);

const add = (p) => (s) => {
  const qty = s.cart[p.id] || 0;
  return qty < onHand(s, p) ? { ...s, cart: { ...s.cart, [p.id]: qty + 1 }, receipt: null } : s;
};

const checkOut = (s) => {
  if (Object.keys(s.cart).length === 0) return s;
  const sold = { ...s.sold };
  for (const id in s.cart) sold[id] = (sold[id] || 0) + s.cart[id];
  return { cart: {}, sold, receipt: s.cart };
};

export default function CounterDemo() {
  const [sale, setSale] = useState(START);
  const { cart, sold, receipt } = sale;
  const shown = receipt || cart;
  const lines = PRODUCTS.filter((p) => shown[p.id]);
  const total = lines.reduce((sum, p) => sum + p.price * shown[p.id], 0);
  const cartEmpty = Object.keys(cart).length === 0;
  const canRestock = cartEmpty && Object.keys(sold).length > 0;

  // Buttons use aria-disabled, not disabled, so keyboard focus is not lost mid-sale.
  return (
    <section
      aria-label="Try a sale"
      className="grid gap-3 rounded-[2rem] bg-pos-ink p-3 text-left shadow-[0_24px_48px_-12px_rgba(0,0,0,0.3)] md:grid-cols-[1.6fr_1fr] md:p-5"
    >
      <div className="flex flex-col">
        <p className="px-1 pb-3 text-zinc-300">Tap products, then check out and watch the stock.</p>
        <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3">
          {PRODUCTS.map((p) => {
            const stock = onHand(sale, p);
            const inCart = cart[p.id] || 0;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSale(add(p))}
                aria-disabled={inCart === stock}
                className="relative flex min-h-30 cursor-pointer flex-col justify-between rounded-2xl bg-pos-tile p-4 text-left text-white transition duration-150 ease-out active:scale-[0.97] motion-reduce:active:scale-100 hover:bg-pos-tile-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pos-sun active:bg-pos-blue aria-disabled:cursor-not-allowed aria-disabled:bg-pos-tile-off aria-disabled:text-zinc-300"
              >
                <span className="font-medium">
                  {p.name}
                  {inCart > 0 && (
                    <span className="absolute -right-1.5 -top-1.5 rounded-full bg-pos-sun px-2.5 py-0.5 text-sm font-semibold tabular-nums text-pos-ink">
                      {inCart}
                      <span className="sr-only"> in cart</span>
                    </span>
                  )}
                </span>
                <span className="mt-3 flex w-full flex-wrap items-baseline justify-between gap-x-2 text-sm tabular-nums text-zinc-300">
                  <span className="rounded bg-white px-2 font-[family-name:var(--font-display)] text-xl font-black text-pos-ink">
                    {peso(p.price)}
                  </span>
                  {/* A new key replays the count-down each time stock changes. */}
                  <span
                    key={stock}
                    className="text-base font-medium text-white transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] starting:-translate-y-3 starting:text-pos-sun motion-reduce:transition-colors motion-reduce:starting:translate-y-0"
                  >
                    {stock === 0 ? 'Sold out' : `${stock} left`}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col rounded-2xl bg-white p-5 text-sm text-pos-ink">
        <div
          key={receipt ? 'receipt' : 'cart'}
          className={`flex flex-1 flex-col ${
            receipt
              ? '[clip-path:inset(0)] transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] starting:[clip-path:inset(0_0_100%_0)] motion-reduce:transition-none'
              : ''
          }`}
        >
          <p className="text-base font-semibold">{receipt ? 'Sample receipt' : 'Current sale'}</p>
          {/* Tall enough for all six products, so the page never jumps. */}
          <ul className="mt-3 min-h-52 flex-1 space-y-1.5 border-t border-dashed border-pos-ink/30 pt-3">
            {lines.length === 0 && <li className="text-pos-muted">Tap a product to ring it up.</li>}
            {lines.map((p) => (
              <li key={p.id} className="flex justify-between gap-4 tabular-nums">
                <span>
                  {shown[p.id]} × {p.name}
                </span>
                <span>{peso(p.price * shown[p.id])}</span>
              </li>
            ))}
            {receipt && <li className="pt-3 text-center text-pos-muted">Thank you, come again.</li>}
          </ul>
        </div>
        <div role="status" className="border-t border-dashed border-pos-ink/30 pt-3">
          <p className="flex justify-between text-xl font-semibold tabular-nums">
            <span>Total</span> <span>{peso(total)}</span>
          </p>
          <p className="min-h-5 text-pos-blue">{receipt && 'Sale saved. Stock updated.'}</p>
        </div>
        <button
          type="button"
          onClick={() => setSale(checkOut)}
          aria-disabled={cartEmpty}
          className="mt-3 min-h-12 cursor-pointer rounded-xl bg-pos-blue text-base font-semibold text-white transition-colors hover:bg-pos-blue-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pos-blue active:bg-pos-blue-active aria-disabled:cursor-default aria-disabled:bg-pos-shelf aria-disabled:text-pos-muted"
        >
          Check out
        </button>
        <button
          type="button"
          onClick={() => setSale((s) => (canRestock ? { ...START, cart: {} } : { ...s, cart: {} }))}
          aria-disabled={cartEmpty && !canRestock}
          className="mt-1 min-h-11 cursor-pointer rounded-xl font-medium hover:bg-pos-shelf-light focus-visible:outline-2 focus-visible:outline-pos-blue active:bg-pos-shelf aria-disabled:cursor-default aria-disabled:text-pos-muted aria-disabled:hover:bg-transparent"
        >
          {canRestock ? 'Restock the shelf' : 'Clear sale'}
        </button>
      </div>
    </section>
  );
}
