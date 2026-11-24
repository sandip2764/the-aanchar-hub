'use client';

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { Product, CartItem } from '@/types';
import {
  saveCartToStorage,
  loadCartFromStorage,
  clearCartStorage,
  calculateSubtotal,
  getCartItemCount,
} from '@/lib/cart-utils';

// ---------------------------------------------------------------------------
// Context interface
// ---------------------------------------------------------------------------

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  totalItems: number;
  subtotal: number;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  incrementQuantity: (productId: string) => void;
  decrementQuantity: (productId: string) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
  getItemQuantity: (productId: string) => number;
}

// ---------------------------------------------------------------------------
// Reducer types
// ---------------------------------------------------------------------------

type CartAction =
  | { type: 'SET_ITEMS'; payload: CartItem[] }
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: { productId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'INCREMENT'; payload: { productId: string } }
  | { type: 'DECREMENT'; payload: { productId: string } }
  | { type: 'CLEAR' };

interface CartState {
  items: CartItem[];
}

// ---------------------------------------------------------------------------
// Reducer
// ---------------------------------------------------------------------------

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'SET_ITEMS': {
      return { items: action.payload };
    }

    case 'ADD_ITEM': {
      const { product, quantity } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === product.id,
      );

      if (existingIndex !== -1) {
        // Item already in cart – increment its quantity, respecting maxQuantity
        const updatedItems = state.items.map((item, index) => {
          if (index === existingIndex) {
            const newQty = Math.min(
              item.quantity + quantity,
              item.product.maxQuantity,
            );
            return { ...item, quantity: newQty };
          }
          return item;
        });
        return { items: updatedItems };
      }

      // New item – clamp quantity between 1 and maxQuantity
      const clampedQty = Math.min(Math.max(quantity, 1), product.maxQuantity);
      return {
        items: [...state.items, { product, quantity: clampedQty }],
      };
    }

    case 'REMOVE_ITEM': {
      return {
        items: state.items.filter(
          (item) => item.product.id !== action.payload.productId,
        ),
      };
    }

    case 'UPDATE_QUANTITY': {
      const { productId, quantity } = action.payload;

      // If the requested quantity is less than 1, remove the item
      if (quantity < 1) {
        return {
          items: state.items.filter((item) => item.product.id !== productId),
        };
      }

      return {
        items: state.items.map((item) => {
          if (item.product.id === productId) {
            const newQty = Math.min(quantity, item.product.maxQuantity);
            return { ...item, quantity: newQty };
          }
          return item;
        }),
      };
    }

    case 'INCREMENT': {
      return {
        items: state.items.map((item) => {
          if (item.product.id === action.payload.productId) {
            const newQty = Math.min(
              item.quantity + 1,
              item.product.maxQuantity,
            );
            return { ...item, quantity: newQty };
          }
          return item;
        }),
      };
    }

    case 'DECREMENT': {
      return {
        items: state.items
          .map((item) => {
            if (item.product.id === action.payload.productId) {
              const newQty = item.quantity - 1;
              // Never go below 1 — caller should use removeFromCart to delete
              if (newQty < 1) return item;
              return { ...item, quantity: newQty };
            }
            return item;
          }),
      };
    }

    case 'CLEAR': {
      return { items: [] };
    }

    default:
      return state;
  }
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const CartContext = createContext<CartContextValue | undefined>(undefined);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  // Load cart from localStorage on mount (SSR-safe)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = loadCartFromStorage();
      if (stored.length > 0) {
        dispatch({ type: 'SET_ITEMS', payload: stored });
      }
    }
  }, []);

  // Persist cart to localStorage whenever items change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      saveCartToStorage(state.items);
    }
  }, [state.items]);

  // ---- Actions ----------------------------------------------------------

  const addToCart = useCallback(
    (product: Product, quantity: number = 1) => {
      dispatch({ type: 'ADD_ITEM', payload: { product, quantity } });
    },
    [],
  );

  const removeFromCart = useCallback((productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { productId } });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
    },
    [],
  );

  const incrementQuantity = useCallback((productId: string) => {
    dispatch({ type: 'INCREMENT', payload: { productId } });
  }, []);

  const decrementQuantity = useCallback((productId: string) => {
    dispatch({ type: 'DECREMENT', payload: { productId } });
  }, []);

  const clearCart = useCallback(() => {
    clearCartStorage();
    dispatch({ type: 'CLEAR' });
  }, []);

  const isInCart = useCallback(
    (productId: string): boolean => {
      return state.items.some((item) => item.product.id === productId);
    },
    [state.items],
  );

  const getItemQuantity = useCallback(
    (productId: string): number => {
      const item = state.items.find((i) => i.product.id === productId);
      return item ? item.quantity : 0;
    },
    [state.items],
  );

  // ---- Derived values ---------------------------------------------------

  const itemCount = getCartItemCount(state.items);
  const subtotal = calculateSubtotal(state.items);

  // ---- Render -----------------------------------------------------------

  const value: CartContextValue = {
    items: state.items,
    itemCount,
    totalItems: itemCount,
    subtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    incrementQuantity,
    decrementQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
