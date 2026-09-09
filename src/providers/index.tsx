'use client';

import type { ReactNode } from 'react';
import { ThemeProvider } from './theme-provider';

/**
 * Every client-side provider the app needs, composed once. `RootLayout` renders
 * this so individual pages stay server components.
 *
 * `npm run setup` adds a data-fetching provider here for the `frontend` and
 * `fullstack` modes.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
