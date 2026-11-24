'use client';

import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuantitySelectorProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

export function QuantitySelector({
  quantity,
  onIncrement,
  onDecrement,
  min = 1,
  max = 10,
  size = 'md',
  className,
  disabled = false,
}: QuantitySelectorProps) {
  const isMin = quantity <= min;
  const isMax = quantity >= max;

  const sizeClasses = {
    sm: 'h-8 text-xs',
    md: 'h-10 text-sm',
    lg: 'h-12 text-base',
  };

  const buttonSizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const iconSizes = {
    sm: 14,
    md: 16,
    lg: 18,
  };

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-lg border border-border bg-surface shadow-sm overflow-hidden',
        sizeClasses[size],
        className
      )}
    >
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!isMin && !disabled) onDecrement();
        }}
        disabled={isMin || disabled}
        className={cn(
          'flex items-center justify-center text-text transition-colors duration-150',
          'hover:bg-background/80 active:bg-border/60',
          'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent',
          buttonSizeClasses[size]
        )}
        aria-label="Decrease quantity"
      >
        <Minus size={iconSizes[size]} />
      </button>

      <span
        className={cn(
          'flex min-w-[2.5rem] items-center justify-center font-semibold text-text select-none px-2',
          size === 'sm' && 'min-w-[2rem]',
          size === 'lg' && 'min-w-[3rem]'
        )}
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!isMax && !disabled) onIncrement();
        }}
        disabled={isMax || disabled}
        className={cn(
          'flex items-center justify-center text-text transition-colors duration-150',
          'hover:bg-background/80 active:bg-border/60',
          'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent',
          buttonSizeClasses[size]
        )}
        aria-label="Increase quantity"
      >
        <Plus size={iconSizes[size]} />
      </button>
    </div>
  );
}
