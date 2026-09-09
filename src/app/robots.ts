import type { MetadataRoute } from 'next';
import { noIndexRoutes } from '@/config/seo';
import { siteConfig } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: noIndexRoutes.length ? [...noIndexRoutes] : undefined,
    },
    sitemap: new URL('/sitemap.xml', siteConfig.url).toString(),
    host: siteConfig.url,
  };
}
