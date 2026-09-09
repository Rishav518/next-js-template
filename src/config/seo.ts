import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';

/** Paths that must never appear in search results or the sitemap. */
export const noIndexRoutes: readonly string[] = [
  // A component gallery is for you, not for search engines.
  '/components',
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

/**
 * Build a page's `Metadata`. Call it from every route's `metadata` export so
 * canonical URLs, Open Graph tags and robots directives stay consistent.
 */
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
