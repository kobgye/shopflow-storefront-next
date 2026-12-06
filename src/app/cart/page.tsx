'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { cartTotal, FREE_SHIPPING_THRESHOLD, shippingFee } from '../../lib/cart';
import { formatPrice } from '../../components/ProductCard';

export default function CartPage() {
  const { items, setQuantity, clear } = useCart();
  const [ordered, setOrdered] = useState(false);
  const subtotal = cartTotal(items);
  const shipping = shippingFee(items);
  const missing = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  if (ordered) {
    return (
      <div className="mx-auto max-w-md space-y-4 py-10 text-center">
        <p className="text-5xl">✓</p>
        <h1 className="text-2xl font-bold">Order placed (demo)</h1>
        <p className="text-slate-500">
          This demo storefront keeps the cart client-side. Connect a ShopFlow API and swap the
          checkout button for a POST to <code>/api/orders</code> to take real orders.
        </p>
        <Link href="/products" className="inline-block rounded-lg bg-sky-600 px-5 py-2.5 font-medium text-white">
          Continue shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md space-y-4 py-10 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="text-slate-500">Browse the catalog and add something you like.</p>
        <Link href="/products" className="inline-block rounded-lg bg-sky-600 px-5 py-2.5 font-medium text-white">
          Shop products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_320px]">
      <section>
        <h1 className="mb-4 text-2xl font-bold">Your cart</h1>
        <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 dark:divide-slate-800 dark:border-slate-800">
          {items.map((i) => (
            <li key={i.productId} className="flex items-center justify-between gap-3 p-4">
              <div>
                <Link href={`/products/${i.productId}`} className="font-medium hover:text-sky-600">{i.name}</Link>
                <p className="text-sm text-slate-500">{formatPrice(i.price)} each</p>
              </div>
              <div className="flex items-center gap-2">
                <button aria-label="Decrease" className="h-8 w-8 rounded-lg border border-slate-300 dark:border-slate-700" onClick={() => setQuantity(i.productId, i.quantity - 1)}>−</button>
                <span className="w-6 text-center">{i.quantity}</span>
                <button aria-label="Increase" className="h-8 w-8 rounded-lg border border-slate-300 dark:border-slate-700" onClick={() => setQuantity(i.productId, i.quantity + 1)}>+</button>
              </div>
              <span className="w-20 text-right font-semibold">{formatPrice(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <button onClick={clear} className="mt-3 text-sm text-rose-600 hover:underline">Clear cart</button>
      </section>

      <aside className="h-fit rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
        <h2 className="mb-3 font-bold">Order summary</h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
          <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd></div>
          <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold dark:border-slate-800">
            <dt>Total</dt><dd>{formatPrice(subtotal + shipping)}</dd>
          </div>
        </dl>
        {missing > 0 && (
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:bg-amber-900/30 dark:text-amber-200">
            Add {formatPrice(missing)} more for free shipping.
          </p>
        )}
        <button
          onClick={() => { setOrdered(true); clear(); }}
          className="mt-4 w-full rounded-lg bg-sky-600 py-2.5 font-semibold text-white hover:bg-sky-700"
        >
          Checkout (demo)
        </button>
      </aside>
    </div>
  );
}
