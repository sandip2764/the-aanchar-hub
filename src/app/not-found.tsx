import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-primary-deep mb-6">
        <Search className="h-12 w-12" />
      </div>

      <span className="font-heading text-6xl font-extrabold text-primary-deep">
        404
      </span>

      <h1 className="mt-4 font-heading text-2xl sm:text-3xl font-bold text-text">
        Pickle Jar Not Found
      </h1>

      <p className="mt-3 max-w-md font-body text-base text-text-muted leading-relaxed">
        The page or recipe you are looking for does not exist or has been moved to another shelf in our pantry.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-4">
        <Link href="/">
          <Button size="lg" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Button>
        </Link>
        <Link href="/shop">
          <Button variant="outline" size="lg">
            Browse All Pickles
          </Button>
        </Link>
      </div>
    </div>
  );
}
