'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { useCart } from '@/context/cart-context';
import { QuantitySelector } from '@/components/quantity-selector';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Check, ArrowRight } from 'lucide-react';

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart, isInCart, getItemQuantity } = useCart();

  const currentInCart = getItemQuantity(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 2500);
  };

  return (
    <div className="mt-8 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-text-muted">Quantity:</span>
          <QuantitySelector
            quantity={quantity}
            onIncrement={() => setQuantity((q) => Math.min(product.maxQuantity, q + 1))}
            onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
            min={1}
            max={product.maxQuantity}
          />
        </div>

        <Button
          onClick={handleAddToCart}
          size="lg"
          className="flex-1 gap-2 text-base font-bold shadow-md hover:shadow-lg transition-all"
        >
          {justAdded ? (
            <>
              <Check className="h-5 w-5 text-white" />
              <span>Added to Cart!</span>
            </>
          ) : (
            <>
              <ShoppingCart className="h-5 w-5" />
              <span>Add to Cart ({quantity})</span>
            </>
          )}
        </Button>
      </div>

      {/* Cart Status Feedback */}
      {currentInCart > 0 && (
        <div className="flex items-center justify-between rounded-lg bg-primary/10 px-4 py-2.5 text-xs text-primary-deep border border-primary/20">
          <span>
            You currently have <strong>{currentInCart}</strong> in your cart.
          </span>
          <Link href="/cart" className="inline-flex items-center gap-1 font-bold underline hover:text-text">
            <span>View Cart</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      )}
    </div>
  );
}
