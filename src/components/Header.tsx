'use client';

import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { cartCount } from '../lib/cart';

export default function Header() {
  const { items } = useCart();
  const count = cartCount(items);
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600 text-white">S</span>
          ShopFlow
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium">
          <Link href="/products" className="hover:text-sky-600">Shop</Link>
          <Link href="/products?category=1" className="hidden hover:text-sky-600 sm:block">Electronics</Link>
          <Link href="/products?category=3" className="hidden hover:text-sky-600 sm:block">Fitness</Link>
          <Link href="/cart" className="relative rounded-lg bg-slate-900 px-3 py-1.5 text-white dark:bg-white dark:text-slate-900">
            Cart
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-600 px-1 text-xs text-white">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}
