import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/layout/container';
import { routes } from '@/config/routes';

export function Cta() {
  return (
    <section>
      <Container className="py-16 text-center sm:py-24">
        <h2 className="text-3xl font-semibold tracking-tight">
          Ready to ship it?
        </h2>
        <p className="text-muted-foreground mx-auto mt-3 max-w-xl">
          Build once, upload the <code className="font-mono">out/</code> folder,
          and you are live.
        </p>
        <Button size="lg" className="mt-8" asChild>
          <Link href={routes.contact}>Get in touch</Link>
        </Button>
      </Container>
    </section>
  );
}
