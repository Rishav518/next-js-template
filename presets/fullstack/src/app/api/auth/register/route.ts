import { db } from '@/server/db';
import { hashPassword } from '@/server/auth/password';
import { createSession } from '@/server/auth/session';
import { HttpError, created, parseBody, withRoute } from '@/server/http';
import { registerSchema } from '@/services/auth.service';

export const POST = withRoute(async (request) => {
  const { name, email, password } = await parseBody(request, registerSchema);

  if (await db.users.existsByEmail(email)) {
    // Registration necessarily reveals whether an email is taken — there is no
    // way to offer sign-up without it. Say so plainly rather than failing
    // opaquely; the mitigation is rate limiting, not vagueness.
    throw new HttpError(
      409,
      'That email is already registered.',
      'EMAIL_TAKEN'
    );
  }

  const user = await db.users.create({
    email,
    name,
    passwordHash: await hashPassword(password),
    // Never take the role from the request body — that is privilege
    // escalation by query string. New accounts always start as `user`.
    role: 'user',
  });

  await createSession({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  return created({ user });
});
