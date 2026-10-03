'use client';

import { cn } from '@acme/ui';
import { ChevronDown, ChevronUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';

const LINKEDIN_URL = 'https://linkedin.com';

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

const ISLAND_STYLES =
  'bg-surface-elevated rounded-xl border border-border-default backdrop-blur-md shadow-[inset_0px_1px_4px_0px_rgba(255,255,255,0.10)]';

export const NavigationHud = () => {
  const [open, setOpen] = React.useState<boolean>(false);
  const pathname = usePathname();

  const isLinkActive = (href: string): boolean => {
    if (href === '#biometric-overview' && pathname === '/') return true;
    if (href === '/archive' && pathname.startsWith('/archive')) return true;
    if (
      href === '#proof-of-build' &&
      (pathname.startsWith('/axiom-core') || pathname.startsWith('/sonderix-v1'))
    ) {
      return true;
    }
    return false;
  };

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 md:top-6">
      <div className="flex w-full max-w-xs flex-col items-center gap-1.5 md:w-auto md:max-w-none md:flex-row md:gap-2 lg:gap-3">
        <div
          className={cn(
            ISLAND_STYLES,
            'flex h-11 items-center justify-between gap-4 px-3 md:contents',
          )}
        >
          <Link
            href="/"
            aria-label="James Armstrong Home"
            className={cn(
              'relative h-5 w-20 transition-all',
              'md:order-1 md:h-11 md:w-28 md:px-4 md:py-2 md:flex md:items-center md:justify-center md:hover:border-primary-signal',
              'md:bg-surface-elevated md:rounded-xl md:border md:border-border-default md:backdrop-blur-md md:shadow-[inset_0px_1px_4px_0px_rgba(255,255,255,0.10)]',
            )}
          >
            <div className="relative h-full w-full">
              <Image src="/logo.svg" fill alt="James logo" className="object-contain" priority />
            </div>
          </Link>

          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className={cn(
              'relative h-5 w-5 transition-all',
              'md:order-3 md:h-11 md:w-11 md:flex md:items-center md:justify-center md:hover:border-primary-signal md:hover:shadow-[0_0_15px_rgba(46,91,255,0.2)]',
              'md:bg-surface-elevated md:rounded-xl md:border md:border-border-default md:backdrop-blur-md md:shadow-[inset_0px_1px_4px_0px_rgba(255,255,255,0.10)]',
            )}
          >
            <div className="relative h-full w-full md:h-5 md:w-5">
              <Image
                src="/icon/Linkedin.svg"
                fill
                alt="LinkedIn icon"
                className="object-contain md:p-3"
                priority
              />
            </div>
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? 'Collapse navigation menu' : 'Expand navigation menu'}
            className="flex items-center justify-center p-1 text-primary-signal transition-colors hover:text-text-high md:hidden"
          >
            {open ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </button>
        </div>

        <nav
          id="primary-nav"
          aria-label="Primary Navigation"
          className={cn(
            ISLAND_STYLES,
            'w-full items-center justify-center gap-1 px-2 py-1.5 transition-all',
            'md:order-2 md:flex md:h-11 md:w-auto md:px-3',
            open ? 'flex animate-in fade-in slide-in-from-top-1 duration-150' : 'hidden',
          )}
        >
          {NAV_ITEMS.map((item) => {
            const active = isLinkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  'rounded-lg px-2.5 py-1.5 font-mono text-[11px] tracking-wider transition-colors md:px-3 md:text-xs',
                  active
                    ? 'font-semibold text-text-high'
                    : 'font-medium text-text-muted hover:text-text-high',
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
