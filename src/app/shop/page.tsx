'use client';

import React, { useState, useMemo } from 'react';
import { products } from '@/data/products';
import { ProductCard } from '@/components/product-card';
import { Sparkles, SlidersHorizontal, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high'>('featured');

  const categories = useMemo(() => {
    const cats = new Set(products.map((p) => p.category));
    return ['All', ...Array.from(cats)];
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Header Banner */}
      <div className="mb-10 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary-deep shadow-xs">
          <Sparkles className="h-3.5 w-3.5" />
          The Complete Pantry Collection
        </div>
        <h1 className="mt-4 font-heading text-3xl sm:text-5xl font-extrabold text-text">
          Handcrafted Indian Aanchar
        </h1>
        <p className="mt-3 font-body text-base sm:text-lg text-text-muted leading-relaxed">
          10 authentic varieties prepared with pure cold-pressed mustard oil, hand-roasted spices, and sun-cured perfection. Pure tradition, direct to your doorstep.
        </p>
      </div>

      {/* Filter and Sort Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4 mb-8 border-y border-border">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                'rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all duration-200',
                selectedCategory === cat
                  ? 'bg-olive-deep text-white shadow-sm'
                  : 'bg-surface text-text-muted hover:text-text hover:bg-border/60 border border-border'
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort and Count */}
        <div className="flex items-center justify-between md:justify-end gap-4">
          <span className="text-xs sm:text-sm text-text-muted">
            Showing <strong className="text-text">{filteredProducts.length}</strong> of {products.length} pickles
          </span>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs text-text-muted hidden sm:inline">
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="rounded-lg border border-border bg-surface px-3 py-1.5 text-xs sm:text-sm text-text shadow-xs focus:border-primary focus:outline-none"
            >
              <option value="featured">Featured / Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product, idx) => (
          <ProductCard key={product.id} product={product} index={idx} />
        ))}
      </div>

      {/* Reassurance Footer */}
      <div className="mt-16 rounded-xl bg-surface border border-border p-6 sm:p-8 text-center max-w-2xl mx-auto shadow-sm">
        <h3 className="font-heading text-lg font-bold text-text">
          Prepaid Orders & Fresh Dispatch
        </h3>
        <p className="mt-2 text-sm text-text-muted leading-relaxed">
          To ensure peak freshness and uncompromised food quality, all orders are prepared and dispatched upon online payment verification via WhatsApp. Cash on Delivery is strictly not offered.
        </p>
      </div>
    </div>
  );
}
