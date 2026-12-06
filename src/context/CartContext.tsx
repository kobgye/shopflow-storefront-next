'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { addItem as add, setQuantity as setQty, type CartItem } from '../lib/cart';

interface CartContextValue {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  setQuantity: (productId: number, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue>({ items: [], addItem: () => {}, setQuantity: () => {}, clear: () => {} });

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem('sf_cart');
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('sf_cart', JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((item: CartItem) => setItems((prev) => add(prev, item)), []);
  const setQuantity = useCallback(
    (productId: number, quantity: number) => setItems((prev) => setQty(prev, productId, quantity)),
    [],
  );
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(() => ({ items, addItem, setQuantity, clear }), [items, addItem, setQuantity, clear]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  return useContext(CartContext);
}
