import { AdminPanel } from '@/components/admin/admin-panel';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({
  title: 'Admin',
  pathname: routes.admin,
});

export default function AdminPage() {
  return <AdminPanel />;
}
