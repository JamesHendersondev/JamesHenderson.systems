'use client';

import { ChevronDown } from 'lucide-react';
import { AnimatePresence, type Variants } from 'motion/react';
import * as m from 'motion/react-m';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import * as React from 'react';
import { MOTION_EASE } from '@/components/providers/motion-primitives';
import { siteConfig } from '@/config/site';
import { useContent, useCurrentLocale } from '@/content';

const PILL =
  'rounded-2xl border border-white/5 bg-black/95 transition-colors duration-200 hover:border-white/10';

const MENU_VARIANTS: Variants = {
  closed: {
    opacity: 0,
    y: -8,
    scale: 0.96,
    transition: {
      duration: 0.15,
      ease: MOTION_EASE,
    },
  },
  open: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.2,
      ease: MOTION_EASE,
      staggerChildren: 0.04,
      delayChildren: 0.04,
    },
  },
};

const MENU_LINK_VARIANTS: Variants = {
  closed: {
    opacity: 0,
    y: -4,
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.18,
      ease: MOTION_EASE,
    },
  },
};

interface NavLinkItemProps {
  readonly href: string;
  readonly label: string;
  readonly active: boolean;
  readonly onNavigate: () => void;
}

const isOverviewLink = (href: string): boolean =>
  href === '#biometric-overview' || href === '/#biometric-overview';

const isArchiveLink = (href: string): boolean => href === '/archive' || href === '/archive/';

const isProofOfBuildLink = (href: string): boolean =>
  href === '#proof-of-build' || href === '/#proof-of-build';

const isHashLink = (href: string): boolean => href.startsWith('#') || href.startsWith('/#');

const isArchivePath = (pathname: string): boolean =>
  pathname === '/archive' ||
  pathname.startsWith('/archive/') ||
  pathname === '/de/archive' ||
  pathname.startsWith('/de/archive/');

const isProjectPath = (pathname: string): boolean =>
  pathname.includes('/axiom-core') || pathname.includes('/sonderix-v1');

const matchesRoute = (href: string, pathname: string): boolean => {
  const normalizedHref = href.length > 1 ? href.replace(/\/+$/, '') : href;
  const normalizedPath = pathname.replace(/^\/de/, '') || '/';

  return normalizedPath === normalizedHref || normalizedPath.startsWith(`${normalizedHref}/`);
};

const isNavLinkActive = (href: string, pathname: string): boolean => {
  const normalizedPath = pathname.replace(/^\/de/, '') || '/';

  if (isOverviewLink(href)) return normalizedPath === '/';
  if (isArchiveLink(href)) return isArchivePath(pathname);
  if (isProofOfBuildLink(href)) return isProjectPath(pathname);
  if (href === '/') return normalizedPath === '/';
  if (isHashLink(href)) return false;

  return matchesRoute(href, pathname);
};

