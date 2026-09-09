export const USER_ROLES = ['admin', 'editor', 'user'] as const;

export type UserRole = (typeof USER_ROLES)[number];

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
}

/** What each role is allowed to do, most-privileged first. */
const ROLE_GRANTS: Record<UserRole, readonly UserRole[]> = {
  admin: ['admin', 'editor', 'user'],
  editor: ['editor', 'user'],
  user: ['user'],
};

/** `true` when `role` satisfies at least one of `required`. */
export function hasRole(
  role: UserRole | null | undefined,
  required: readonly UserRole[]
): boolean {
  if (!role) return false;
  const granted = ROLE_GRANTS[role];
  return required.some((needed) => granted.includes(needed));
}

export function isUserRole(value: unknown): value is UserRole {
  return (
    typeof value === 'string' &&
    (USER_ROLES as readonly string[]).includes(value)
  );
}
