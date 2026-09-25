import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Next.js Middleware for route protection.
 *
 * Uses a lightweight `auth_session` cookie as an auth indicator
 * (tokens themselves live in localStorage, inaccessible to middleware).
 *
 * The AppLayout additionally verifies the token with the backend on mount
 * and redirects to /login if the session is actually invalid, preventing
 * stale-cookie access to protected pages.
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

  // Authenticated user hitting auth pages ? redirect to dashboard
  if (hasAuthCookie && (pathname === '/login' || pathname === '/verify')) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Unauthenticated user hitting protected routes ? redirect to login
  // The AppLayout will do a real backend token verification as the second gate
  if (!hasAuthCookie && !isPublicRoute && pathname !== '/') {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    const response = NextResponse.redirect(loginUrl);
    // Clear any stale auth cookie to ensure clean state
    response.cookies.delete(AUTH_COOKIE);
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\..*$).*)',
  ],
};
