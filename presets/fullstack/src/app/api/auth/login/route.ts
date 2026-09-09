import { db } from '@/server/db';
import { createSession } from '@/server/auth/session';
import {
  hashPassword,
  needsRehash,
  verifyPassword,
} from '@/server/auth/password';
import { HttpError, json, parseBody, withRoute } from '@/server/http';
import { loginSchema } from '@/services/auth.service';

export const POST = withRoute(async (request) => {
  const { email, password } = await parseBody(request, loginSchema);

  const record = await db.users.findRecordByEmail(email);

  // Verify against a dummy hash when the user does not exist, so a missing
  // account and a wrong password take the same time to answer. Otherwise the
  // response time tells an attacker which emails are registered.
  const stored =
    record?.passwordHash ??
    'pbkdf2$sha512$210000$AAAAAAAAAAAAAAAAAAAAAA==$AAAAAAAAAAAAAAAAAAAAAA==';

  const valid = await verifyPassword(password, stored);

  if (!record || !valid) {
    throw new HttpError(
      401,
      'Incorrect email or password.',
      'INVALID_CREDENTIALS'
    );
  }

  // Opportunistically upgrade hashes made with older parameters.
  if (needsRehash(record.passwordHash)) {
    await db.users.updatePasswordHash(record.id, await hashPassword(password));
  }

  await createSession({
    userId: record.id,
    email: record.email,
    role: record.role,
  });

  const user = await db.users.findById(record.id);
  return json({ user });
});
