import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges Tailwind CSS classes with proper conflict resolution.
 * Combines clsx for conditional classes with tailwind-merge for deduplication.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Generates a simple unique ID using timestamp + random string.
 * Suitable for client-side use (not cryptographically secure).
 */
export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Converts a text string into a URL-friendly slug.
 * Handles special characters, multiple spaces, and trailing hyphens.
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')        // Replace spaces with hyphens
    .replace(/[^\w-]+/g, '')     // Remove non-word characters (except hyphens)
    .replace(/--+/g, '-')        // Replace multiple consecutive hyphens with single
    .replace(/^-+/, '')          // Trim leading hyphens
    .replace(/-+$/, '');         // Trim trailing hyphens
}
