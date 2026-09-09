'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Container } from '@/components/layout/container';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { UserMenu } from '@/components/auth/user-menu';
import { siteConfig } from '@/config/site';
import { useAuth } from '@/hooks/use-auth';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

/** Header, sidebar navigation and content well for the signed-in area. */
export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { can } = useAuth();

  // Hiding a link the user cannot follow is a courtesy, not a control — the
  // page itself is what enforces the role.
  const nav = siteConfig.appNav.filter(
    (item) => !('roles' in item) || can(...item.roles)
  );

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-background/80 sticky top-0 z-40 border-b backdrop-blur-sm">
        <Container className="flex h-14 items-center justify-between gap-4">
          <Link href="/" className="font-semibold tracking-tight">
            {siteConfig.name}
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <UserMenu />
          </div>
        </Container>
      </header>

      <Container className="flex flex-1 gap-8 py-8">
        <nav
          className="hidden w-48 shrink-0 flex-col gap-1 md:flex"
          aria-label="Application"
        >
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'rounded-md px-3 py-2 text-sm transition-colors',
                  active
                    ? 'bg-accent text-accent-foreground font-medium'
                    : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        <main id="main" className="min-w-0 flex-1">
          {children}
        </main>
      </Container>
    </div>
  );
}
