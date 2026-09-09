/**
 * Password hashing with PBKDF2-HMAC-SHA512 over the Web Crypto API.
 *
 * Web Crypto rather than bcrypt/argon2 because it needs no native module and
 * runs unchanged on Node, the edge runtime and any serverless platform.
 *
 * Argon2id is the stronger choice if you can afford a native dependency;
 * PBKDF2 at this iteration count is the strongest option that is available
 * everywhere. The stored format carries its own parameters, so raising the
 * iteration count later will not invalidate existing hashes.
 */

const ALGORITHM = 'PBKDF2';
const DIGEST = 'SHA-512';
/** OWASP's floor for PBKDF2-HMAC-SHA512 (2023). */
const ITERATIONS = 210_000;
const SALT_BYTES = 16;
const KEY_BITS = 512;

function toBase64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes));
}

function fromBase64(value: string): Uint8Array {
  return Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
}

async function derive(
  password: string,
  salt: Uint8Array,
  iterations: number
): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    ALGORITHM,
    false,
    ['deriveBits']
  );

  const bits = await crypto.subtle.deriveBits(
    { name: ALGORITHM, salt: salt as BufferSource, iterations, hash: DIGEST },
    key,
    KEY_BITS
  );

  return new Uint8Array(bits);
}

/** Returns `pbkdf2$sha512$<iterations>$<salt>$<hash>`, all base64. */
export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const hash = await derive(password, salt, ITERATIONS);
  return `pbkdf2$sha512$${ITERATIONS}$${toBase64(salt)}$${toBase64(hash)}`;
}

/** Compare without leaking how many bytes matched. */
function timingSafeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= (a[i] as number) ^ (b[i] as number);
  }
  return diff === 0;
}

export async function verifyPassword(
  password: string,
  stored: string
): Promise<boolean> {
  const [scheme, digest, iterations, salt, hash] = stored.split('$');

  if (
    scheme !== 'pbkdf2' ||
    digest !== 'sha512' ||
    !iterations ||
    !salt ||
    !hash
  ) {
    return false;
  }

  const rounds = Number.parseInt(iterations, 10);
  if (!Number.isSafeInteger(rounds) || rounds <= 0) return false;

  try {
    const candidate = await derive(password, fromBase64(salt), rounds);
    return timingSafeEqual(candidate, fromBase64(hash));
  } catch {
    return false;
  }
}

/** `true` when a stored hash was made with weaker parameters than we now use. */
export function needsRehash(stored: string): boolean {
  const rounds = Number.parseInt(stored.split('$')[2] ?? '0', 10);
  return !Number.isSafeInteger(rounds) || rounds < ITERATIONS;
}
