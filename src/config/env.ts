function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function optional(name: string, fallback = ''): string {
  return process.env[name] ?? fallback;
}

export const env = {
  apiUrl: optional('NEXT_PUBLIC_API_URL', 'http://localhost:3000/api'),
  appUrl: optional('NEXT_PUBLIC_APP_URL', 'http://localhost:3000'),
  isProduction: process.env.NODE_ENV === 'production',
  isDevelopment: process.env.NODE_ENV === 'development',
} as const;

export function requireEnv(name: string): string {
  return required(name);
}
