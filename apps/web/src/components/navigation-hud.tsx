'use client';

import Image from 'next/image';
import Link from 'next/link';
import * as React from 'react';

interface NavItem {
  readonly label: string;
  readonly href: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: 'COMMAND', href: '#biometric-overview' },
  { label: 'ARSENAL', href: '#arsenal-matrix' },
  { label: 'PROOF', href: '#proof-of-build' },
  { label: 'ARCHIVE', href: '/archive' },
] as const;

export function NavigationHud() {
  return (
    <header className="fixed top-6 inset-x-0 z-50 flex justify-center items-center px-4">
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="relative h-11 w-28 px-4 py-2 bg-surface-elevated rounded-xl shadow-[inset_0px_1px_4px_0px_rgba(255,255,255,0.10)] border border-border-default backdrop-blur-md flex items-center justify-center transition-all hover:border-primary-signal"
          aria-label="James Armstrong Home"
        >
          <div className="relative w-full h-6">
            <Image src="/logo.svg" fill alt="James logo" className="object-contain" priority />
          </div>
        </Link>

        <nav
          aria-label="Main Navigation"
          className="h-11 px-3 bg-surface-elevated rounded-xl shadow-[inset_0px_1px_4px_0px_rgba(255,255,255,0.10)] border border-border-default backdrop-blur-md flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono font-medium text-xs tracking-wider text-text-muted hover:text-text-high px-3 py-1.5 rounded-lg transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="relative h-11 w-11 bg-surface-elevated rounded-xl shadow-[inset_0px_1px_4px_0px_rgba(255,255,255,0.10)] border border-border-default backdrop-blur-md flex items-center justify-center transition-all hover:border-primary-signal hover:shadow-[0_0_15px_rgba(46,91,255,0.2)]"
          aria-label="LinkedIn Profile"
        >
          <div className="relative w-5 h-5">
            <Image src="/icon/Linkedin.svg" fill alt="LinkedIn icon" className="object-contain" />
          </div>
        </a>
      </div>
    </header>
  );
}
