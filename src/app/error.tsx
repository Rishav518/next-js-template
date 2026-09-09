'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/layout/container';
import { ErrorState } from '@/components/common/error-state';

/**
 * Catches render errors below the root layout. The layout, and therefore the
 * header, footer and providers, stays mounted.
 */
export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Swap this for your error reporter (Sentry, Axiom, …).
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[60dvh] items-center justify-center py-12">
      <ErrorState
        title="Something went wrong"
        description={
          error.digest
            ? `The page failed to render. Reference: ${error.digest}`
            : 'The page failed to render. Trying again may be enough.'
        }
        action={<Button onClick={reset}>Try again</Button>}
        className="max-w-md"
      />
    </Container>
  );
}
