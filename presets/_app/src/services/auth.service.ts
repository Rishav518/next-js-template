import { z } from 'zod';
import { api } from '@/lib/api';
import type { User } from '@/types/auth';

// Schemas do double duty: they validate the form and describe the payload.
export const loginSchema = z.object({
  email: z.email('Enter a valid email address.'),
  password: z.string().min(1, 'Enter your password.'),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, 'Your name must be at least 2 characters.'),
    email: z.email('Enter a valid email address.'),
    password: z
      .string()
      .min(8, 'Use at least 8 characters.')
      .regex(/[a-z]/, 'Include a lowercase letter.')
      .regex(/[A-Z]/, 'Include an uppercase letter.')
      .regex(/[0-9]/, 'Include a number.'),
    confirmPassword: z.string(),
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

export interface AuthResult {
  user: User;
}

export const authService = {
  login: (input: LoginInput) => api.post<AuthResult>('/auth/login', input),

  register: ({ confirmPassword: _confirm, ...input }: RegisterInput) =>
    api.post<AuthResult>('/auth/register', input),

  logout: () => api.post<{ success: true }>('/auth/logout'),

  /** Current session, or `null` when signed out. */
  me: () =>
    api
      .get<AuthResult>('/auth/me', { skipRefresh: true })
      .then((result) => result.user)
      .catch(() => null),
};
