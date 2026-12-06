import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AddToCartButton from '../../../components/AddToCartButton';
import { formatPrice } from '../../../components/ProductCard';
import ProductCard from '../../../components/ProductCard';
import { getProduct, getProducts, MOCK_PRODUCTS } from '../../../lib/catalog';

export const revalidate = 60;

export function generateStaticParams() {
  return MOCK_PRODUCTS.map((p) => ({ id: String(p.id) }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(Number(id));
  if (!product) return { title: 'Product not found' };
  return {
    title: product.name,
    description: product.description,
    openGraph: { title: product.name, description: product.description, type: 'website' },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(Number(id));
  if (!product) notFound();

  const related = (await getProducts())
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="space-y-10">
      <nav className="text-sm text-slate-500">
        <Link href="/products" className="hover:text-sky-600">Products</Link>
        {' / '}
        <Link href={`/products?category=${product.categoryId}`} className="hover:text-sky-600">
          {product.categoryName}
        </Link>
        {' / '}
        <span className="text-slate-800 dark:text-slate-200">{product.name}</span>
      </nav>

      <section className="grid gap-8 md:grid-cols-2">
        <div className="flex h-72 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-400 to-indigo-600 md:h-96">
          <span className="text-8xl font-black text-white/90">{product.name.charAt(0)}</span>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
            {product.categoryName} · {product.sku}
          </p>
          <h1 className="text-3xl font-bold leading-tight">{product.name}</h1>
          <p className="text-amber-500">
            {'★'.repeat(Math.round(product.rating))}
            <span className="ml-2 text-sm text-slate-500">{product.rating.toFixed(1)} / 5</span>
          </p>
          <p className="text-slate-600 dark:text-slate-300">{product.description}</p>
          <p className="text-3xl font-black">{formatPrice(product.price)}</p>
          <p className="text-sm text-slate-500">
            Free shipping over $75 · 30-day returns · 2-year warranty
          </p>
          <AddToCartButton product={product} />
        </div>
      </section>

      {related.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-bold">You may also like</h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
