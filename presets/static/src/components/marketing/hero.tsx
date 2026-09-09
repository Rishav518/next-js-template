import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/layout/container';
import { routes } from '@/config/routes';
import { siteConfig } from '@/config/site';

export function Hero() {
  return (
    <section className="border-b">
      <Container className="py-20 sm:py-28">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          A static site that loads before you notice.
        </h1>
        <p className="text-muted-foreground mt-6 max-w-2xl text-lg text-pretty">
          {siteConfig.description}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <Link href={routes.pricing}>
              See pricing
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href={routes.contact}>Talk to us</Link>
          </Button>
          <Button size="lg" variant="ghost" asChild>
            <Link href={routes.components}>Components</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
