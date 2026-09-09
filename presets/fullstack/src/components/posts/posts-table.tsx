'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { EmptyState } from '@/components/common/empty-state';
import { formatRelativeTime } from '@/lib/format';
import { toErrorMessage } from '@/lib/api';
import { postsService } from '@/services/posts.service';
import { toast } from 'sonner';
import type { PostRecord } from '@/server/db';

interface PostsTableProps {
  /** Serialisable rows passed down from the server component. */
  posts: PostRecord[];
  currentUserId: string;
}

export function PostsTable({ posts, currentUserId }: PostsTableProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  if (posts.length === 0) {
    return (
      <EmptyState
        title="No posts yet"
        description="Create one above and it will appear here."
      />
    );
  }

  const remove = async (id: string) => {
    try {
      await postsService.remove(id);
      startTransition(() => router.refresh());
      toast.success('Post deleted.');
    } catch (error) {
      toast.error(toErrorMessage(error));
    }
  };

  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead className="w-28">Status</TableHead>
            <TableHead className="w-36">Created</TableHead>
            <TableHead className="w-16 text-right">
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.map((post) => (
            <TableRow key={post.id}>
              <TableCell className="font-medium">{post.title}</TableCell>
              <TableCell>
                <Badge variant={post.published ? 'default' : 'secondary'}>
                  {post.published ? 'Published' : 'Draft'}
                </Badge>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {formatRelativeTime(post.createdAt)}
              </TableCell>
              <TableCell className="text-right">
                {post.authorId === currentUserId ? (
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={isPending}
                    aria-label={`Delete ${post.title}`}
                    onClick={() => remove(post.id)}
                  >
                    <Trash2 className="text-destructive size-4" />
                  </Button>
                ) : null}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
