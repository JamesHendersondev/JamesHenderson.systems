import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

const robots = (): MetadataRoute.Robots => {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin', '/admin/*', '/*/admin', '/*/admin/*'],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
};

export default robots;
