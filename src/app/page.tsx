import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/data/products';
import { reviews } from '@/data/reviews';
import { ProductCard } from '@/components/product-card';
import { StarRating } from '@/components/ui/star-rating';
import { Button } from '@/components/ui/button';
import { ScrollReveal, FloatingElement } from '@/components/scroll-reveal';
import {
  Sparkles,
  Sun,
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
  Flame,
  Award,
  Leaf,
  CheckCircle2,
} from 'lucide-react';

export default function HomePage() {
  const featuredProducts = products.filter(
    (p) => p.badge === 'Bestseller' || p.badge === 'Popular'
  ).slice(0, 4);

  return (
    <div className="flex flex-col gap-16 sm:gap-24 pb-16 overflow-hidden">
      {/* ------------------------------------------------------------- */}
      {/* HERO SECTION */}
      {/* ------------------------------------------------------------- */}
      <section className="relative pt-6 sm:pt-12 lg:pt-16 overflow-hidden">
        {/* Subtle Ambient Decorative Circles */}
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-gradient-to-b from-primary/15 via-primary/5 to-transparent blur-3xl -z-10" />
        <div className="pointer-events-none absolute top-1/2 -right-40 w-96 h-96 rounded-full bg-olive/10 blur-3xl -z-10" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Hero Text */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-surface/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-deep shadow-xs backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <span>Handcrafted • Pure Sun-Dried • Small Batches</span>
              </div>

              {/* Headline */}
              <h1 className="mt-5 font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text leading-[1.12]">
                Traditional Indian Pickles,{' '}
                <span className="italic font-serif text-primary-deep">
                  Sun-Cured
                </span>{' '}
                to Perfection.
              </h1>

              {/* Subheading */}
              <p className="mt-5 text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl font-body">
                Authentic, artisanal, and made with grandma’s treasured recipes. 
                Zero synthetic preservatives, zero onion-garlic in select varieties, 
                and seasoned in pure cold-pressed mustard oil.
              </p>

              {/* Key Trust Highlights */}
              <div className="mt-6 flex flex-wrap gap-4 text-xs sm:text-sm font-medium text-text">
                <div className="flex items-center gap-1.5 bg-surface/60 px-3 py-1.5 rounded-md border border-border/60">
                  <Leaf className="h-4 w-4 text-olive" />
                  <span>100% Homemade</span>
                </div>
                <div className="flex items-center gap-1.5 bg-surface/60 px-3 py-1.5 rounded-md border border-border/60">
                  <Sun className="h-4 w-4 text-primary" />
                  <span>Sun-Ripened Spices</span>
                </div>
                <div className="flex items-center gap-1.5 bg-surface/60 px-3 py-1.5 rounded-md border border-border/60">
                  <ShieldCheck className="h-4 w-4 text-olive" />
                  <span>Direct Prepaid Delivery</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                <Link href="/shop">
                  <Button size="lg" className="w-full sm:w-auto shadow-md hover:shadow-lg font-bold gap-2 text-base">
                    <span>Explore Our 10 Pickles</span>
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="#our-story">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto text-base">
                    Our Story
                  </Button>
                </Link>
              </div>

              {/* Micro Metrics */}
              <div className="mt-10 pt-8 border-t border-border/80 grid grid-cols-3 gap-6 w-full max-w-lg">
                <div>
                  <div className="font-heading text-2xl font-bold text-text">100%</div>
                  <div className="text-xs text-text-muted mt-0.5">Small Batch & Homemade</div>
                </div>
                <div>
                  <div className="font-heading text-2xl font-bold text-primary-deep">10</div>
                  <div className="text-xs text-text-muted mt-0.5">Artisan Varieties</div>
                </div>
                <div>
                  <div className="font-heading text-2xl font-bold text-olive-deep">₹0</div>
                  <div className="text-xs text-text-muted mt-0.5">Hidden Platform Fees</div>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual with Depth & Subtle Float */}
            <div className="lg:col-span-5 relative flex justify-center items-center">
              {/* Outer decorative ring */}
              <div className="relative w-full max-w-md sm:max-w-lg aspect-square flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30 animate-[spin_60s_linear_infinite]" />
                <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-surface via-background to-surface shadow-2xl border border-border/60" />

                {/* Hero Jar Image with organic floating animation */}
                <FloatingElement
                  className="relative w-4/5 aspect-square z-10 transition-transform duration-500 hover:scale-105"
                  duration={4.5}
                >
                  <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                    <Image
                      src="/images/hero-pickle-jar.svg"
                      alt="The Aanchar Hub Traditional Homemade Pickle Jar"
                      fill
                      priority
                      sizes="(max-width: 768px) 90vw, 400px"
                      className="object-contain drop-shadow-2xl"
                    />
                  </div>
                </FloatingElement>

                {/* Floating Artisan Card 1 */}
                <div className="absolute -bottom-2 -left-2 sm:bottom-4 sm:left-2 z-20 rounded-xl bg-surface/95 p-3.5 shadow-xl border border-border backdrop-blur-md flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary-deep">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-bold text-text">Generations of Craft</div>
                    <div className="text-xs text-text-muted">Pure Grandma’s Recipe</div>
                  </div>
                </div>

                {/* Floating Artisan Card 2 */}
                <div className="absolute -top-2 -right-2 sm:top-6 sm:right-2 z-20 rounded-xl bg-surface/95 p-3.5 shadow-xl border border-border backdrop-blur-md flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-olive/15 text-olive-deep">
                    <Flame className="h-5 w-5 text-olive" />
                  </div>
                  <div>
                    <div className="font-heading text-sm font-bold text-text">Sun-Cured Spices</div>
                    <div className="text-xs text-text-muted">Aroma in Every Spoon</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* FEATURED PRODUCTS */}
      {/* ------------------------------------------------------------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary-deep">
                <Sparkles className="h-3.5 w-3.5" /> Handcrafted Favourites
              </div>
              <h2 className="mt-1 font-heading text-3xl sm:text-4xl font-bold text-text">
                Featured Pickles
              </h2>
              <p className="mt-2 text-sm sm:text-base text-text-muted max-w-xl">
                From the timeless sun-ripened mango to the fiery stuffed red chilli, taste our most loved kitchen creations.
              </p>
            </div>
            <Link href="/shop" className="self-start sm:self-auto">
              <Button variant="outline" className="gap-2">
                <span>View All 10 Varieties</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* OUR STORY SECTION */}
      {/* ------------------------------------------------------------- */}
      <section id="our-story" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full scroll-mt-24">
        <ScrollReveal>
          <div className="rounded-2xl bg-surface border border-border p-8 sm:p-12 lg:p-16 shadow-lg relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Story text */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-olive/10 px-3.5 py-1 text-xs font-semibold text-olive-deep">
                  Our Inspiration & Heritage
                </div>
                <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-bold text-text">
                  The Inspiration Behind The Aanchar Hub
                </h2>
                <div className="mt-6 space-y-4 font-body text-base text-text-muted leading-relaxed">
                  <p>
                    In every Indian household, the annual pickling ritual is more than just cooking — it is an art form. Large ceramic <em>barnis</em> line the sunlit rooftops, filled with hand-cut mangoes, slit green chillies, and mustard oil shimmering under the summer sun.
                  </p>
                  <p>
                    <strong>The Aanchar Hub</strong> was born from a simple yearning: to preserve and share that unhurried, authentic taste of homemade pickles that modern store-bought jars simply cannot replicate.
                  </p>
                  <p>
                    We believe in zero shortcuts. Every batch is seasoned with freshly roasted whole spices, cured under natural sunlight, and bottled in small quantities so that the true warmth of Indian kitchens reaches your dining table.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-4 items-center">
                  <Link href="/shop">
                    <Button size="md" className="gap-2">
                      <span>Taste The Tradition</span>
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="/our-story">
                    <Button variant="ghost" size="md">
                      Read Our Full Story →
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Story Visual Feature List */}
              <div className="lg:col-span-5 bg-background/80 rounded-xl p-6 sm:p-8 border border-border/80">
                <h3 className="font-heading text-xl font-bold text-text mb-6">
                  Our Commitment to Authenticity
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-olive shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-text text-sm">Sun-Matured with Patience</h4>
                      <p className="text-xs text-text-muted mt-0.5">
                        Natural fermentation in glass jars under sunlight, allowing spices to deeply penetrate.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-olive shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-text text-sm">Cold-Pressed Mustard Oil</h4>
                      <p className="text-xs text-text-muted mt-0.5">
                        Pungent, authentic kachi ghani mustard oil for natural preservation and rich aroma.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-olive shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-text text-sm">Hand-Sorted Spices</h4>
                      <p className="text-xs text-text-muted mt-0.5">
                        Methi, saunf, kalonji, and rai dry-roasted to release essential oils.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-olive shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-text text-sm">Frictionless WhatsApp Ordering</h4>
                      <p className="text-xs text-text-muted mt-0.5">
                        No accounts or passwords needed. Direct personal communication for payment and delivery.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* WHY CHOOSE US */}
      {/* ------------------------------------------------------------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary-deep">
              Why Choose Us
            </div>
            <h2 className="mt-1 font-heading text-3xl sm:text-4xl font-bold text-text">
              Crafted for the Discerning Palate
            </h2>
            <p className="mt-2 text-sm sm:text-base text-text-muted">
              We hold ourselves to traditional food standards that celebrate real flavour without shortcuts.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ScrollReveal delay={0.05}>
            <div className="h-full rounded-xl bg-surface p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary-deep mb-4">
                <Sun className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-text">Traditional Flavours</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                Recipes passed down across generations, capturing the true heritage of regional Indian pickling traditions.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="h-full rounded-xl bg-surface p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-olive/10 flex items-center justify-center text-olive-deep mb-4">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-text">Carefully Prepared</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                Every raw fruit and vegetable is hand-washed, dried, sliced, and mixed with meticulous attention to hygiene.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="h-full rounded-xl bg-surface p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary-deep mb-4">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-text">Quality Ingredients</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                Only authentic cold-pressed mustard oil, whole spices, rock salt, and freshly sourced seasonal produce.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="h-full rounded-xl bg-surface p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-olive/10 flex items-center justify-center text-olive-deep mb-4">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-lg font-bold text-text">Packed with Care</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                Sealed in protective artisan jars with cushioning to ensure your order reaches your home fresh and intact.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* CUSTOMER REVIEWS */}
      {/* ------------------------------------------------------------- */}
      <section id="reviews" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full scroll-mt-24">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-olive-deep">
              Community Love
            </div>
            <h2 className="mt-1 font-heading text-3xl sm:text-4xl font-bold text-text">
              Customer Reflections
            </h2>
            <p className="mt-2 text-xs text-text-muted italic">
              * Note: These are representative sample reviews illustrating customer feedback on our recipes.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, index) => {
            const reviewerName = r.name || r.customerName || 'Pickle Lover';
            const reviewContent = r.comment || r.review || '';
            return (
              <ScrollReveal key={r.id} delay={index * 0.08}>
                <div
                  className="h-full rounded-xl bg-surface p-6 border border-border shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <StarRating rating={r.rating} size="sm" />
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-border/60 text-text-muted">
                        Sample Feedback
                      </span>
                    </div>
                    <p className="font-body text-sm text-text-muted leading-relaxed italic">
                      &ldquo;{reviewContent}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-border/60 flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-primary/20 text-primary-deep font-heading font-bold flex items-center justify-center text-sm">
                      {reviewerName[0]}
                    </div>
                    <div>
                      <div className="font-heading text-sm font-semibold text-text">{reviewerName}</div>
                      <div className="text-xs text-text-muted">Verified Taste Enthusiast</div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* FINAL CALL TO ACTION (Harmonious Brand Warm Surface Design) */}
      {/* ------------------------------------------------------------- */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <ScrollReveal>
          <div className="rounded-3xl bg-surface border-2 border-primary/30 p-8 sm:p-12 lg:p-16 text-center shadow-lg relative overflow-hidden">
            {/* Subtle warm decorative accents */}
            <div className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-primary/10 blur-3xl" />
            <div className="pointer-events-none absolute -left-16 -bottom-16 w-64 h-64 rounded-full bg-olive/10 blur-3xl" />

            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-deep mb-4">
              <span>Pure Homemade • Small Batch</span>
            </div>

            <h2 className="relative z-10 font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text tracking-tight">
              Bring Home the Taste of Tradition.
            </h2>
            <p className="relative z-10 mt-4 max-w-2xl mx-auto font-body text-base sm:text-lg text-text-muted leading-relaxed">
              Order your favourite jar today without signing up or registering. Simple cart, transparent prepaid policy, and instant WhatsApp coordination.
            </p>

            <div className="relative z-10 mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/shop" className="w-full sm:w-auto">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto shadow-md hover:shadow-lg font-bold gap-2 text-base px-8"
                >
                  <span>Shop All Aanchar Varieties</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/payment-policy" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-2 border-olive text-olive hover:bg-olive hover:text-white font-medium text-base px-8 transition-colors"
                >
                  Read Payment Policy
                </Button>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
