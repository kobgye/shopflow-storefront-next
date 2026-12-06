import Link from 'next/link';
import ProductCard from '../components/ProductCard';
import { CATEGORIES, getProducts } from '../lib/catalog';

export const revalidate = 60;

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.slice(0, 8);

  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-gradient-to-br from-sky-600 to-indigo-700 px-6 py-12 text-white md:px-10">
        <h1 className="max-w-xl text-3xl font-black leading-tight md:text-4xl">
          Quality gear for everyday life
        </h1>
        <p className="mt-3 max-w-lg text-white/85">
          Electronics, home essentials, fitness and accessories — curated products, honest prices,
          free shipping on orders over $75.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-lg bg-white px-5 py-2.5 font-semibold text-sky-700 hover:bg-sky-50"
        >
          Shop all products
        </Link>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">Shop by category</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              href={`/products?category=${c.id}`}
              className="rounded-2xl border border-slate-200 p-4 font-medium hover:border-sky-500 hover:text-sky-600 dark:border-slate-800"
            >
              {c.name}
              <span className="block text-sm font-normal text-slate-500">
                {products.filter((p) => p.categoryId === c.id).length} products
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Featured products</h2>
          <Link href="/products" className="text-sm font-medium text-sky-600 hover:underline">View all →</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
