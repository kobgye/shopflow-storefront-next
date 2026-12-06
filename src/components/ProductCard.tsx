import Link from 'next/link';
import type { Product } from '../lib/catalog';
import AddToCartButton from './AddToCartButton';

const GRADIENTS = [
  'from-sky-400 to-indigo-500',
  'from-emerald-400 to-teal-600',
  'from-amber-400 to-orange-600',
  'from-rose-400 to-pink-600',
  'from-violet-400 to-purple-600',
  'from-cyan-400 to-sky-600',
];

export function formatPrice(n: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
}

export default function ProductCard({ product }: { product: Product }) {
  const gradient = GRADIENTS[product.id % GRADIENTS.length];
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <Link href={`/products/${product.id}`} aria-label={product.name}>
        <div className={`flex h-40 items-center justify-center bg-gradient-to-br ${gradient}`}>
          <span className="text-5xl font-black text-white/90">{product.name.charAt(0)}</span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{product.categoryName}</p>
        <Link href={`/products/${product.id}`} className="font-semibold leading-snug hover:text-sky-600">
          {product.name}
        </Link>
        <p className="text-sm text-amber-500" aria-label={`Rated ${product.rating.toFixed(1)} of 5`}>
          {'★'.repeat(Math.round(product.rating))}
          <span className="ml-1 text-xs text-slate-500">{product.rating.toFixed(1)}</span>
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-bold">{formatPrice(product.price)}</span>
          <AddToCartButton product={product} compact />
        </div>
      </div>
    </article>
  );
}
