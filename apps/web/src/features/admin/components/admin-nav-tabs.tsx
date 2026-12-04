'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';

export const AdminNavTabs = () => {
  const t = useTranslations('admin.nav');
  const pathname = usePathname();

  const tabs = [
    { href: '/admin', label: t('overview') },
    { href: '/admin/leads', label: t('leads') },
    { href: '/admin/telemetry', label: t('telemetry') },
    { href: '/admin/security', label: t('security') },
    { href: '/admin/logs', label: t('logs') },
  ];

  return (
    <nav
      aria-label="Admin Navigation Tabs"
      className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4 font-mono text-xs"
    >
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`rounded-lg px-3 py-1.5 font-bold uppercase transition-all ${
              isActive
                ? 'bg-primary-signal/15 text-primary-signal border border-primary-signal/40 shadow-[0_0_12px_rgba(46,91,255,0.2)]'
                : 'text-text-dim hover:text-white hover:bg-white/5'
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
};
