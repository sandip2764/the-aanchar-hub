'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  variant?: 'default' | 'footer' | 'icon-only';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  asLink?: boolean;
}

export function Logo({
  variant = 'default',
  size = 'md',
  className = '',
  asLink = true,
}: LogoProps) {
  const iconSizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-10 w-10 md:h-11 md:w-11',
    lg: 'h-12 w-12 md:h-14 md:w-14',
  }[size];

  const titleSizeClasses = {
    sm: 'text-base font-bold',
    md: 'text-lg md:text-xl font-bold',
    lg: 'text-xl md:text-2xl font-extrabold',
  }[size];

  const isFooter = variant === 'footer';

  const logoContent = (
    <div className={cn('flex items-center gap-3 select-none group', className)}>
      {/* Modern Artisan Pickle Jar Emblem */}
      <div
        className={cn(
          'relative flex items-center justify-center rounded-xl overflow-hidden shadow-xs transition-transform duration-300 group-hover:scale-105 shrink-0',
          iconSizeClasses,
          isFooter ? 'bg-surface/10 border border-white/10' : 'bg-surface border border-border shadow-xs'
        )}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full p-1"
        >
          {/* Subtle Sun-burst rays at top */}
          <path
            d="M24 4.5 L24.6 6.5 L26.6 6.8 L25 8.1 L25.5 10 L24 8.9 L22.5 10 L23 8.1 L21.4 6.8 L23.4 6.5 Z"
            fill="#D9A62E"
          />

          {/* Cloth-tied Lid (Mathani) */}
          <ellipse cx="24" cy="11.5" rx="7.5" ry="2.2" fill="#3F4A2D" />
          <path
            d="M16.5 13.5 C18 11.5, 30 11.5, 31.5 13.5 L30.8 15.5 C28 15, 20 15, 17.2 15.5 Z"
            fill="#657044"
          />
          {/* Tied Golden Twine */}
          <path
            d="M17.5 15.2 C21.5 16, 26.5 16, 30.5 15.2"
            stroke="#D9A62E"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="15.5" r="1.1" fill="#D9A62E" />

          {/* Jar Neck Rim */}
          <path
            d="M16 18 C16 16.5, 18 15.5, 20.5 15.5 L27.5 15.5 C30 15.5, 32 16.5, 32 18 Z"
            fill="#F8F4E9"
            stroke="#E6DDCA"
            strokeWidth="0.8"
          />

          {/* Jar Body: Traditional Barni ceramic contour */}
          <path
            d="M15 19 C13.5 29, 15.5 37, 24 37 C32.5 37, 34.5 29, 33 19 Z"
            fill="#D9A62E"
          />
          {/* Rich Mustard Oil Core */}
          <path
            d="M17 21 C15.8 28.5, 17.5 35, 24 35 C30.5 35, 32.2 28.5, 31 21 Z"
            fill="#B9851C"
          />

          {/* Spice sparkles & whole spices inside jar */}
          <circle cx="21" cy="25" r="1.4" fill="#FFFDF7" opacity="0.9" />
          <circle cx="27" cy="27" r="1.2" fill="#FFFDF7" opacity="0.8" />
          <circle cx="23.5" cy="30" r="1.3" fill="#FFFDF7" opacity="0.9" />
          <circle cx="20" cy="31" r="0.9" fill="#FFFDF7" opacity="0.7" />

          {/* Glass reflection streak */}
          <path
            d="M18 22 C17.5 26, 18.2 30, 19.5 33"
            stroke="#FFFDF7"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.45"
          />
        </svg>
      </div>

      {/* Typography Lockup */}
      {variant !== 'icon-only' && (
        <div className="flex flex-col justify-center leading-tight">
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                'font-heading tracking-tight',
                titleSizeClasses,
                isFooter ? 'text-background' : 'text-text'
              )}
            >
              The Aanchar Hub
            </span>
          </div>
          <span
            className={cn(
              'font-body text-[9px] md:text-[10px] font-semibold tracking-wider uppercase',
              isFooter ? 'text-background/70' : 'text-olive-deep'
            )}
          >
            Artisan Indian Pickles
          </span>
        </div>
      )}
    </div>
  );

  if (asLink) {
    return (
      <Link href="/" className="inline-block focus:outline-none">
        {logoContent}
      </Link>
    );
  }

  return logoContent;
}
