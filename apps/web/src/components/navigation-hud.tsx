'use client';

import { FileDown, Linkedin, Menu, X } from 'lucide-react';
import Link from 'next/link';
import * as React from 'react';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: 'COMMAND', href: '#biometric-overview' },
  { label: 'ARSENAL', href: '#arsenal-matrix' },
  { label: 'PROOF', href: '#proof-of-build' },
  { label: 'ARCHIVE', href: '/archive' },
];

export function NavigationHud() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeHash, setActiveHash] = React.useState('COMMAND');

  React.useEffect(() => {
    const handleHashChange = () => {
      const current = window.location.hash.replace('#', '').toUpperCase();
      if (current) {
        setActiveHash(current);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-border-default,#27272A)] bg-[rgba(5,5,5,0.80)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Wordmark Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2 font-mono text-lg font-bold tracking-widest text-[var(--color-primary-signal,#2E5BFF)] transition-transform duration-100 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-signal,#2E5BFF)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
          aria-label="James Armstrong Home - System Command Center"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--color-primary-signal,#2E5BFF)] group-hover:animate-ping" />
          <span>JAMES</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Global System Telemetry Navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHash === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveHash(item.label)}
                className={`relative px-4 py-2 font-mono text-xs font-medium tracking-wider transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-signal,#2E5BFF)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${
                  isActive
                    ? 'text-[var(--color-text-high,#FFFFFF)]'
                    : 'text-[var(--color-text-muted,#888888)] hover:text-[var(--color-text-high,#FFFFFF)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-2 -bottom-[19px] h-[2px] bg-[var(--color-primary-signal,#2E5BFF)] shadow-[0_0_8px_rgba(46,91,255,0.8)]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Quick Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://linkedin.com/in/james"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="James Armstrong LinkedIn Profile"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--color-border-default,#27272A)] bg-[var(--color-bg-elevated,#0F0F12)] text-[var(--color-primary-signal,#2E5BFF)] transition-all duration-150 hover:border-[var(--color-primary-signal,#2E5BFF)] hover:shadow-[0_0_15px_rgba(46,91,255,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-signal,#2E5BFF)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href="/James_Armstrong_Resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-md border border-[var(--color-primary-signal,#2E5BFF)] bg-[var(--color-bg-elevated,#0F0F12)] px-3.5 py-1.5 font-mono text-xs font-medium tracking-wider text-[var(--color-text-high,#FFFFFF)] transition-all duration-150 hover:bg-[var(--color-primary-signal,#2E5BFF)] hover:shadow-[0_0_20px_rgba(46,91,255,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-signal,#2E5BFF)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
          >
            <FileDown className="h-3.5 w-3.5 text-[var(--color-primary-signal,#2E5BFF)] group-hover:text-white" />
            <span>[ DOWNLOAD_RESUME ]</span>
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-[var(--color-border-default,#27272A)] bg-[var(--color-bg-elevated,#0F0F12)] text-[var(--color-text-high,#FFFFFF)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-signal,#2E5BFF)]"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      {mobileMenuOpen && (
        <div className="border-b border-[var(--color-border-default,#27272A)] bg-[var(--color-bg-elevated,#0F0F12)] px-4 py-6 md:hidden animate-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md border border-transparent px-3 py-2 font-mono text-sm font-medium tracking-wider text-[var(--color-text-high,#FFFFFF)] hover:border-[var(--color-border-default,#27272A)] hover:bg-[var(--color-bg-surface-hover,#18181B)]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-2 border-t border-[var(--color-border-default,#27272A)] pt-4">
              <a
                href="/James_Armstrong_Resume.pdf"
                download
                className="flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[var(--color-primary-signal,#2E5BFF)] bg-[var(--color-primary-dim,#1A2B66)] font-mono text-xs font-semibold tracking-wider text-[var(--color-text-high,#FFFFFF)]"
              >
                <FileDown className="h-4 w-4 text-[var(--color-primary-signal,#2E5BFF)]" />
                <span>[ DOWNLOAD_RESUME ]</span>
              </a>
              <a
                href="https://linkedin.com/in/james"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[var(--color-border-default,#27272A)] bg-[var(--color-bg-base,#050505)] font-mono text-xs text-[var(--color-text-muted,#888888)]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LINKEDIN_PROFILE</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
