'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { PageHeader } from '@/components/common/page-header';
import { EmptyState } from '@/components/common/empty-state';
import { Loading } from '@/components/common/loading';
import { routes } from '@/config/routes';
import { useAuth } from '@/hooks/use-auth';

/**
 * Role gating without a server of your own.
 *
 * The check has to happen in the browser, which means it is a UX measure and
 * not a security one — anyone can edit client state. Whatever this page reads
 * must be authorised again by your API.
 */
export function AdminPanel() {
  const router = useRouter();
  const { isLoading, can } = useAuth();
  const allowed = can('admin');

  useEffect(() => {
    if (!isLoading && !allowed) {
      router.replace(routes.dashboard);
    }
  }, [isLoading, allowed, router]);

  if (isLoading) return <Loading message="Checking access…" />;
  if (!allowed) return null;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Admin"
        description="Only users with the admin role reach this page."
      />
      <EmptyState
        title="Nothing here yet"
        description="Add the admin tools your app needs."
      />
    </div>
  );
}
