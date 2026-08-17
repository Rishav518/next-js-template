import type { Metadata } from 'next';
import { isIndexableRoute, isNoIndexRoute } from '@/config/seo';

interface BuildMetadataOptions {
  title?: string;
  description?: string;
  keywords?: string[];
  pathname?: string;
  openGraph?: { images?: string[] };
}

export function buildMetadata({
  title,
  description = 'A clean, scalable, production-ready Next.js starter architecture.',
  keywords,
  pathname = '/',
  openGraph,
}: BuildMetadataOptions): Metadata {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
  const canonical = `${appUrl}${pathname}`;
  const shouldIndex = isIndexableRoute(pathname) && !isNoIndexRoute(pathname);

  return {
    title,
    description,
    keywords,
    metadataBase: new URL(appUrl),
    alternates: { canonical },
    openGraph: {
      title: title ?? 'Next.js Starter',
      description,
      url: canonical,
      siteName: 'Next.js Starter',
      images: openGraph?.images ?? [
        { url: 'https://bolt.new/static/og_default.png' },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: title ?? 'Next.js Starter',
      description,
      images: openGraph?.images ?? [
        { url: 'https://bolt.new/static/og_default.png' },
      ],
    },
    robots: {
      index: shouldIndex,
      follow: shouldIndex,
    },
  };
}
