import './globals.css';

import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { buildMetadata } from '@/config/seo';
import { siteConfig } from '@/config/site';
import { Providers } from '@/providers';
import { cn } from '@/lib/utils';

const sans = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = {
  ...buildMetadata({ pathname: '/' }),
  title: {
    default: siteConfig.name,
    template: `%s · ${siteConfig.name}`,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
};

/**
 * The header and footer live here rather than in each page, so every route
 * gets the same chrome and it is never re-rendered on navigation.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/*
        `suppressHydrationWarning` is not inherited from <html>, so <body>
        needs its own. Browser extensions (password managers, colour pickers,
        Grammarly) inject attributes onto <body> before React hydrates, which
        would otherwise report a mismatch the app cannot do anything about.
        It only silences this element's own attributes, not its children.
      */}
      <body
        suppressHydrationWarning
        className={cn(
          'flex min-h-dvh flex-col font-sans antialiased',
          sans.variable,
          mono.variable
        )}
      >
        <a
          href="#main"
          className="focus:bg-background focus:ring-ring sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:px-3 focus:py-2 focus:ring-2"
        >
          Skip to content
        </a>
        <Providers>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </Providers>
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
