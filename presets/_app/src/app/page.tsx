import Link from 'next/link';
import { ArrowRight, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/layout/container';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';
import { siteConfig } from '@/config/site';

export const metadata = buildMetadata({ pathname: routes.home });

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Container className="flex min-h-[70dvh] flex-col justify-center py-16">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl text-lg">
            {siteConfig.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href={routes.dashboard}>
                Go to dashboard
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href={routes.login}>Sign in</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href={routes.components}>
                <LayoutGrid className="size-4" />
                Components
              </Link>
            </Button>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
