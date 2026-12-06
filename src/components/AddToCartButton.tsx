'use client';

import { useState } from 'react';
import { useCart } from '../context/CartContext';
import type { Product } from '../lib/catalog';

export default function AddToCartButton({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const onClick = () => {
    addItem({ productId: product.id, name: product.name, price: product.price, quantity: 1 });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <button
      onClick={onClick}
      className={`rounded-lg font-medium text-white transition ${
        added ? 'bg-emerald-600' : 'bg-sky-600 hover:bg-sky-700'
      } ${compact ? 'px-3 py-1.5 text-sm' : 'px-5 py-2.5'}`}
    >
      {added ? '✓ Added' : 'Add to cart'}
    </button>
  );
}
