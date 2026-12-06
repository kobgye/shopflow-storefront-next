import { describe, expect, it } from 'vitest';
import { addItem, cartCount, cartTotal, setQuantity, shippingFee } from './cart';

const a = { productId: 1, name: 'A', price: 10, quantity: 1 };
const b = { productId: 2, name: 'B', price: 25.5, quantity: 2 };

describe('cart math', () => {
  it('adds and merges items', () => {
    const items = addItem(addItem([], a), { ...a, quantity: 2 });
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(3);
  });
  it('counts and totals', () => {
    const items = [a, b];
    expect(cartCount(items)).toBe(3);
    expect(cartTotal(items)).toBe(61);
  });
  it('removes on zero quantity', () => {
    expect(setQuantity([a, b], 1, 0)).toHaveLength(1);
  });
  it('applies free shipping over the threshold', () => {
    expect(shippingFee([a])).toBe(6.99);
    expect(shippingFee([b, b, b])).toBe(0);
    expect(shippingFee([])).toBe(0);
  });
});
