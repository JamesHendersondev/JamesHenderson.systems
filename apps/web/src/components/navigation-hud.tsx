'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';
import { siteConfig } from '@/config/site';

const DOCK_PILL_STYLES =
  'bg-black rounded-2xl border border-zinc-900 backdrop-blur-md shadow-[inset_0px_1px_4px_0px_rgba(255,255,255,0.08)]';

export const NavigationHud = () => {
  const [open, setOpen] = React.useState<boolean>(false);
  const pathname = usePathname();

  const isLinkActive = (href: string): boolean => {
    if (href === '#biometric-overview' && pathname === '/') return true;
    if (href === '/archive' && pathname.startsWith('/archive')) return true;
    if (
      href === '#proof-of-build' &&
      (pathname.startsWith('/axiom-core') || pathname.startsWith('/sonderix-v1'))
    )
      return true;
    return false;
  };

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 md:top-6">
      <div className="flex w-full max-w-xs flex-col items-center gap-2 md:w-auto md:max-w-none md:flex-row md:gap-4 lg:gap-6">
        <div
          className={`${DOCK_PILL_STYLES} flex h-12 items-center justify-between gap-4 px-3 md:contents`}
        >
          <Link
            href="/"
            aria-label="James Armstrong Home"
            className={`${DOCK_PILL_STYLES} flex h-10 w-24 items-center justify-center px-4 transition-colors md:order-1 md:h-14 md:w-32 md:hover:border-primary-signal`}
          >
            <Image src="/logo.svg" width={80} height={24} alt="James logo" priority />
          </Link>

          <div
            className={`${DOCK_PILL_STYLES} flex h-10 items-center gap-3 px-3 md:order-3 md:h-14 md:gap-4 md:px-5`}
          >
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex items-center text-primary-signal transition-opacity hover:opacity-80"
            >
              <Image src="/icon/Linkedin.svg" width={18} height={18} alt="LinkedIn icon" priority />
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex items-center text-zinc-400 transition-colors hover:text-white"
            >
              <Image src="/icon/Github.svg" width={18} height={18} alt="GitHub icon" priority />
            </a>
          </div>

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
          className={`${DOCK_PILL_STYLES} w-full items-center justify-center gap-2 px-3 py-2 transition-all md:order-2 md:flex md:h-14 md:w-auto md:gap-8 md:px-8 ${
            open ? 'flex animate-in fade-in slide-in-from-top-1 duration-150' : 'hidden'
          }`}
        >
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-extrabold uppercase tracking-tight transition-colors md:px-3 md:text-sm ${
                isLinkActive(item.href) ? 'text-white' : 'text-zinc-500 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};
