import { hashPassword } from './password';

/**
 * Generate hashed passwords for demo users
 * Run this script to get hashed passwords for the mock users
 */
export async function generateDemoPasswords() {
  const passwords = {
    admin: await hashPassword('admin123'),
    manager: await hashPassword('manager123'),
    viewer: await hashPassword('viewer123'),
  };

  console.log('Demo Passwords (hashed):');
  console.log('Admin:', passwords.admin);
  console.log('Manager:', passwords.manager);
  console.log('Viewer:', passwords.viewer);

  return passwords;
}

// Demo credentials for easy reference
export const DEMO_CREDENTIALS = {
  admin: { email: 'admin@example.com', password: 'admin123' },
  manager: { email: 'manager@example.com', password: 'manager123' },
  viewer: { email: 'viewer@example.com', password: 'viewer123' },
};
