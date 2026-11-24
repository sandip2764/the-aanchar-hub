import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap: Record<string, string> = {
  sm: 'h-3.5 w-3.5',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
};

export function StarRating({ rating, size = 'md', className }: StarRatingProps) {
  const clampedRating = Math.min(5, Math.max(0, Math.round(rating)));

  return (
    <div className={cn('inline-flex items-center gap-0.5', className)} aria-label={`${clampedRating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i < clampedRating;
        return (
          <Star
            key={i}
            className={cn(
              sizeMap[size],
              'transition-colors duration-200',
              filled
                ? 'fill-primary text-primary'
                : 'fill-none text-border'
            )}
          />
        );
      })}
    </div>
  );
}
