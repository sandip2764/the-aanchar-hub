'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyCartProps {
  title?: string;
  description?: string;
  actionText?: string;
  actionHref?: string;
}

export function EmptyCart({
  title = 'Your cart is empty',
  description = "Looks like you haven't added any traditional pickles to your jar yet. Explore our handcrafted collection!",
  actionText = 'Explore Aanchar Collection',
  actionHref = '/shop',
}: EmptyCartProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center sm:py-24">
      <div className="relative mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-surface border-2 border-dashed border-border shadow-inner">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary-deep">
          <ShoppingBag className="h-10 w-10 text-primary-deep" strokeWidth={1.5} />
        </div>
      </div>

      <h3 className="font-heading text-2xl font-bold text-text sm:text-3xl">
        {title}
      </h3>

      <p className="mt-3 max-w-md font-body text-base text-text-muted leading-relaxed">
        {description}
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-4 items-center">
        <Link href={actionHref}>
          <Button size="lg" className="gap-2 shadow-md hover:shadow-lg">
            <span>{actionText}</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
        <Link href="/#our-story">
          <Button variant="outline" size="lg">
            Our Heritage & Story
          </Button>
        </Link>
      </div>
    </div>
  );
}
