import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  variant: 'Bestseller' | 'New' | 'Popular' | 'Limited';
  className?: string;
}

const variantStyles: Record<BadgeProps['variant'], string> = {
  Bestseller: 'bg-primary/10 text-primary-deep',
  New: 'bg-olive/10 text-olive-deep',
  Popular: 'bg-primary/10 text-primary-deep',
  Limited: 'bg-[#C43E3E]/10 text-[#C43E3E]',
};

export function Badge({ variant, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold font-body tracking-wide uppercase',
        variantStyles[variant],
        className
      )}
    >
      {variant}
    </span>
  );
}
