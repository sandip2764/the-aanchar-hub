import type { CartItem } from '@/types';

/** LocalStorage key for persisting the cart */
export const CART_STORAGE_KEY = 'aanchar-hub-cart';

/**
 * Calculates the subtotal for all items in the cart.
 * Multiplies each item's price by its quantity and sums them.
 */
export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
}

/**
 * Calculates the final total by adding delivery charge to the subtotal.
 */
export function calculateTotal(subtotal: number, deliveryCharge: number): number {
  return subtotal + deliveryCharge;
}

/**
 * Formats a number as Indian Rupees with proper Indian numbering format.
 * Example: 1500 → "₹1,500"
 */
export function formatPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}

/**
 * Returns the total number of individual items across all cart entries.
 * Example: 2x Mango Pickle + 3x Lemon Pickle = 5
 */
export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((count, item) => count + item.quantity, 0);
}

/**
 * Persists the current cart items to localStorage.
 * Silently fails if localStorage is unavailable (e.g., SSR).
 */
export function saveCartToStorage(items: CartItem[]): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    }
  } catch {
    // Silently fail — localStorage may be full or unavailable
  }
}

/**
 * Loads cart items from localStorage.
 * Returns an empty array if no saved cart exists or if parsing fails.
 */
export function loadCartFromStorage(): CartItem[] {
  try {
    if (typeof window === 'undefined') {
      return [];
    }
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) {
      return [];
    }
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed as CartItem[];
  } catch {
    return [];
  }
}

/**
 * Removes the cart data from localStorage.
 * Silently fails if localStorage is unavailable.
 */
export function clearCartStorage(): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(CART_STORAGE_KEY);
    }
  } catch {
    // Silently fail
  }
}
