export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
  MANAGER = 'MANAGER',
}

export const ALL_ROLES = Object.values(UserRole);

export const ROLE_HIERARCHY: Record<UserRole, UserRole[]> = {
  [UserRole.ADMIN]: [UserRole.ADMIN, UserRole.MANAGER, UserRole.USER],
  [UserRole.MANAGER]: [UserRole.MANAGER, UserRole.USER],
  [UserRole.USER]: [UserRole.USER],
};

export function hasRole(
  userRole: UserRole | undefined,
  requiredRoles: UserRole[]
): boolean {
  if (!userRole) return false;
  return requiredRoles.some(
    (role) => ROLE_HIERARCHY[userRole]?.includes(role) ?? false
  );
}
