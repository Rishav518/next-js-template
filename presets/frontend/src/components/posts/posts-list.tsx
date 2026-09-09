'use client';

import { useQuery } from '@tanstack/react-query';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { EmptyState } from '@/components/common/empty-state';
import { ErrorState } from '@/components/common/error-state';
import { toErrorMessage } from '@/lib/api';
import { postKeys, postsService } from '@/services/posts.service';
import { formatRelativeTime } from '@/lib/format';

/**
 * The standard read pattern: `useQuery` with a key from the service module,
 * and an explicit branch for each of loading, error, empty and loaded.
 */
export function PostsList() {
  const params = { page: 1, pageSize: 10 };
  const posts = useQuery({
    queryKey: postKeys.list(params),
    queryFn: () => postsService.list(params),
  });

  if (posts.isPending) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }, (_, index) => (
          <Skeleton key={index} className="h-24 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (posts.isError) {
    return (
      <ErrorState
        title="Could not load posts"
        description={toErrorMessage(posts.error)}
        action={
          <Button variant="outline" onClick={() => posts.refetch()}>
            Retry
          </Button>
        }
      />
    );
  }

  if (posts.data.items.length === 0) {
    return (
      <EmptyState
        title="No posts yet"
        description="Create your first post and it will show up here."
      />
    );
  }

  return (
    <ul className="space-y-3">
      {posts.data.items.map((post) => (
        <li key={post.id}>
          <Card>
            <CardHeader className="flex-row items-start justify-between gap-4">
              <CardTitle className="text-base">{post.title}</CardTitle>
              <Badge variant={post.published ? 'default' : 'secondary'}>
                {post.published ? 'Published' : 'Draft'}
              </Badge>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-muted-foreground line-clamp-2 text-sm">
                {post.body}
              </p>
              <p className="text-muted-foreground text-xs">
                {formatRelativeTime(post.createdAt)}
              </p>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
