import { PageHeader } from '@/components/common/page-header';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';
import { requireUser } from '@/server/auth/guard';
import { formatDate } from '@/lib/format';

export const metadata = buildMetadata({
  title: 'Settings',
  pathname: routes.settings,
});

/**
 * `requireUser` is what protects this page. It reads and verifies the session
 * cookie, which also opts the route out of static prerendering — a page that
 * reads cookies cannot be built ahead of time.
 */
export default async function SettingsPage() {
  const user = await requireUser(routes.settings);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings"
        description="Account details, read from the session on the server."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Account</CardTitle>
          <CardDescription>
            Add your own forms here — this card just shows what the server
            knows.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground text-sm">Name</dt>
              <dd className="font-medium">{user.name}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-sm">Email</dt>
              <dd className="font-medium">{user.email}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-sm">Role</dt>
              <dd>
                <Badge variant="secondary">{user.role}</Badge>
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground text-sm">Member since</dt>
              <dd className="font-medium">{formatDate(user.createdAt)}</dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
