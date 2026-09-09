import { PageHeader } from '@/components/common/page-header';
import { PostsList } from '@/components/posts/posts-list';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({
  title: 'Dashboard',
  pathname: routes.dashboard,
});

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Data fetched from your API through the typed service layer."
      />
      <PostsList />
    </div>
  );
}
