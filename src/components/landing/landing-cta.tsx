import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { routes } from '@/config/routes';

export function LandingCTA() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-primary p-12 text-center">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-radial from-primary-foreground/10 via-transparent to-transparent"
          aria-hidden="true"
        />
        <div className="relative">
          <h2 className="text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
            Start building on a solid foundation
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-primary-foreground/80">
            Clone the repo, run the dev server, and you are ready. No demo code
            to delete, no architecture to rewrite.
          </p>
          <div className="mt-8 flex justify-center">
            <Button
              size="lg"
              variant="secondary"
              asChild
            >
              <Link href={routes.register}>
                Get started now
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
