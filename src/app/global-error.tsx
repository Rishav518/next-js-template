'use client';

import { ErrorState } from '@/components/common';
import { Button } from '@/components/ui/button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen items-center justify-center p-8">
          <ErrorState
            title="Something went wrong"
            description="An unexpected error occurred. Please try again."
            action={
              <Button onClick={reset} variant="outline">
                Try again
              </Button>
            }
          />
        </main>
      </body>
    </html>
  );
}
