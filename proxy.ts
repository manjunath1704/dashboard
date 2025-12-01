import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken, getTokenFromCookies } from './lib/jwt';
import type { Role } from './types';

// Define protected routes and their required roles
const PROTECTED_ROUTES: Record<string, Role> = {
  '/dashboard/admin': 'admin',
  '/dashboard/manager': 'manager',
  '/dashboard/viewer': 'viewer',
  '/dashboard': 'viewer', // Metrics dashboard accessible to all authenticated users
  '/users': 'viewer', // Users page accessible to all authenticated users
  '/settings': 'viewer', // Settings accessible to all authenticated users
};

// Public routes that don't require authentication
const PUBLIC_ROUTES = ['/login', '/'];

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes
  if (PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.next();
  }

  // Get token from cookies
  const token = getTokenFromCookies(request.headers.get('cookie'));

  // Redirect to login if no token
  if (!token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Verify token
  const payload = await verifyToken(token);

  if (!payload) {
    // Invalid token - redirect to login
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    const response = NextResponse.redirect(loginUrl);
    
    // Clear invalid token
    response.cookies.set('auth-token', '', { maxAge: 0 });
    
    return response;
  }

  // Check if route requires specific role
  for (const [route, requiredRole] of Object.entries(PROTECTED_ROUTES)) {
    if (pathname.startsWith(route)) {
      const hasAccess = hasRoleAccess(payload.role, requiredRole);
      
      if (!hasAccess) {
        // User doesn't have required role - redirect to appropriate dashboard
        const redirectPath = getDashboardForRole(payload.role);
        return NextResponse.redirect(new URL(redirectPath, request.url));
      }
      
      break;
    }
  }

  return NextResponse.next();
}

/**
 * Check if user role has access to required role
 */
function hasRoleAccess(userRole: Role, requiredRole: Role): boolean {
  const roleHierarchy: Record<Role, number> = {
    admin: 3,
    manager: 2,
    viewer: 1,
  };

  return roleHierarchy[userRole] >= roleHierarchy[requiredRole];
}

/**
 * Get appropriate dashboard path for user role
 */
function getDashboardForRole(role: Role): string {
  return `/dashboard/${role}`;
}

// Configure which routes should use this middleware
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api/auth/* (auth endpoints)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files (images, etc.)
     */
    '/((?!api/auth|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
