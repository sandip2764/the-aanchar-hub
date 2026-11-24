import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  ShieldAlert,
  Lock,
  QrCode,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  AlertTriangle,
  FileText,
} from 'lucide-react';

export default function PaymentPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary-deep shadow-xs">
          <Lock className="h-3.5 w-3.5" />
          Transparency & Security
        </div>
        <h1 className="mt-4 font-heading text-3xl sm:text-5xl font-extrabold text-text">
          Payment Policy
        </h1>
        <p className="mt-3 font-body text-base sm:text-lg text-text-muted leading-relaxed">
          The Aanchar Hub operates as an artisan, small-batch food kitchen. Please read our straightforward prepaid order policy below.
        </p>
      </div>

      <div className="space-y-8">
        {/* Callout Notice */}
        <div className="rounded-2xl border-2 border-primary/50 bg-primary/10 p-6 sm:p-8 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary-deep shrink-0">
              <ShieldAlert className="h-7 w-7" />
            </div>
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-text">
                Strict Pre-Paid Policy (No Cash on Delivery)
              </h2>
              <p className="mt-2 text-sm sm:text-base text-text leading-relaxed">
                To guarantee zero food wastage and ensure that every jar dispatched is freshly packaged from our sun-cured batches, <strong>The Aanchar Hub accepts 100% prepaid orders only</strong>. Cash on Delivery (COD) is strictly unavailable.
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Points */}
        <div className="rounded-xl bg-surface border border-border p-6 sm:p-10 shadow-xs space-y-8">
          <div>
            <h3 className="font-heading text-xl font-bold text-text mb-3 flex items-center gap-2">
              <QrCode className="h-5 w-5 text-olive" />
              1. How Payment is Processed
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              When you build your cart and click <strong>&quot;Place Order on WhatsApp&quot;</strong>, an itemized order message is generated. Once sent, our kitchen team replies directly with our official business payment information, which includes:
            </p>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
              <li className="p-3 rounded-lg bg-background border border-border font-medium flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-olive" /> UPI ID / VPA
              </li>
              <li className="p-3 rounded-lg bg-background border border-border font-medium flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-olive" /> Scan & Pay QR Code
              </li>
              <li className="p-3 rounded-lg bg-background border border-border font-medium flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-olive" /> Direct Bank Transfer (NEFT/IMPS)
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-border">
            <h3 className="font-heading text-xl font-bold text-text mb-3 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-olive" />
              2. Order Confirmation & Verification
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Orders are marked as officially confirmed <strong>only after payment verification</strong>. Customers are kindly requested to share their payment transaction reference or screenshot in the WhatsApp conversation. Once verified by our team:
            </p>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-text-muted list-disc list-inside">
              <li>Your jars are reserved from our climate-controlled pantry.</li>
              <li>A confirmation message with parcel tracking details will be provided.</li>
              <li>Dispatched through reputable courier partners within 24–48 hours.</li>
            </ul>
          </div>

          <div className="pt-6 border-t border-border">
            <h3 className="font-heading text-xl font-bold text-text mb-3 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-error" />
              3. Security & Safety Guarantee
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              We value your security and privacy:
            </p>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-text-muted list-disc list-inside">
              <li>This website <strong>never asks for or stores</strong> your credit/debit card numbers, CVVs, or UPI PINs.</li>
              <li>You only pay using your own authentic banking or UPI application (such as Google Pay, PhonePe, Paytm, or BHIM).</li>
              <li>All customer communication happens over end-to-end encrypted WhatsApp messaging.</li>
            </ul>
          </div>

          <div className="pt-6 border-t border-border">
            <h3 className="font-heading text-xl font-bold text-text mb-3 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-primary-deep" />
              4. Questions or Assistance?
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              If you have any questions regarding payment, shipping charges, or custom corporate/event gifting quantities, please feel free to reach out to us directly through WhatsApp.
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center pt-4">
          <Link href="/shop">
            <Button size="lg" className="gap-2 font-bold shadow-md">
              <span>Explore Aanchar Collection</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
