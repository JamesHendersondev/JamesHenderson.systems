'use client';

import { Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, type Variants } from 'motion/react';
import * as m from 'motion/react-m';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import * as React from 'react';
import { MOTION_EASE } from '@/components/providers/motion-primitives';
import { ScrambleText } from '@/components/ui';
import { siteConfig } from '@/config/site';

const PILL =
  'rounded-2xl border border-white/5 bg-black/95 transition-colors duration-200 hover:border-white/10';

const MENU_VARIANTS: Variants = {
  closed: {
    opacity: 0,
    y: -8,
    scale: 0.96,
    transition: { duration: 0.15, ease: MOTION_EASE },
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
  closed: { opacity: 0, y: -4 },
  open: { opacity: 1, y: 0, transition: { duration: 0.18, ease: MOTION_EASE } },
};

const DROPDOWN_VARIANTS: Variants = {
  closed: { opacity: 0, y: -6, scale: 0.96, transition: { duration: 0.12, ease: MOTION_EASE } },
  open: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.18, ease: MOTION_EASE } },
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
    className={`relative flex min-w-20 items-center justify-center rounded-xl px-2 py-2 text-center font-mono text-[11px] font-extrabold uppercase tracking-tight transition-colors duration-200 sm:min-w-22 md:min-w-26 md:text-sm ${
      active ? 'bg-white/6 text-white' : 'text-zinc-500 hover:bg-white/3 hover:text-white'
    }`}
  >
    <ScrambleText text={label} scrambleChars=".:" duration={0.65} className="truncate" />
    {active && (
      <span
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px mx-auto h-px w-4 rounded-full bg-primary-signal shadow-[0_0_8px_var(--color-primary-signal,#2e5bff)]"
      />
    )}
  </Link>
);

const LanguageDropdown = () => {
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const t = useTranslations('navbar');
  const pathname = usePathname();

  const cleanPath = pathname.replace(/^\/de/, '') || '/';
  const enHref = cleanPath;
  const deHref = `/de${cleanPath === '/' ? '' : cleanPath}`;

  React.useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="flex h-9 min-w-20 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/4 px-2.5 font-mono text-xs text-text-high transition-all hover:border-white/20 active:scale-95 md:h-10"
      >
        <span className="text-sm leading-none">{locale === 'de' ? '🇩🇪' : '🇺🇸'}</span>
        <span className="font-bold uppercase tracking-wider">{locale}</span>
        <ChevronDown
          aria-hidden="true"
          className={`size-3 text-text-dim transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-white' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <m.div
            variants={DROPDOWN_VARIANTS}
            initial="closed"
            animate="open"
            exit="closed"
            className="absolute right-0 top-full z-50 mt-2 flex w-48 flex-col gap-1 rounded-2xl border border-white/10 bg-black/95 p-1.5 shadow-2xl backdrop-blur-2xl"
          >
            <Link
              href={enHref}
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-mono whitespace-nowrap transition-colors ${
                locale === 'en'
                  ? 'bg-primary-signal/15 font-bold text-white'
                  : 'text-text-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-sm leading-none">🇺🇸</span>
                <span>{t('localeEn')}</span>
              </div>
              {locale === 'en' && <Check className="size-3.5 text-primary-signal" />}
            </Link>

            <Link
              href={deHref}
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-mono whitespace-nowrap transition-colors ${
                locale === 'de'
                  ? 'bg-primary-signal/15 font-bold text-white'
                  : 'text-text-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-sm leading-none">🇩🇪</span>
                <span>{t('localeDe')}</span>
              </div>
              {locale === 'de' && <Check className="size-3.5 text-primary-signal" />}
            </Link>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const NavigationHud = () => {
  const [open, setOpen] = React.useState<boolean>(false);
  const headerRef = React.useRef<HTMLElement>(null);
  const pathname = usePathname();
  const t = useTranslations('navbar');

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

  const navLinks = [
    {
      href: '#biometric-overview',
      label: t('command'),
      active: isNavLinkActive('#biometric-overview', pathname),
    },
    {
      href: '#arsenal-matrix',
      label: t('arsenal'),
      active: isNavLinkActive('#arsenal-matrix', pathname),
    },
    {
      href: '#proof-of-build',
      label: t('proof'),
      active: isNavLinkActive('#proof-of-build', pathname),
    },
    { href: '/archive', label: t('archive'), active: isNavLinkActive('/archive', pathname) },
  ];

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

            <LanguageDropdown />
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
