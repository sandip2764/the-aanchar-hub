'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import { useCheckout } from '@/context/checkout-context';
import { siteConfig } from '@/data/site-config';
import { createWhatsAppURL, generateOrderMessage } from '@/lib/whatsapp';
import { Button } from '@/components/ui/button';
import {
  MessageCircle,
  Clock,
  QrCode,
  CheckCircle,
  Copy,
  ExternalLink,
  ShieldAlert,
  ArrowRight,
  ShoppingBag,
} from 'lucide-react';
import type { OrderSummary } from '@/types';

export default function OrderSuccessPage() {
  const { clearCart } = useCart();
  const { resetCheckout } = useCheckout();
  const [orderSummary, setOrderSummary] = useState<OrderSummary | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = sessionStorage.getItem('lastOrderSummary');
        if (raw) {
          setOrderSummary(JSON.parse(raw));
        }
      } catch (err) {
        console.error('Failed reading order summary:', err);
      }
    }
  }, []);

  const handleCopyMessage = () => {
    if (!orderSummary) return;
    const msg = generateOrderMessage(orderSummary);
    navigator.clipboard.writeText(msg).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const whatsappURL = orderSummary ? createWhatsAppURL(orderSummary) : '#';

  const handleFinish = () => {
    clearCart();
    resetCheckout();
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('lastOrderSummary');
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="rounded-2xl bg-surface border-2 border-primary/40 p-6 sm:p-10 shadow-lg text-center">
        {/* Animated Check / Status Icon */}
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-olive/15 text-olive-deep">
          <Clock className="h-10 w-10 text-olive" strokeWidth={2} />
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-deep mb-3">
          Step 1 of 2 Complete
        </div>

        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-text">
          Order Request Initiated!
        </h1>

        <p className="mt-3 max-w-xl mx-auto font-body text-base text-text-muted leading-relaxed">
          Your order details have been composed. Please ensure the message is sent on WhatsApp to complete payment verification.
        </p>

        {/* Verification Warning Alert */}
        <div className="mt-6 max-w-2xl mx-auto rounded-xl bg-primary/10 border border-primary/30 p-4 text-left flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 text-primary-deep shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-text leading-relaxed">
            <strong>Important Notice:</strong> Your order is <em>not yet confirmed</em> merely because WhatsApp opened. Because we accept <strong>prepaid orders only</strong>, our team will share our official UPI/QR details on WhatsApp and confirm your order as soon as payment is verified.
          </div>
        </div>

        {/* Fallback WhatsApp Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href={whatsappURL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
          >
            <Button size="lg" className="w-full gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-md font-bold">
              <MessageCircle className="h-5 w-5" />
              <span>Open Order on WhatsApp</span>
              <ExternalLink className="h-4 w-4 opacity-75" />
            </Button>
          </a>

          <Button
            variant="outline"
            size="lg"
            onClick={handleCopyMessage}
            className="w-full sm:w-auto gap-2"
          >
            {copied ? (
              <>
                <CheckCircle className="h-4 w-4 text-olive" />
                <span>Message Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Order Message</span>
              </>
            )}
          </Button>
        </div>

        {/* Next Steps Card */}
        <div className="mt-12 text-left rounded-xl bg-background border border-border p-6 sm:p-8">
          <h2 className="font-heading text-xl font-bold text-text mb-4">
            What Happens Next?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 rounded-lg bg-surface border border-border/80">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-olive-deep text-white text-xs font-bold mb-3">
                1
              </div>
              <h3 className="font-semibold text-sm text-text">Send Message</h3>
              <p className="mt-1 text-xs text-text-muted leading-relaxed">
                Click Send in WhatsApp so our kitchen team receives your jar selections and address.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-surface border border-border/80">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-deep text-white text-xs font-bold mb-3">
                2
              </div>
              <h3 className="font-semibold text-sm text-text">Pay via UPI / QR</h3>
              <p className="mt-1 text-xs text-text-muted leading-relaxed">
                We will reply with our official payment QR/UPI handle. Send your payment screenshot.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-surface border border-border/80">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-olive-deep text-white text-xs font-bold mb-3">
                3
              </div>
              <h3 className="font-semibold text-sm text-text">Dispatched with Care</h3>
              <p className="mt-1 text-xs text-text-muted leading-relaxed">
                Once verified, your handcrafted pickle jars are packed securely and dispatched.
              </p>
            </div>
          </div>
        </div>

        {/* Order Details Preview if available */}
        {orderSummary && (
          <div className="mt-8 text-left rounded-xl bg-surface border border-border p-6">
            <h3 className="text-xs uppercase font-bold tracking-wider text-text-muted mb-3">
              Order Summary Snapshot
            </h3>
            <div className="space-y-1.5 text-xs text-text">
              <p><strong>Customer:</strong> {orderSummary.customer.fullName} ({orderSummary.customer.phone})</p>
              <p><strong>Destination:</strong> {orderSummary.customer.city}, {orderSummary.customer.state} - {orderSummary.customer.pincode}</p>
              <p><strong>Items:</strong> {orderSummary.items.map(i => `${i.quantity}x ${i.product.name}`).join(', ')}</p>
              <p><strong>Total Amount:</strong> ₹{orderSummary.total.toLocaleString('en-IN')} (incl. delivery of ₹{orderSummary.deliveryCharge})</p>
            </div>
          </div>
        )}

        {/* Return to shop */}
        <div className="mt-10 pt-6 border-t border-border flex justify-center">
          <Link href="/shop" onClick={handleFinish}>
            <Button variant="ghost" size="md" className="gap-2">
              <ShoppingBag className="h-4 w-4" />
              <span>Back to Store & Clear Order Session</span>
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
