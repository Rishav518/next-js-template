import { PageHeader } from '@/components/common/page-header';
import { EmptyState } from '@/components/common/empty-state';
import { routes } from '@/config/routes';
import { buildMetadata } from '@/config/seo';

export const metadata = buildMetadata({
  title: 'Settings',
  pathname: routes.settings,
});

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings"
        description="Account and workspace preferences."
      />
      <EmptyState
        title="Nothing to configure yet"
        description="Add your settings forms here."
      />
    </div>
  );
}
