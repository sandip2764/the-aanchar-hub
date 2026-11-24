'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useCart } from '@/context/cart-context';
import { Product } from '@/types';
import { formatPrice } from '@/lib/cart-utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-lg bg-surface shadow-md transition-shadow duration-300 hover:shadow-xl"
    >
      {/* Image Container */}
      <Link href={`/shop/${product.slug}`} className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Badge Overlay */}
        {product.badge && (
          <div className="absolute left-3 top-3 z-10">
            <Badge variant={product.badge} />
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Product Name */}
        <Link href={`/shop/${product.slug}`}>
          <h3 className="font-heading text-lg font-semibold text-text transition-colors duration-200 hover:text-primary-deep sm:text-xl">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        {product.shortDescription && (
          <p className="mt-1.5 line-clamp-2 font-body text-sm leading-relaxed text-text-muted">
            {product.shortDescription}
          </p>
        )}

        {/* Weight */}
        {product.weight && (
          <p className="mt-2 font-body text-xs font-medium text-text-muted/80">
            {product.weight}
          </p>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Price & Actions */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="font-heading text-xl font-bold text-primary-deep">
            {formatPrice(product.price)}
          </span>

          <Button
            variant="primary"
            size="sm"
            onClick={handleAddToCart}
            className="gap-1.5"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden min-[400px]:inline">Add to Cart</span>
          </Button>
        </div>

        {/* View Details Link */}
        <Link
          href={`/shop/${product.slug}`}
          className="mt-3 block text-center font-body text-sm font-medium text-olive transition-colors duration-200 hover:text-olive-deep hover:underline"
        >
          View Details →
        </Link>
      </div>
    </motion.div>
  );
}
