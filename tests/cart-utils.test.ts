import { describe, it, expect } from 'vitest';
import {
  calculateSubtotal,
  calculateTotal,
  formatPrice,
  getCartItemCount,
} from '@/lib/cart-utils';
import { products } from '@/data/products';
import type { CartItem } from '@/types';

describe('Cart Calculations & Utilities', () => {
  const sampleItems: CartItem[] = [
    { product: products[0], quantity: 2 }, // e.g. 299 * 2 = 598
    { product: products[1], quantity: 1 }, // e.g. 249 * 1 = 249
  ];

  it('calculates total item count accurately', () => {
    expect(getCartItemCount([])).toBe(0);
    expect(getCartItemCount(sampleItems)).toBe(3);
  });

  it('calculates subtotal accurately across multiple items', () => {
    const expectedSubtotal = products[0].price * 2 + products[1].price * 1;
    expect(calculateSubtotal(sampleItems)).toBe(expectedSubtotal);
  });

  it('calculates final total with delivery charge', () => {
    const subtotal = 847;
    const delivery = 130;
    expect(calculateTotal(subtotal, delivery)).toBe(977);
  });

  it('formats Indian currency with symbol and comma groupings', () => {
    const formatted = formatPrice(1250);
    expect(formatted).toContain('1,250');
    expect(formatted).toContain('₹');
  });

  it('handles zero values cleanly', () => {
    expect(calculateSubtotal([])).toBe(0);
    expect(calculateTotal(0, 0)).toBe(0);
  });
});
