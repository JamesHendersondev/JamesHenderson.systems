'use client';

import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';
import { siteConfig } from '@/config/site';

const PILL =
  'rounded-2xl border border-white/5 bg-black/90 backdrop-blur-xl transition-colors duration-200 hover:border-white/9';

export const NavigationHud = () => {
  const [open, setOpen] = React.useState<boolean>(false);
  const headerRef = React.useRef<HTMLElement>(null);
  const pathname = usePathname();

  React.useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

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
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 md:top-6"
    >
      <div className="flex flex-col items-center gap-2 md:flex-row md:gap-4 lg:gap-6">
        <div className="flex items-center gap-2 md:contents">
          <Link
            href="/"
            aria-label={`${siteConfig.name} Home`}
            className={`${PILL} flex h-11 w-24 items-center justify-center px-4 hover:border-primary-signal/40 md:order-1 md:h-14 md:w-32`}
          >
            <Image src="/logo.svg" width={80} height={24} alt="James logo" priority />
          </Link>

          <div
            className={`${PILL} flex h-11 items-center gap-4 px-4 md:order-3 md:h-14 md:gap-5 md:px-5`}
          >
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex items-center text-primary-signal transition-transform duration-200 hover:scale-110"
            >
              <Image src="/icon/Linkedin.svg" width={18} height={18} alt="LinkedIn icon" priority />
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex items-center text-zinc-400 transition-all duration-200 hover:scale-110 hover:text-white"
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
            className={`${PILL} flex size-11 items-center justify-center text-primary-signal active:scale-95 md:hidden ${
              open ? 'border-primary-signal/30' : ''
            }`}
          >
            <ChevronDown
              className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        <nav
          id="primary-nav"
          aria-label="Primary Navigation"
          className={`${PILL} items-center gap-1 p-1.5 md:order-2 md:flex md:h-14 md:gap-2 md:px-3 md:py-0 ${
            open ? 'flex animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200' : 'hidden'
          }`}
        >
          {siteConfig.navItems.map((item) => {
            const active = isLinkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className={`relative rounded-xl px-3.5 py-2 font-mono text-[11px] font-extrabold uppercase tracking-tight transition-all duration-200 md:px-4 md:text-sm ${
                  active
                    ? 'bg-white/6 text-white'
                    : 'text-zinc-500 hover:bg-white/3 hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px mx-auto h-px w-4 rounded-full bg-primary-signal shadow-[0_0_8px_var(--color-primary-signal,#2563ff)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
