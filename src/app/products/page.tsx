import Link from 'next/link';
import ProductCard from '../../components/ProductCard';
import { CATEGORIES, getProducts } from '../../lib/catalog';

export const revalidate = 60;

interface Props {
  searchParams: Promise<{ category?: string; q?: string }>;
}

export default async function ProductsPage({ searchParams }: Props) {
  const { category, q } = await searchParams;
  const all = await getProducts();
  const categoryId = category ? Number(category) : null;

  let items = all;
  if (categoryId) items = items.filter((p) => p.categoryId === categoryId);
  if (q) items = items.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));

  const activeCategory = CATEGORIES.find((c) => c.id === categoryId);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">{activeCategory ? activeCategory.name : 'All products'}</h1>
        <p className="text-sm text-slate-500">{items.length} product{items.length === 1 ? '' : 's'}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Link
          href="/products"
          className={`rounded-full px-3 py-1.5 text-sm ${!categoryId ? 'bg-sky-600 text-white' : 'border border-slate-300 dark:border-slate-700'}`}
        >
          All
        </Link>
        {CATEGORIES.map((c) => (
          <Link
            key={c.id}
            href={`/products?category=${c.id}`}
            className={`rounded-full px-3 py-1.5 text-sm ${categoryId === c.id ? 'bg-sky-600 text-white' : 'border border-slate-300 dark:border-slate-700'}`}
          >
            {c.name}
          </Link>
        ))}
        <form className="ml-auto" action="/products" method="get">
          {categoryId && <input type="hidden" name="category" value={categoryId} />}
          <input
            name="q"
            defaultValue={q ?? ''}
            placeholder="Search products…"
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
        </form>
      </div>

      {items.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500 dark:border-slate-700">
          No products match your filters.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
