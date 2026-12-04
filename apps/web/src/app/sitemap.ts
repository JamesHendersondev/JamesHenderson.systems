import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { routing } from '@/i18n/routing';

const sitemap = (): MetadataRoute.Sitemap => {
  const lastModified = new Date();
  const routes = ['', '/archive'];
  const entries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    for (const locale of routing.locales) {
      const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;
      const path = `${prefix}${route}` || '/';

      entries.push({
        url: `${siteConfig.url}${path}`,
        lastModified,
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1.0 : 0.8,
      });
    }
  }

  return entries;
};

export default sitemap;
