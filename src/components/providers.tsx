'use client';

import React from 'react';
import { CartProvider } from '@/context/cart-context';
import { CheckoutProvider } from '@/context/checkout-context';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <CheckoutProvider>
        {children}
      </CheckoutProvider>
    </CartProvider>
  );
}
