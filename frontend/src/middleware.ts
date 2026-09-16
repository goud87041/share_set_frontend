import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Next.js Middleware for route protection.
 *
 * Note: Since we store tokens in localStorage (client-side),
 * this middleware uses a lightweight cookie-based flag that
 * gets set on login and cleared on logout. For a more robust
 * solution, consider HttpOnly cookies for token storage.
 *
 * Current strategy:
 * - Check for `auth_session` cookie as auth indicator
 * - Redirect unauthenticated users to /login for protected routes
 * - Redirect authenticated users away from /login to /dashboard
 */

const PUBLIC_ROUTES = ['/login', '/verify', '/privacy', '/terms', '/callback', '/auth/callback'];
const AUTH_COOKIE = 'auth_session';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip middleware for static files and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/favicon') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  const hasAuthCookie = request.cookies.has(AUTH_COOKIE);
  const isPublicRoute = PUBLIC_ROUTES.some((route) => pathname.startsWith(route));

  // Authenticated user hitting auth pages → redirect to dashboard
  if (hasAuthCookie && (pathname === '/login' || pathname === '/verify')) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Unauthenticated user hitting protected routes → redirect to login
  if (!hasAuthCookie && !isPublicRoute && pathname !== '/') {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder assets
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\..*$).*)',
  ],
};