const NavLinkItem = ({ href, label, active, onNavigate }: NavLinkItemProps) => (
  <Link
    href={href}
    aria-current={active ? 'page' : undefined}
    onClick={onNavigate}
    className={`relative block rounded-xl px-3.5 py-2 font-mono text-[11px] font-extrabold uppercase tracking-tight transition-colors duration-200 md:px-4 md:text-sm ${
      active ? 'bg-white/6 text-white' : 'text-zinc-500 hover:bg-white/3 hover:text-white'
    }`}
  >
    {label}
    {active && (
      <span
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px mx-auto h-px w-4 rounded-full bg-primary-signal shadow-[0_0_8px_var(--color-primary-signal,#2e5bff)]"
      />
    )}
  </Link>
);

const LanguageSwitcher = () => {
  const locale = useCurrentLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = (nextLocale: 'en' | 'de') => {
    if (nextLocale === locale) return;

    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;

    const cleanPath = pathname.replace(/^\/de/, '') || '/';
    const targetPath = nextLocale === 'de' ? `/de${cleanPath === '/' ? '' : cleanPath}` : cleanPath;

    router.push(targetPath);
    router.refresh();
  };

  return (
    <div
      aria-label="Language Selector"
      className="flex items-center rounded-xl border border-white/10 bg-white/4 p-1 font-mono text-[10px]"
    >
      <button
        type="button"
        onClick={() => toggleLocale('en')}
        aria-pressed={locale === 'en'}
        className={`rounded-lg px-2 py-1 font-bold uppercase transition-all ${
          locale === 'en'
            ? 'bg-primary-signal text-white shadow-[0_0_10px_rgba(46,91,255,0.4)]'
            : 'text-text-muted hover:text-white'
        }`}
      >
        EN
      </button>
      <span className="px-0.5 text-text-dim">/</span>
      <button
        type="button"
        onClick={() => toggleLocale('de')}
        aria-pressed={locale === 'de'}
        className={`rounded-lg px-2 py-1 font-bold uppercase transition-all ${
          locale === 'de'
            ? 'bg-primary-signal text-white shadow-[0_0_10px_rgba(46,91,255,0.4)]'
            : 'text-text-muted hover:text-white'
        }`}
      >
        DE
      </button>
    </div>
  );
};

export const NavigationHud = () => {
  const [open, setOpen] = React.useState<boolean>(false);
  const headerRef = React.useRef<HTMLElement>(null);
  const pathname = usePathname();
  const content = useContent();

  const closeMenu = React.useCallback(() => {
    setOpen(false);
  }, []);

  React.useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, closeMenu]);

  const navLinks = content.nav.map((item) => ({
    href: item.href,
    label: item.label,
    active: isNavLinkActive(item.href, pathname),
  }));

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
            <Image
              src="/logo.svg"
              width={80}
              height={24}
              alt="James logo"
              priority
              style={{ width: 'auto', height: 'auto' }}
            />
          </Link>

          <div
            className={`${PILL} flex h-11 items-center gap-3 px-3 md:order-3 md:h-14 md:gap-4 md:px-4`}
          >
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex items-center text-primary-signal transition-transform duration-150 hover:scale-110 active:scale-95"
            >
              <Image src="/icon/Linkedin.svg" width={18} height={18} alt="LinkedIn icon" priority />
            </a>

            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex items-center text-zinc-400 transition-all duration-150 hover:scale-110 hover:text-white active:scale-95"
            >
              <Image src="/icon/Github.svg" width={18} height={18} alt="GitHub icon" priority />
            </a>

            <LanguageSwitcher />
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? 'Collapse navigation menu' : 'Expand navigation menu'}
            className={`${PILL} flex size-11 items-center justify-center text-primary-signal transition-transform duration-150 active:scale-95 md:hidden ${
              open ? 'border-primary-signal/30' : ''
            }`}
          >
            <ChevronDown
              aria-hidden="true"
              className={`size-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        <nav
          aria-label="Primary Navigation"
          className={`${PILL} hidden items-center gap-1 p-1.5 md:order-2 md:flex md:h-14 md:gap-2 md:px-3 md:py-0`}
        >
          {navLinks.map((link) => (
            <NavLinkItem
              key={link.href}
              href={link.href}
              label={link.label}
              active={link.active}
              onNavigate={closeMenu}
            />
          ))}
        </nav>

        <AnimatePresence>
          {open && (
            <m.nav
              key="mobile-nav"
              id="primary-nav"
              aria-label="Primary Navigation"
              variants={MENU_VARIANTS}
              initial="closed"
              animate="open"
              exit="closed"
              className={`${PILL} flex origin-top items-center gap-1 p-1.5 md:hidden`}
            >
              {navLinks.map((link) => (
                <m.div key={link.href} variants={MENU_LINK_VARIANTS}>
                  <NavLinkItem
                    href={link.href}
                    label={link.label}
                    active={link.active}
                    onNavigate={closeMenu}
                  />
                </m.div>
              ))}
            </m.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
