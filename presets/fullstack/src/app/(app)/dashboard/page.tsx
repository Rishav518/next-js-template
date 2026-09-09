import { PageHeader } from '@/components/common/page-header';
import { CreatePostForm } from '@/components/posts/create-post-form';
import { PostsTable } from '@/components/posts/posts-table';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';
import { requireUser } from '@/server/auth/guard';
import { db } from '@/server/db';

export const metadata = buildMetadata({
  title: 'Dashboard',
  pathname: routes.dashboard,
});

/**
 * A server component. It reads the database directly rather than fetching its
 * own API — no HTTP round trip, no loading state, no client bundle for the
 * data. This is the reason to be full-stack.
 *
 * `requireUser` is what actually protects the page; middleware only redirects.
 */
export default async function DashboardPage() {
  const user = await requireUser(routes.dashboard);
  const posts = await db.posts.list({ page: 1, pageSize: 20 });

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome back, ${user.name.split(' ')[0]}`}
        description={`${posts.total} ${posts.total === 1 ? 'post' : 'posts'} in the database, read server-side.`}
      />

      <CreatePostForm />

      <PostsTable posts={posts.items} currentUserId={user.id} />
    </div>
  );
}
