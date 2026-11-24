import React from 'react';
import Link from 'next/link';
import { ArrowLeft, FileCheck } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-text-muted hover:text-text"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="rounded-xl bg-surface border border-border p-6 sm:p-10 shadow-xs space-y-6">
        <div className="flex items-center gap-3 pb-4 border-b border-border">
          <FileCheck className="h-7 w-7 text-primary-deep" />
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-text">
            Terms & Conditions
          </h1>
        </div>

        <p className="text-sm text-text-muted leading-relaxed">
          Welcome to <strong>The Aanchar Hub</strong>. By using our website and placing orders through our WhatsApp integration, you agree to these terms.
        </p>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-text">1. Nature of Products</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            All our pickles (aanchar) are artisanal food items crafted in small batches using traditional recipes and natural ingredients like cold-pressed mustard oil and sun-cured spices. Because these are handmade, subtle natural variations in color, spice notes, and texture may occur between batches.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-text">2. Pre-Paid Only & Order Acceptance</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            All orders are strictly prepaid. An order is formally confirmed only upon receipt and manual verification of payment via WhatsApp. We reserve the right to decline or cancel orders if delivery address is unserviceable or if payment cannot be verified.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-text">3. Shipping & Delivery</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            Standard delivery charges vary by state as indicated during checkout (e.g. ₹130 for West Bengal). Parcels are dispatched within 24–48 hours of payment verification. Courier transit times depend on the destination pin code.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-text">4. Damaged or Leaked Jars</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            We package all glass jars with robust protective cushioning. In the rare event a jar arrives broken or compromised, please share an unboxing photo or video on WhatsApp within 24 hours of delivery for a replacement or resolution.
          </p>
        </section>
      </div>
    </div>
  );
}
