import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';

/**
 * Signed-in and authentication pages must never be indexed. Anything listed
 * here is also excluded from `sitemap.xml` and disallowed in `robots.txt`.
 */
export const noIndexRoutes: readonly string[] = [
  '/components',
  '/login',
  '/register',
  '/dashboard',
  '/settings',
  '/admin',
];

export function isNoIndexRoute(pathname: string): boolean {
  return noIndexRoutes.some(
    (route) => route === pathname || pathname.startsWith(`${route}/`)
  );
}

interface BuildMetadataOptions {
  title?: string;
  description?: string;
  keywords?: string[];
  pathname?: string;
  images?: string[];
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description = siteConfig.description,
  keywords,
  pathname = '/',
  images,
  noIndex,
}: BuildMetadataOptions = {}): Metadata {
  const canonical = new URL(pathname, siteConfig.url).toString();
  const shouldIndex = !(noIndex ?? isNoIndexRoute(pathname));
  const ogImages = images ?? [siteConfig.ogImage];

  return {
    title,
    description,
    keywords: keywords ?? [...siteConfig.keywords],
    metadataBase: new URL(siteConfig.url),
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.creator }],
    creator: siteConfig.creator,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      url: canonical,
      siteName: siteConfig.name,
      title: title ?? siteConfig.name,
      description,
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: title ?? siteConfig.name,
      description,
      images: ogImages,
    },
    robots: {
      index: shouldIndex,
      follow: shouldIndex,
      googleBot: { index: shouldIndex, follow: shouldIndex },
    },
  };
}
