import type { User, Role } from '@/types';

// Mock user database - Replace with real database in production
export const MOCK_USERS: Array<User & { password: string }> = [
  {
    id: '1',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin',
    password: '$2b$10$hQGLu1Odh3336wzaHTRpoO4wQUQMG0gVIqpYfvAgKdnDTOtWOnuRW',
  },
  {
    id: '2',
    email: 'manager@example.com',
    name: 'Manager User',
    role: 'manager',
    password: '$2b$10$J.R64ylWAfMBKdrIZyS66e4XgL3vccFBufvcHxo8StY2.sEsrP0Du',
  },
  {
    id: '3',
    email: 'viewer@example.com',
    name: 'Viewer User',
    role: 'viewer',
    password: '$2b$10$hxsIJIucG5HbIpAmEXzo6e16MFrQ0PC/GvUQ9JCWdaWB93kkK97za',
  },
];

/**
 * Find user by email
 */
export async function findUserByEmail(
  email: string
): Promise<(User & { password: string }) | null> {
  const user = MOCK_USERS.find((u) => u.email === email);
  return user || null;
}

/**
 * Find user by ID
 */
export async function findUserById(
  id: string
): Promise<User | null> {
  const user = MOCK_USERS.find((u) => u.id === id);
  if (!user) return null;
  
  // Remove password from returned user
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

/**
 * Check if user has required role
 */
export function hasRole(userRole: Role, requiredRole: Role): boolean {
  const roleHierarchy: Record<Role, number> = {
    admin: 3,
    manager: 2,
    viewer: 1,
  };

  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}
