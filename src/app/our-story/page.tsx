import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Sun,
  Heart,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Flame,
  Award,
  CheckCircle2,
} from 'lucide-react';

export default function OurStoryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-olive/30 bg-surface px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-olive-deep shadow-xs">
          <Heart className="h-3.5 w-3.5 text-olive" />
          The Soul of Our Kitchen
        </div>
        <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-extrabold text-text">
          Our Heritage & Passion
        </h1>
        <p className="mt-4 font-body text-base sm:text-lg text-text-muted leading-relaxed">
          How a reverence for traditional Indian homemade recipes and sun-drenched rooftops gave rise to The Aanchar Hub.
        </p>
      </div>

      {/* Main Narrative Card */}
      <div className="rounded-2xl bg-surface border border-border p-8 sm:p-12 shadow-sm space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4 font-body text-base text-text-muted leading-relaxed">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text">
              The Lost Rhythm of Rooftop Pickling
            </h2>
            <p>
              Across India, the arrival of early summer once signaled a treasured cultural ritual. White cotton cloths draped over wide glazed ceramic <em>barnis</em>, raw mangoes drying in neat rows on bamboo mats, and the heady, sharp perfume of mustard oil blending with roasted fenugreek and kalonji.
            </p>
            <p>
              In our fast-paced lives, commercial supermarket shelves became flooded with mass-produced pickles packed with artificial acidity, excess preservatives, and industrial vinegar. The true depth — the slow warmth that only weeks under the Indian sun can coax out — began disappearing from everyday plates.
            </p>
            <p>
              <strong>The Aanchar Hub</strong> was founded to bring that nostalgia back. We set out with a dedicated mission: craft small batches of authentic traditional pickles using genuine time-tested methods, with zero compromise on ingredients.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl bg-background border border-border p-4 shadow-inner flex items-center justify-center" style={{ position: "relative" }}>
              <Image
                src="/images/hero-pickle-jar.svg"
                alt="Artisan Aanchar Jar"
                fill
                className="object-contain p-4"
              />
            </div>
          </div>
        </div>

        {/* The Four Pillars */}
        <div className="pt-8 border-t border-border">
          <h3 className="font-heading text-xl font-bold text-text mb-6 text-center">
            The Principles Behind Every Jar
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-background border border-border">
              <div className="flex items-center gap-3 mb-2">
                <Sun className="h-5 w-5 text-primary" />
                <h4 className="font-heading text-base font-bold text-text">Sun-Curing with Patience</h4>
              </div>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                We never rush fermentation. Our jars sit under natural daylight, allowing the spices and oil to slowly penetrate each piece of fruit and vegetable.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-background border border-border">
              <div className="flex items-center gap-3 mb-2">
                <Flame className="h-5 w-5 text-primary-deep" />
                <h4 className="font-heading text-base font-bold text-text">Cold-Pressed Mustard Oil</h4>
              </div>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                Real pungency (<em>jhaal</em>) that preserves food naturally and imparts the deep golden hue authentic to traditional North & East Indian cuisine.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-background border border-border">
              <div className="flex items-center gap-3 mb-2">
                <Sparkles className="h-5 w-5 text-olive" />
                <h4 className="font-heading text-base font-bold text-text">Hand-Ground Whole Spices</h4>
              </div>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                Fennel (saunf), mustard seeds (rai), fenugreek (methi), and nigella (kalonji) are dry roasted gently to release fragrant essential oils before grinding.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-background border border-border">
              <div className="flex items-center gap-3 mb-2">
                <ShieldCheck className="h-5 w-5 text-olive-deep" />
                <h4 className="font-heading text-base font-bold text-text">Pure & Unadulterated</h4>
              </div>
              <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                Zero synthetic colors, zero chemical acidity regulators, and zero unnecessary thickeners. Just produce, spices, salt, and pure oil.
              </p>
            </div>
          </div>
        </div>

        {/* Small Batch Promise Note */}
        <div className="p-6 rounded-xl bg-primary/10 border border-primary/20 text-xs sm:text-sm text-text text-center max-w-2xl mx-auto">
          <p className="font-semibold text-primary-deep mb-1">A Note on Batch Availability</p>
          <p className="text-text-muted leading-relaxed">
            Because we produce our pickles in limited seasonal batches, certain varieties like <em>Raw Turmeric</em> or <em>Stuffed Red Chilli</em> may occasionally be limited. We prioritize absolute quality over mass commercial scale.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <Link href="/shop">
          <Button size="lg" className="gap-2 shadow-md hover:shadow-lg font-bold">
            <span>Explore All 10 Pickle Varieties</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
