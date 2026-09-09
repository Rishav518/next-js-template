import Link from 'next/link';
import { Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Container } from '@/components/layout/container';
import { routes } from '@/config/routes';
import { pricingTiers } from '@/content/pricing';
import { formatCurrency } from '@/lib/format';
import { cn } from '@/lib/utils';

export function Pricing() {
  return (
    <section className="border-b">
      <Container className="py-16 sm:py-24">
        <h2 className="text-3xl font-semibold tracking-tight">Pricing</h2>
        <p className="text-muted-foreground mt-3 max-w-2xl">
          No usage metering, no surprise invoices.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card
              key={tier.id}
              className={cn(
                'flex flex-col',
                tier.featured && 'border-foreground/25 shadow-md'
              )}
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>{tier.name}</CardTitle>
                  {tier.featured ? <Badge>Most popular</Badge> : null}
                </div>
                <CardDescription>{tier.description}</CardDescription>
                <p className="pt-4">
                  <span className="text-3xl font-semibold tracking-tight">
                    {tier.price === 0 ? 'Free' : formatCurrency(tier.price)}
                  </span>
                  <span className="text-muted-foreground ml-1 text-sm">
                    {tier.cadence}
                  </span>
                </p>
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-2 text-sm">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check
                        className="text-success mt-0.5 size-4 shrink-0"
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button
                  className="w-full"
                  variant={tier.featured ? 'default' : 'outline'}
                  asChild
                >
                  <Link href={routes.contact}>{tier.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
