import { PageHeader } from '@/components/common/page-header';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';
import { requireRole } from '@/server/auth/guard';
import { db } from '@/server/db';
import { formatDate } from '@/lib/format';

export const metadata = buildMetadata({
  title: 'Admin',
  pathname: routes.admin,
});

/**
 * Role gating on the server. `requireRole` verifies the session and redirects
 * anyone without the role — so unlike a client-side check, the data below is
 * never sent to a browser that should not see it.
 */
export default async function AdminPage() {
  await requireRole(['admin'], routes.admin);
  const users = await db.users.list();

  return (
    <div className="space-y-8">
      <PageHeader
        title="Admin"
        description={`${users.length} registered ${users.length === 1 ? 'account' : 'accounts'}.`}
      />

      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="w-24">Role</TableHead>
              <TableHead className="w-36">Joined</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{user.name}</TableCell>
                <TableCell className="text-muted-foreground">
                  {user.email}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={user.role === 'admin' ? 'default' : 'secondary'}
                  >
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDate(user.createdAt)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
