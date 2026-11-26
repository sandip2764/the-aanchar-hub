import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { products } from '@/data/products';
import { ProductCard } from '@/components/product-card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Check, ShieldCheck, Sun, Truck, Leaf } from 'lucide-react';
import { ProductDetailClient } from './product-detail-client';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  // Related products (excluding current)
  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
      {/* Breadcrumb / Back Link */}
      <div className="mb-6">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-text-muted hover:text-text transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Shop</span>
        </Link>
      </div>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-surface rounded-2xl border border-border p-6 sm:p-10 shadow-sm">
        {/* Product Visual Container */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative aspect-square w-full max-w-md rounded-xl overflow-hidden bg-background border border-border shadow-inner" style={{ position: "relative", width: "100%", aspectRatio: "1 / 1" }}>
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
            {product.badge && (
              <div className="absolute top-4 left-4 z-10">
                <Badge variant={product.badge} />
              </div>
            )}
          </div>
          
          <div className="mt-4 text-xs text-text-muted flex items-center gap-1.5">
            <Sun className="h-3.5 w-3.5 text-primary" /> Sun-cured in traditional glass jars
          </div>
        </div>

        {/* Product Details & Actions */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="text-xs uppercase font-bold tracking-wider text-olive-deep">
              {product.category}
            </div>

            <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-text">
              {product.name}
            </h1>

            {/* Price and Weight */}
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-heading text-3xl font-extrabold text-primary-deep">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-sm font-medium text-text-muted">
                / Net Wt. {product.weight}
              </span>
            </div>

            {/* In stock badge */}
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-olive-deep bg-olive/10 px-3 py-1 rounded-full">
              <Check className="h-3.5 w-3.5" />
              <span>In Stock — Fresh Kitchen Batch</span>
            </div>

            {/* Description */}
            <div className="mt-6 border-t border-border pt-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-text mb-2">
                About this Aanchar
              </h3>
              <p className="font-body text-sm sm:text-base text-text-muted leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Interactive Client Component for Quantity & Add To Cart */}
            <ProductDetailClient product={product} />

            {/* Trust highlights */}
            <div className="mt-8 border-t border-border pt-6 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2.5 text-xs text-text">
                <Leaf className="h-4 w-4 text-olive shrink-0" />
                <span>100% Homemade Recipe</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-text">
                <ShieldCheck className="h-4 w-4 text-primary-deep shrink-0" />
                <span>Prepaid Verification</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-text">
                <Truck className="h-4 w-4 text-olive-deep shrink-0" />
                <span>State-Wise Safe Transit</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-text">
                <Sun className="h-4 w-4 text-primary shrink-0" />
                <span>Pure Mustard Oil Base</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text mb-6">
          More Traditional Pickles
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedProducts.map((p, idx) => (
            <ProductCard key={p.id} product={p} index={idx} />
          ))}
        </div>
      </div>
    </div>
  );
}
