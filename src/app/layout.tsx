import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { buildMetadata } from '@/config/seo-metadata';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = buildMetadata({
  pathname: '/',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
