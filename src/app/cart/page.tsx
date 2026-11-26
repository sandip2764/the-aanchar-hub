'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/cart-context';
import { EmptyCart } from '@/components/empty-cart';
import { QuantitySelector } from '@/components/quantity-selector';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/cart-utils';
import { Trash2, ArrowRight, ArrowLeft, ShieldCheck, Truck, Lock } from 'lucide-react';

export default function CartPage() {
  const {
    items,
    itemCount,
    subtotal,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-border gap-4">
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-text">
            Shopping Cart
          </h1>
          <p className="mt-1 text-sm text-text-muted">
            You have <strong className="text-text">{itemCount}</strong> {itemCount === 1 ? 'item' : 'items'} in your basket
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/shop">
            <Button variant="outline" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span>Continue Shopping</span>
            </Button>
          </Link>
          <button
            type="button"
            onClick={clearCart}
            className="text-xs text-text-muted hover:text-error underline transition-colors px-2 py-1"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {items.map(({ product, quantity }) => {
            const itemTotal = product.price * quantity;

            return (
              <div
                key={product.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-xl bg-surface border border-border shadow-xs transition-shadow hover:shadow-md"
              >
                {/* Product Image & Title */}
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-lg overflow-hidden bg-background border border-border/80 shrink-0" style={{ position: "relative" }}>
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="100px"
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/shop/${product.slug}`}
                      className="font-heading text-base sm:text-lg font-bold text-text hover:text-primary-deep transition-colors line-clamp-1"
                    >
                      {product.name}
                    </Link>
                    <div className="mt-1 flex items-center gap-2 text-xs text-text-muted">
                      <span>Net Wt. {product.weight}</span>
                      <span>•</span>
                      <span className="font-medium text-text">₹{product.price.toLocaleString('en-IN')} each</span>
                    </div>
                    {product.badge && (
                      <span className="mt-1.5 inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary-deep">
                        {product.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Quantity Controls & Item Subtotal */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-border/60">
                  <QuantitySelector
                    quantity={quantity}
                    onIncrement={() => incrementQuantity(product.id)}
                    onDecrement={() => decrementQuantity(product.id)}
                    min={1}
                    max={product.maxQuantity}
                    size="sm"
                  />

                  {/* Price */}
                  <div className="text-right min-w-[5rem]">
                    <div className="font-heading text-base sm:text-lg font-extrabold text-text">
                      ₹{itemTotal.toLocaleString('en-IN')}
                    </div>
                    {quantity > 1 && (
                      <div className="text-[10px] text-text-muted">
                        ₹{product.price} × {quantity}
                      </div>
                    )}
                  </div>

                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => removeFromCart(product.id)}
                    className="p-1.5 rounded-md text-text-muted hover:text-error hover:bg-error/10 transition-colors"
                    aria-label={`Remove ${product.name} from cart`}
                    title="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Order Summary Card */}
        <div className="lg:col-span-4 sticky top-24">
          <div className="rounded-xl bg-surface border border-border p-6 shadow-sm">
            <h2 className="font-heading text-xl font-bold text-text pb-4 border-b border-border">
              Order Summary
            </h2>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between text-text">
                <span className="text-text-muted">Item Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                <span className="font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between text-text items-center">
                <span className="text-text-muted flex items-center gap-1.5">
                  <Truck className="h-4 w-4 text-olive" />
                  Delivery Charge
                </span>
                <span className="text-xs text-olive-deep font-semibold bg-olive/10 px-2 py-0.5 rounded">
                  Calculated at Checkout
                </span>
              </div>

              <p className="text-[11px] text-text-muted italic">
                State-wise delivery charges apply (e.g. ₹130 for West Bengal). Exact fee calculated when you enter your delivery address.
              </p>

              <div className="pt-4 border-t border-border flex justify-between items-baseline">
                <span className="font-heading text-base font-bold text-text">Subtotal</span>
                <span className="font-heading text-2xl font-extrabold text-primary-deep">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Checkout CTA */}
            <div className="mt-6">
              <Link href="/checkout" className="w-full block">
                <Button size="lg" className="w-full gap-2 text-base font-bold shadow-md hover:shadow-lg">
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {/* Prepaid Policy Reminder */}
            <div className="mt-5 rounded-lg bg-background/80 p-3.5 border border-border text-xs text-text-muted space-y-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-text">
                <Lock className="h-3.5 w-3.5 text-primary-deep" />
                Pre-paid Orders Only
              </div>
              <p className="text-[11px] leading-relaxed">
                Cash on Delivery is not available. Order will be confirmed on WhatsApp via UPI, QR code, or Bank Transfer.
              </p>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-text-muted">
              <ShieldCheck className="h-3.5 w-3.5 text-olive" />
              <span>Direct personal verification with business owner</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
