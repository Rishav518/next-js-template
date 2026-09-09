import { destroySession } from '@/server/auth/session';
import { json, withRoute } from '@/server/http';

export const POST = withRoute(async () => {
  await destroySession();
  return json({ success: true });
});
