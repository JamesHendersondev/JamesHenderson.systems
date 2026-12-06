'use client';

import { Check, ChevronDown, Download } from 'lucide-react';
import { AnimatePresence, type Variants } from 'motion/react';
import * as m from 'motion/react-m';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import * as React from 'react';
import { MOTION_EASE } from '@/components/providers/motion-primitives';
import { siteConfig } from '@/config/site';
import { Link, usePathname } from '@/i18n/navigation';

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

const isNavLinkActive = (href: string, pathname: string): boolean => {
  if (href === '#biometric-overview') return pathname === '/';
  if (href === '/about') return pathname === '/about' || pathname.startsWith('/about/');
  if (href === '/contact') return pathname === '/contact' || pathname.startsWith('/contact/');
  if (href === '/archive') return pathname === '/archive' || pathname.startsWith('/archive/');
  if (href === '/substrate') return pathname === '/substrate' || pathname.startsWith('/substrate/');
  if (href === '/') return pathname === '/';
  if (href.startsWith('#')) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
};

const getNavHref = (target: string, currentPath: string): string => {
  if (!target.startsWith('#')) return target;
  if (currentPath !== '/') {
    return `/${target}`;
  }
  return target;
};

const NavLinkItem = ({ href, label, active, onNavigate }: NavLinkItemProps) => (
  <Link
    href={href}
    aria-current={active ? 'page' : undefined}
    onClick={onNavigate}
    className={`relative flex shrink-0 items-center justify-center rounded-xl px-2.5 py-2 text-center font-mono text-xs font-extrabold uppercase tracking-tight whitespace-nowrap transition-colors duration-200 lg:min-w-22 xl:min-w-24 ${
      active ? 'bg-white/6 text-white' : 'text-zinc-400 hover:bg-white/3 hover:text-white'
    }`}
  >
    <span>{label}</span>
    {active && (
      <span
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px mx-auto h-px w-4 rounded-full bg-primary-signal shadow-[0_0_8px_var(--color-primary-signal,#4d73ff)]"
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
    <div ref={dropdownRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="flex h-9 min-w-16 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/4 px-2 font-mono text-xs text-text-high transition-all hover:border-white/20 active:scale-95 sm:min-w-20 sm:px-2.5 md:h-10"
      >
        <span className="text-sm leading-none">{locale === 'de' ? '🇩🇪' : '🌐'}</span>
        <span className="font-bold uppercase tracking-wider">{locale}</span>
        <ChevronDown
          aria-hidden="true"
          className={`size-3 shrink-0 text-text-dim transition-transform duration-200 ${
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
            className="absolute top-full right-0 z-50 mt-2 flex w-48 flex-col gap-1 rounded-2xl border border-white/10 bg-black/95 p-1.5 shadow-2xl backdrop-blur-2xl"
          >
            <Link
              href={pathname}
              locale="en"
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-mono whitespace-nowrap transition-colors ${
                locale === 'en'
                  ? 'bg-primary-signal/15 font-bold text-white'
                  : 'text-text-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-sm leading-none">🌐</span>
                <span>{t('localeEn')}</span>
              </div>
              {locale === 'en' && <Check className="size-3.5 text-primary-signal" />}
            </Link>

            <Link
              href={pathname}
              locale="de"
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
      href: getNavHref('#biometric-overview', pathname),
      label: t('command'),
      active: isNavLinkActive('#biometric-overview', pathname),
    },
    {
      href: '/about',
      label: t('about'),
      active: isNavLinkActive('/about', pathname),
    },
    {
      href: '/contact',
      label: t('contact'),
      active: isNavLinkActive('/contact', pathname),
    },
    { href: '/archive', label: t('archive'), active: isNavLinkActive('/archive', pathname) },
  ];

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 top-4 z-50 flex max-w-full justify-center overflow-x-hidden px-3 sm:px-4 md:top-6"
    >
      <div className="pointer-events-auto flex max-w-full flex-col items-center gap-2 md:flex-row md:gap-2.5 lg:gap-4 xl:gap-6">
        <div className="flex max-w-full items-center gap-1.5 sm:gap-2 md:contents">
          <Link
            href="/"
            aria-label={`${siteConfig.name} Home`}
            className={`${PILL} flex h-11 w-20 shrink-0 items-center justify-center px-2.5 hover:border-primary-signal/40 sm:w-24 sm:px-3 md:order-1 md:h-14 md:w-24 lg:w-28 xl:w-32`}
          >
            <Image
              src="/logo.png"
              width={96}
              height={26}
              alt="James logo"
              priority
              style={{ width: 'auto' }}
              className="h-4.5 max-w-full object-contain sm:h-5 md:h-6"
            />
          </Link>

          <div
            className={`${PILL} flex h-11 shrink-0 items-center gap-2 px-2.5 sm:gap-2.5 sm:px-3 md:order-3 md:h-14 md:gap-2 lg:gap-3.5 md:px-3 lg:px-4`}
          >
            <a
              href={siteConfig.links.resume}
              download="James_Henderson_Resume.pdf"
              aria-label={t('downloadResume')}
              className="hidden sm:inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-primary-signal/40 bg-primary-signal/10 px-2 py-1.5 font-mono text-xs font-bold text-primary-signal uppercase whitespace-nowrap transition-all duration-150 hover:border-primary-signal hover:bg-primary-signal/20 hover:text-white hover:shadow-[0_0_16px_rgba(77,115,255,0.25)] active:scale-95 lg:px-2.5"
            >
              <Download aria-hidden="true" className="size-3 shrink-0" />
              <span>{t('resume')}</span>
            </a>

            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex size-5 shrink-0 items-center justify-center text-primary-signal transition-transform duration-150 hover:scale-110 active:scale-95"
            >
              <Image
                src="/icon/Linkedin.svg"
                width={18}
                height={18}
                alt="LinkedIn icon"
                priority
                className="size-4.5 shrink-0"
              />
            </a>

            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex size-5 shrink-0 items-center justify-center text-zinc-300 transition-all duration-150 hover:scale-110 hover:text-white active:scale-95"
            >
              <Image
                src="/icon/Github.svg"
                width={18}
                height={18}
                alt="GitHub icon"
                priority
                className="size-4.5 shrink-0"
              />
            </a>

            <LanguageDropdown />
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? 'Collapse navigation menu' : 'Expand navigation menu'}
            className={`${PILL} flex size-11 shrink-0 items-center justify-center text-primary-signal transition-transform duration-150 active:scale-95 md:hidden ${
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
          className={`${PILL} hidden shrink-0 items-center gap-0.5 p-1.5 md:order-2 md:flex md:h-14 lg:gap-1.5 lg:px-3 md:py-0`}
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
              className={`${PILL} flex w-full origin-top flex-col items-stretch gap-1 p-2 md:hidden`}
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

              <m.div variants={MENU_LINK_VARIANTS} className="mt-0.5 border-t border-white/5 pt-1">
                <a
                  href={siteConfig.links.resume}
                  download="James_Henderson_Resume.pdf"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-primary-signal/40 bg-primary-signal/15 px-3 py-2 text-center font-mono text-xs font-bold text-primary-signal uppercase"
                >
                  <Download aria-hidden="true" className="size-3.5" />
                  <span>{t('downloadResume')}</span>
                </a>
              </m.div>
            </m.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
