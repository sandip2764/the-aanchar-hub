import React from 'react';
import Link from 'next/link';
import { siteConfig } from '@/data/site-config';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Our Story', href: '/#our-story' },
  { label: 'Reviews', href: '/#reviews' },
];

const policyLinks = [
  { label: 'Payment Policy', href: '/policies/payment' },
  { label: 'Privacy Policy', href: '/policies/privacy' },
  { label: 'Terms & Conditions', href: '/policies/terms' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-olive-deep text-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-heading text-2xl font-bold text-background">
              The Aanchar Hub
            </h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-background/70">
              {siteConfig.tagline || 'Authentic homemade pickles crafted with love, tradition, and the finest ingredients.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-background">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-background/70 transition-colors duration-200 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-background">
              Policies
            </h4>
            <ul className="mt-4 space-y-3">
              {policyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-background/70 transition-colors duration-200 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-background">
              Contact Us
            </h4>
            <ul className="mt-4 space-y-3">
              {siteConfig.whatsappNumber && (
                <li>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-background/70 transition-colors duration-200 hover:text-primary"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              {siteConfig.contact?.email && (
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-body text-sm text-background/70 transition-colors duration-200 hover:text-primary"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-background/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="font-body text-sm text-background/60">
              Made with ❤️ in India
            </p>
            <p className="font-body text-sm text-background/60">
              &copy; {currentYear} The Aanchar Hub. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
