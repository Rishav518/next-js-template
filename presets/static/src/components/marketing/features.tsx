import { Container } from '@/components/layout/container';
import { features } from '@/content/features';

export function Features() {
  return (
    <section id="features" className="border-b">
      <Container className="py-16 sm:py-24">
        <h2 className="text-3xl font-semibold tracking-tight">
          Built for the boring parts
        </h2>
        <p className="text-muted-foreground mt-3 max-w-2xl">
          The things you would otherwise wire up by hand on every project.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {features.map((feature) => (
            <div key={feature.title} className="flex gap-4">
              <feature.icon
                className="text-muted-foreground mt-0.5 size-5 shrink-0"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <h3 className="font-medium">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
