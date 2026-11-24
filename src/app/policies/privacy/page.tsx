import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPolicyPage() {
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
          <Shield className="h-7 w-7 text-olive" />
          <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-text">
            Privacy Policy
          </h1>
        </div>

        <p className="text-sm text-text-muted leading-relaxed">
          At <strong>The Aanchar Hub</strong>, your privacy is deeply respected. This Privacy Policy outlines how your personal details are handled when browsing and ordering from our website.
        </p>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-text">1. Information We Collect</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            We only collect information that you voluntarily enter into our checkout form: Full Name, Delivery Address, Phone Number, State, City, and Pincode. This data is strictly used to formulate your order message and arrange courier dispatch.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-text">2. No Account Creation Required</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            You do not need to register, create an account, or submit passwords. Your shopping cart is saved locally in your browser&apos;s localStorage for your convenience and does not transmit to any remote servers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-text">3. Payment Information</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            We <strong>never collect, store, or process</strong> credit card numbers, debit card details, or UPI PINs on this website. All financial transactions occur externally via your banking/UPI application upon WhatsApp communication.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-heading text-lg font-bold text-text">4. Third-Party Sharing</h2>
          <p className="text-sm text-text-muted leading-relaxed">
            We do not sell, rent, or trade your personal information. Delivery details are shared exclusively with trusted courier and logistics partners for delivering your pickle parcels.
          </p>
        </section>
      </div>
    </div>
  );
}
