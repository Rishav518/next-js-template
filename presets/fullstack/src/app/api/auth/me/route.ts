import { json, withRoute } from '@/server/http';
import { requireApiUser } from '@/server/auth/guard';

export const GET = withRoute(async () => {
  const user = await requireApiUser();
  return json({ user });
});
