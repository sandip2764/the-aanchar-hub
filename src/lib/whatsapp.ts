import type { OrderSummary } from '@/types';
import { siteConfig } from '@/data/site-config';

/**
 * Formats a price number using Indian locale numbering.
 * Example: 1500 → "1,500"
 */
function formatIndianPrice(price: number): string {
  return price.toLocaleString('en-IN');
}

/**
 * Generates a formatted WhatsApp order message from the order summary.
 * Uses bold markers (*), emojis, and separator lines for readability.
 */
export function generateOrderMessage(order: OrderSummary): string {
  const { customer, items, subtotal, deliveryCharge, total } = order;

  // Build the item lines
  const itemLines = items
    .map((item) => {
      const itemTotal = item.product.price * item.quantity;
      return `${item.quantity}x ${item.product.name} - ${item.product.weight} (₹${formatIndianPrice(item.product.price)} × ${item.quantity} = ₹${formatIndianPrice(itemTotal)})`;
    })
    .join('\n');

  const message = `*NEW ORDER - THE AANCHAR HUB*

*CUSTOMER DETAILS:*
━━━━━━━━━━━━━━━━
👤 Name: ${customer.fullName}
📍 District: ${customer.city}
🏠 Address: ${customer.address}
📮 Pincode: ${customer.pincode}
📱 Phone: ${customer.phone}

*ORDER DETAILS:*
━━━━━━━━━━━━━━━━
${itemLines}

*PRICE BREAKDOWN:*
━━━━━━━━━━━━━━━━
Subtotal: ₹${formatIndianPrice(subtotal)}
Delivery: +₹${formatIndianPrice(deliveryCharge)}
━━━━━━━━━━━━━━━━
💰 *FINAL TOTAL: ₹${formatIndianPrice(total)}*

💳 Customer agrees: Pre-paid orders only (No COD).

Please share payment details (UPI/QR/Bank) to complete this order.`;

  return message;
}

/**
 * Creates a full WhatsApp wa.me URL with the order message pre-filled.
 * Uses the business WhatsApp number from siteConfig.
 */
export function createWhatsAppURL(order: OrderSummary): string {
  const message = generateOrderMessage(order);
  const encodedMessage = encodeURIComponent(message);
  const phone = (siteConfig.whatsappNumber || '').replace(/[^0-9]/g, '');

  return phone
    ? `https://wa.me/${phone}?text=${encodedMessage}`
    : `https://api.whatsapp.com/send?text=${encodedMessage}`;
}

/**
 * Attempts to open WhatsApp in a new window/tab with the order message.
 * Returns true if window.open succeeds, false otherwise.
 */
export function openWhatsApp(order: OrderSummary): boolean {
  const url = createWhatsAppURL(order);

  try {
    if (typeof window === 'undefined') {
      return false;
    }
    const newWindow = window.open(url, '_blank');
    return newWindow !== null;
  } catch {
    return false;
  }
}
