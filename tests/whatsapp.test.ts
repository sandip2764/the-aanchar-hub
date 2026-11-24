import { describe, it, expect } from 'vitest';
import { generateOrderMessage, createWhatsAppURL } from '@/lib/whatsapp';
import { products } from '@/data/products';
import type { OrderSummary } from '@/types';

describe('WhatsApp Integration & Message Formatting', () => {
  const sampleOrder: OrderSummary = {
    customer: {
      fullName: 'Rahul Sharma',
      phone: '9876543210',
      address: 'Flat 402, Sunshine Apartments, Main Road',
      state: 'West Bengal',
      city: 'Egra',
      pincode: '721422',
    },
    items: [
      { product: products[0], quantity: 2 }, // 2x Mango Pickle
      { product: products[1], quantity: 1 }, // 1x Lemon Pickle
    ],
    subtotal: 847,
    deliveryCharge: 130,
    total: 977,
    policyAccepted: true,
  };

  it('generates the message header correctly', () => {
    const msg = generateOrderMessage(sampleOrder);
    expect(msg).toContain('*NEW ORDER - THE AANCHAR HUB*');
  });

  it('contains all customer delivery details', () => {
    const msg = generateOrderMessage(sampleOrder);
    expect(msg).toContain('👤 Name: Rahul Sharma');
    expect(msg).toContain('📍 District: Egra');
    expect(msg).toContain('🏠 Address: Flat 402, Sunshine Apartments, Main Road');
    expect(msg).toContain('📮 Pincode: 721422');
    expect(msg).toContain('📱 Phone: 9876543210');
  });

  it('contains every individual product with quantity, weight, and price breakdown', () => {
    const msg = generateOrderMessage(sampleOrder);
    expect(msg).toContain(`2x ${products[0].name} - ${products[0].weight}`);
    expect(msg).toContain(`1x ${products[1].name} - ${products[1].weight}`);
  });

  it('calculates and displays subtotal, delivery fee, and final total in INR format', () => {
    const msg = generateOrderMessage(sampleOrder);
    expect(msg).toContain('Subtotal: ₹847');
    expect(msg).toContain('Delivery: +₹130');
    expect(msg).toContain('💰 *FINAL TOTAL: ₹977*');
  });

  it('contains the mandatory prepaid agreement notice', () => {
    const msg = generateOrderMessage(sampleOrder);
    expect(msg).toContain('💳 Customer agrees: Pre-paid orders only (No COD).');
    expect(msg).toContain('Please share payment details (UPI/QR/Bank) to complete this order.');
  });

  it('constructs a safe, properly URL-encoded WhatsApp link', () => {
    const url = createWhatsAppURL(sampleOrder);
    expect(url).toMatch(/^https:\/\/(wa\.me|api\.whatsapp\.com)/);
    expect(url).toContain('text=');

    // Ensure spaces and newlines are safely encoded
    expect(url).not.toContain('\n');
    expect(url).not.toContain(' ');
    expect(url).toContain('%20'); // Space encoded
    expect(url).toContain('%0A'); // Line break encoded
  });
});
