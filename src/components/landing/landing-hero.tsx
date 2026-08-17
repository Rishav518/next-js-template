import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { routes } from '@/config/routes';

export function LandingHero() {
  return (
    <section className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 pb-24 pt-24 text-center md:pt-32">
      <Badge variant="secondary" className="gap-1.5 px-3 py-1">
        <Sparkles className="h-3 w-3" />
        Architecture template, not a demo app
      </Badge>

      <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
        A production-ready{' '}
        <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Next.js
        </span>{' '}
        starter architecture
      </h1>

      <p className="max-w-xl text-base text-muted-foreground md:text-lg">
        App Router, TypeScript, Zustand, role-based auth, centralized API
        services, a reusable UI library, and SEO built in. Build a static site
        or a complex dashboard — without removing demo code first.
      </p>

      <div className="flex flex-col items-center gap-3 sm:flex-row">
        <Button size="lg" asChild>
          <Link href={routes.register}>
            Get started
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <Link href="#features">Explore features</Link>
        </Button>
      </div>

      <div className="mt-12 w-full max-w-4xl">
        <div className="rounded-xl border border-border/60 bg-card/50 p-1 shadow-2xl">
          <div className="rounded-lg bg-background/80 p-6 text-left">
            <div className="mb-4 flex items-center gap-1.5">
              <div className="h-3 w-3 rounded-full bg-destructive/60" />
              <div className="h-3 w-3 rounded-full bg-warning/60" />
              <div className="h-3 w-3 rounded-full bg-success/60" />
            </div>
            <pre className="overflow-x-auto text-xs leading-relaxed text-muted-foreground">
              <code>{`src/
├── app/
│   ├── (auth)/        # login, register, forgot-password
│   ├── (dashboard)/   # dashboard, admin, manager
│   └── (static)/      # about, contact, services
├── components/
│   ├── ui/            # button, input, card, dialog...
│   └── common/        # Loading, EmptyState, ErrorState
├── services/
│   └── api/           # client + interceptor (token injection)
├── store/             # Zustand: auth.store, app.store
├── config/            # env, routes, seo, middleware
├── types/             # api, auth, common
└── middleware.ts      # route protection + roles`}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
