'use client';

import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/common/empty-state';
import { ErrorState } from '@/components/common/error-state';
import { Loading } from '@/components/common/loading';
import { PageHeader } from '@/components/common/page-header';
import {
  ShowcaseItem,
  ShowcaseSection,
} from '@/components/showcase/showcase-section';

export function DemosFeedback() {
  return (
    <ShowcaseSection
      id="feedback"
      title="Feedback & states"
      description="Toasts, plus the shared states in src/components/common/ that every list and page should use."
    >
      <ShowcaseItem
        name="Toaster (sonner)"
        file="ui/sonner"
        exports={['Toaster']}
        description="Toaster is already mounted once in the root layout. To raise a toast anywhere, import `toast` from 'sonner' directly."
      >
        <Button variant="outline" onClick={() => toast('Event created')}>
          Default
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.success('Changes saved')}
        >
          Success
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast.error('Could not save', {
              description: 'The server rejected the request.',
            })
          }
        >
          Error
        </Button>
        <Button
          variant="outline"
          onClick={() =>
            toast('Post deleted', {
              action: { label: 'Undo', onClick: () => toast('Restored') },
            })
          }
        >
          With action
        </Button>
      </ShowcaseItem>

      <ShowcaseItem
        name="PageHeader"
        file="common/page-header"
        exports={['PageHeader']}
        description="The title block for any page. Lives in src/components/common/, not ui/."
        className="block"
      >
        <PageHeader
          title="Invoices"
          description="Everything billed this quarter."
          actions={<Button size="sm">New invoice</Button>}
        />
      </ShowcaseItem>

      <ShowcaseItem
        name="EmptyState"
        file="common/empty-state"
        exports={['EmptyState']}
        description="Show this instead of a blank area when a list has no rows yet."
        className="block"
      >
        <EmptyState
          title="No invoices yet"
          description="Once you bill a client, it will appear here."
          action={<Button size="sm">Create invoice</Button>}
        />
      </ShowcaseItem>

      <ShowcaseItem
        name="ErrorState"
        file="common/error-state"
        exports={['ErrorState']}
        description="For a failed fetch. Always give the user a way to retry."
        className="block"
      >
        <ErrorState
          title="Could not load invoices"
          description="The request timed out after 15 seconds."
          action={
            <Button size="sm" variant="outline">
              Retry
            </Button>
          }
        />
      </ShowcaseItem>

      <ShowcaseItem
        name="Loading"
        file="common/loading"
        exports={['Loading']}
        description="A centred spinner with a live region, so screen readers announce it. Prefer Skeleton when you know the shape of what is coming."
        className="block"
      >
        <div className="rounded-lg border py-10">
          <Loading message="Loading invoices…" />
        </div>
      </ShowcaseItem>
    </ShowcaseSection>
  );
}
