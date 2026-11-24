import { describe, it, expect } from 'vitest';
import { products } from '@/data/products';

describe('Product Catalog Integrity', () => {
  it('should contain a maximum of 10 products as per requirements', () => {
    expect(products.length).toBeLessThanOrEqual(10);
    expect(products.length).toBe(10);
  });

  it('every product must have valid pricing, weight, and inStock status', () => {
    products.forEach((product) => {
      expect(product.id).toBeDefined();
      expect(product.name).toBeTruthy();
      expect(product.slug).toBeTruthy();
      expect(product.price).toBeGreaterThan(0);
      expect(product.weight).toMatch(/\d+g/);
      expect(product.inStock).toBe(true);
      expect(product.maxQuantity).toBeGreaterThan(0);
      expect(product.image).toMatch(/^\/images\/products\//);
    });
  });

  it('all product IDs and slugs must be unique', () => {
    const ids = products.map((p) => p.id);
    const slugs = products.map((p) => p.slug);

    expect(new Set(ids).size).toBe(products.length);
    expect(new Set(slugs).size).toBe(products.length);
  });

  it('contains classic required Indian varieties', () => {
    const names = products.map((p) => p.name.toLowerCase());
    expect(names.some((n) => n.includes('mango') || n.includes('aam'))).toBe(true);
    expect(names.some((n) => n.includes('lemon') || n.includes('nimbu'))).toBe(true);
    expect(names.some((n) => n.includes('garlic') || n.includes('lahsun'))).toBe(true);
    expect(names.some((n) => n.includes('chilli') || n.includes('mirch'))).toBe(true);
  });
});
