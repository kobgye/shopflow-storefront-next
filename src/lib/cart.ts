export interface CartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
}

export function addItem(items: CartItem[], item: CartItem): CartItem[] {
  const existing = items.find((i) => i.productId === item.productId);
  if (!existing) return [...items, item];
  return items.map((i) =>
    i.productId === item.productId ? { ...i, quantity: i.quantity + item.quantity } : i,
  );
}

export function setQuantity(items: CartItem[], productId: number, quantity: number): CartItem[] {
  if (quantity <= 0) return items.filter((i) => i.productId !== productId);
  return items.map((i) => (i.productId === productId ? { ...i, quantity } : i));
}

export function cartCount(items: CartItem[]): number {
  return items.reduce((s, i) => s + i.quantity, 0);
}

export function cartTotal(items: CartItem[]): number {
  return Math.round(items.reduce((s, i) => s + i.price * i.quantity, 0) * 100) / 100;
}

export const FREE_SHIPPING_THRESHOLD = 75;

export function shippingFee(items: CartItem[]): number {
  const total = cartTotal(items);
  return total === 0 || total >= FREE_SHIPPING_THRESHOLD ? 0 : 6.99;
}
