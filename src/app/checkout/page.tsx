'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCart } from '@/context/cart-context';
import { useCheckout } from '@/context/checkout-context';
import { customerDetailsSchema, CustomerDetailsFormData } from '@/lib/validators';
import { getServiceableStates, getDeliveryCharge } from '@/data/delivery-config';
import { openWhatsApp, createWhatsAppURL } from '@/lib/whatsapp';
import { Button } from '@/components/ui/button';
import { EmptyCart } from '@/components/empty-cart';
import {
  ShieldAlert,
  Lock,
  Truck,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, itemCount, subtotal } = useCart();
  const {
    customerDetails,
    setCustomerDetails,
    policyAccepted,
    setPolicyAccepted,
  } = useCheckout();

  const [selectedState, setSelectedState] = useState<string>(
    customerDetails?.state || 'West Bengal'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceableStates = getServiceableStates();
  const deliveryCharge = getDeliveryCharge(selectedState);
  const finalTotal = deliveryCharge !== null ? subtotal + deliveryCharge : null;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<CustomerDetailsFormData>({
    resolver: zodResolver(customerDetailsSchema),
    mode: 'onChange',
    defaultValues: {
      fullName: customerDetails?.fullName || '',
      phone: customerDetails?.phone || '',
      address: customerDetails?.address || '',
      state: customerDetails?.state || 'West Bengal',
      city: customerDetails?.city || '',
      pincode: customerDetails?.pincode || '',
    },
  });

  const watchedState = watch('state');

  useEffect(() => {
    if (watchedState) {
      setSelectedState(watchedState);
    }
  }, [watchedState]);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <EmptyCart
          title="Your cart is empty"
          description="Please add at least one jar of traditional aanchar to proceed to checkout."
          actionText="Browse Pickles"
        />
      </div>
    );
  }

  const onSubmit = (data: CustomerDetailsFormData) => {
    if (!policyAccepted || deliveryCharge === null || finalTotal === null) {
      return;
    }

    setIsSubmitting(true);

    const orderData = {
      customer: data,
      items,
      subtotal,
      deliveryCharge,
      total: finalTotal,
      policyAccepted: true,
    };

    // Save in checkout context and sessionStorage for the confirmation screen
    setCustomerDetails(data);
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem('lastOrderSummary', JSON.stringify(orderData));
      } catch (err) {
        console.error('Session storage error:', err);
      }
    }

    // Attempt opening WhatsApp in new tab
    const opened = openWhatsApp(orderData);

    // Redirect to order success & instruction screen
    router.push('/order-success');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
      {/* Back button */}
      <div className="mb-6">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-text-muted hover:text-text transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Cart</span>
        </Link>
      </div>

      <div className="mb-8">
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-text">
          Checkout & Delivery Details
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          No account or sign up needed. Enter your delivery address to generate your order on WhatsApp.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Delivery Details Form & Policy */}
          <div className="lg:col-span-7 space-y-8">
            {/* Delivery Details Card */}
            <div className="rounded-xl bg-surface border border-border p-6 sm:p-8 shadow-xs">
              <h2 className="font-heading text-xl font-bold text-text mb-6 pb-3 border-b border-border flex items-center gap-2">
                <Truck className="h-5 w-5 text-olive" />
                <span>1. Delivery Address</span>
              </h2>

              <div className="space-y-4">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-text mb-1">
                    Full Name <span className="text-error">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    {...register('fullName')}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text shadow-xs focus:border-primary focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-error font-medium">{errors.fullName.message}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-text mb-1">
                    Mobile Phone Number (WhatsApp Enabled) <span className="text-error">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-sm text-text-muted font-medium select-none">
                      +91
                    </span>
                    <input
                      id="phone"
                      type="tel"
                      maxLength={10}
                      placeholder="9876543210"
                      {...register('phone')}
                      className="w-full rounded-lg border border-border bg-background pl-14 pr-4 py-2.5 text-sm text-text shadow-xs focus:border-primary focus:outline-none"
                    />
                  </div>
                  {errors.phone ? (
                    <p className="mt-1 text-xs text-error font-medium">{errors.phone.message}</p>
                  ) : (
                    <p className="mt-1 text-[11px] text-text-muted">
                      We will connect with you on this number via WhatsApp to share UPI/QR payment details.
                    </p>
                  )}
                </div>

                {/* Full Address */}
                <div>
                  <label htmlFor="address" className="block text-xs font-bold uppercase tracking-wider text-text mb-1">
                    Full Delivery Address (House/Street/Landmark) <span className="text-error">*</span>
                  </label>
                  <textarea
                    id="address"
                    rows={3}
                    placeholder="e.g. Flat 302, Green Acres Apt, College Road"
                    {...register('address')}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text shadow-xs focus:border-primary focus:outline-none"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-error font-medium">{errors.address.message}</p>
                  )}
                </div>

                {/* State & City Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* State */}
                  <div>
                    <label htmlFor="state" className="block text-xs font-bold uppercase tracking-wider text-text mb-1">
                      State / UT <span className="text-error">*</span>
                    </label>
                    <select
                      id="state"
                      {...register('state')}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text shadow-xs focus:border-primary focus:outline-none"
                    >
                      {serviceableStates.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    {errors.state && (
                      <p className="mt-1 text-xs text-error font-medium">{errors.state.message}</p>
                    )}
                  </div>

                  {/* City / District */}
                  <div>
                    <label htmlFor="city" className="block text-xs font-bold uppercase tracking-wider text-text mb-1">
                      City / District <span className="text-error">*</span>
                    </label>
                    <input
                      id="city"
                      type="text"
                      placeholder="e.g. Kolkata, Egra, Pune"
                      {...register('city')}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text shadow-xs focus:border-primary focus:outline-none"
                    />
                    {errors.city && (
                      <p className="mt-1 text-xs text-error font-medium">{errors.city.message}</p>
                    )}
                  </div>
                </div>

                {/* PIN Code */}
                <div>
                  <label htmlFor="pincode" className="block text-xs font-bold uppercase tracking-wider text-text mb-1">
                    PIN Code (6 digits) <span className="text-error">*</span>
                  </label>
                  <input
                    id="pincode"
                    type="text"
                    maxLength={6}
                    placeholder="e.g. 700001 or 721422"
                    {...register('pincode')}
                    className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-text shadow-xs focus:border-primary focus:outline-none"
                  />
                  {errors.pincode && (
                    <p className="mt-1 text-xs text-error font-medium">{errors.pincode.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Policy Card */}
            <div className="rounded-xl bg-surface border-2 border-primary/30 p-6 sm:p-8 shadow-xs">
              <h2 className="font-heading text-xl font-bold text-text mb-4 pb-3 border-b border-border flex items-center gap-2">
                <Lock className="h-5 w-5 text-primary-deep" />
                <span>2. Prepaid Payment Policy</span>
              </h2>

              <div className="rounded-lg bg-primary/10 border border-primary/20 p-4 text-xs sm:text-sm text-text space-y-2">
                <div className="font-bold text-primary-deep flex items-center gap-1.5">
                  <ShieldAlert className="h-4 w-4" />
                  Important: We Accept Pre-Paid Orders Only
                </div>
                <ul className="list-disc list-inside space-y-1 text-text-muted text-xs leading-relaxed">
                  <li><strong>Cash on Delivery (COD) is NOT available</strong> under any circumstances.</li>
                  <li>Payment options include <strong>UPI, QR Code, or Bank Transfer</strong>.</li>
                  <li>Official payment details and QR code will be provided directly via WhatsApp.</li>
                  <li>Your pickle jars are reserved and dispatched only after payment receipt is verified.</li>
                  <li>Never share your UPI PIN or banking passwords with anyone.</li>
                </ul>
              </div>

              {/* Mandatory Policy Acceptance Checkbox */}
              <div className="mt-6 flex items-start gap-3 p-3 rounded-lg bg-background border border-border">
                <input
                  id="policy-checkbox"
                  type="checkbox"
                  checked={policyAccepted}
                  onChange={(e) => setPolicyAccepted(e.target.checked)}
                  className="h-5 w-5 mt-0.5 rounded border-border text-primary focus:ring-primary cursor-pointer accent-primary shrink-0"
                />
                <label
                  htmlFor="policy-checkbox"
                  className="text-xs sm:text-sm font-medium text-text select-none cursor-pointer leading-snug"
                >
                  I understand and agree that <strong>The Aanchar Hub accepts prepaid orders only</strong>. Cash on Delivery is not available, and I will share my payment reference on WhatsApp to confirm this order.
                </label>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary & Place Order */}
          <div className="lg:col-span-5 sticky top-24 space-y-6">
            <div className="rounded-xl bg-surface border border-border p-6 shadow-sm">
              <h2 className="font-heading text-xl font-bold text-text pb-4 border-b border-border">
                Order Review
              </h2>

              {/* Product items in order */}
              <div className="divide-y divide-border/60 max-h-72 overflow-y-auto my-4 pr-1">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="py-2.5 flex items-center gap-3 text-xs sm:text-sm">
                    <div
                      className="relative h-12 w-12 rounded-lg overflow-hidden bg-background border border-border shrink-0"
                      style={{ position: 'relative', width: '48px', height: '48px' }}
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-text truncate">{product.name}</div>
                      <div className="text-xs text-text-muted">
                        Qty: {quantity} • {product.weight}
                      </div>
                    </div>
                    <div className="font-semibold text-text shrink-0">
                      ₹{(product.price * quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 pt-3 border-t border-border text-sm">
                <div className="flex justify-between text-text">
                  <span className="text-text-muted">Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                  <span className="font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between text-text items-center">
                  <span className="text-text-muted flex items-center gap-1.5">
                    <Truck className="h-4 w-4 text-olive" />
                    Delivery ({selectedState})
                  </span>
                  {deliveryCharge !== null ? (
                    <span className="font-semibold text-text">
                      +₹{deliveryCharge.toLocaleString('en-IN')}
                    </span>
                  ) : (
                    <span className="text-xs font-bold text-error">Unserviceable</span>
                  )}
                </div>

                {deliveryCharge === null && (
                  <div className="p-2.5 rounded bg-error/10 border border-error/20 text-xs text-error flex items-start gap-1.5">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>
                      Delivery charge is unavailable for this location. Please contact us via WhatsApp for a custom shipping quote.
                    </span>
                  </div>
                )}

                <div className="pt-4 border-t-2 border-border flex justify-between items-baseline">
                  <span className="font-heading text-lg font-bold text-text">Final Total</span>
                  <span className="font-heading text-2xl font-extrabold text-primary-deep">
                    {finalTotal !== null ? `₹${finalTotal.toLocaleString('en-IN')}` : '—'}
                  </span>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="mt-6">
                <Button
                  type="submit"
                  size="lg"
                  disabled={!policyAccepted || !isValid || deliveryCharge === null || isSubmitting}
                  className="w-full gap-2 text-base font-bold shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed bg-olive hover:bg-olive-deep text-white"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Place Order on WhatsApp</span>
                </Button>
              </div>

              {/* Guidance under button */}
              <div className="mt-4 text-center">
                {!policyAccepted ? (
                  <p className="text-xs text-primary-deep font-medium">
                    ⚠️ Please accept the prepaid payment policy to proceed.
                  </p>
                ) : !isValid ? (
                  <p className="text-xs text-text-muted">
                    Please complete all required delivery fields above.
                  </p>
                ) : (
                  <p className="text-[11px] text-olive-deep font-semibold">
                    ✓ All details validated. Clicking will redirect you to WhatsApp.
                  </p>
                )}
              </div>
            </div>

            {/* Privacy note */}
            <div className="p-4 rounded-lg bg-surface border border-border text-xs text-text-muted text-center space-y-1">
              <p>🔒 No payment passwords or card numbers are collected on this site.</p>
              <p className="text-[11px]">Orders are directly handled by the business owner.</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
