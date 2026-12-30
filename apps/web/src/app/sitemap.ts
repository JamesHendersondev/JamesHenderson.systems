import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { getSystemLogs } from '@/features/archive/data/system-logs.data';
import { routing } from '@/i18n/routing';

const LAST_STATIC_UPDATE = new Date('2026-12-06T00:00:00.000Z');

const STATIC_ROUTES = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
  { path: '/about', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/privacy', priority: 0.5, changeFrequency: 'monthly' as const },
  { path: '/archive', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/axiom', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/sonderix', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/substrate', priority: 0.85, changeFrequency: 'monthly' as const },
  { path: '/ai-commit', priority: 0.85, changeFrequency: 'monthly' as const },
];

const sitemap = (): MetadataRoute.Sitemap => {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    const localePrefix = locale === routing.defaultLocale ? '' : `/${locale}`;

    for (const route of STATIC_ROUTES) {
      entries.push({
        url: `${siteConfig.url}${localePrefix}${route.path}` || `${siteConfig.url}/`,
        lastModified: LAST_STATIC_UPDATE,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      });
    }

    const logs = getSystemLogs(locale);
    for (const log of logs) {
      entries.push({
        url: `${siteConfig.url}${localePrefix}/archive/${log.slug}`,
        lastModified: new Date(log.publishedAt),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  return entries;
};

export default sitemap;
