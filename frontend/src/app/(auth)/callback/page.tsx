'use client';

import { useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { getProfile } from '@/lib/api/users.api';
import { setTokens } from '@/lib/api/client';

/**
 * OAuth Callback Page
 *
 * Google redirects the browser to this page after successful authentication.
 * The backend appends tokens as query params:
 *   /auth/callback?access_token=...&refresh_token=...&id=...&email=...&name=...
 *
 * This page:
 *   1. Reads tokens from URL params
 *   2. Stores them in localStorage (via apiClient)
 *   3. Fetches the full user profile
 *   4. Hydrates the auth store
 *   5. Redirects to the dashboard
 */
function AuthCallbackContent() {
  const router = useRouter();
  const params = useSearchParams();
  const { login } = useAuthStore();
  const handledRef = useRef(false);

  useEffect(() => {
    if (handledRef.current) return;
    handledRef.current = true;

    const accessToken = params.get('access_token');
    const refreshToken = params.get('refresh_token');
    const error = params.get('error');

    if (error || !accessToken || !refreshToken) {
      // OAuth failed or tokens missing — send back to login
      router.replace(`/login?error=${error || 'missing_tokens'}`);
      return;
    }

    (async () => {
      try {
        // 1. Persist tokens so apiClient can use them
        setTokens(accessToken, refreshToken);

        // 2. Fetch full user profile from backend (with graceful fallback)
        let user;
        try {
          user = await getProfile();
        } catch {
          user = {
            id: params.get('id') || '',
            email: params.get('email') || '',
            name: params.get('name') || '',
            dpdp_consent: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };
        }

        // 3. Hydrate auth store (sets cookie + localStorage)
        login(user, accessToken, refreshToken);

        // 4. Navigate to dashboard via window.location to ensure cookie is read by Next.js middleware
        window.location.href = '/dashboard';
      } catch (err) {
        console.error('Callback error:', err);
        router.replace('/login?error=profile_fetch_failed');
      }
    })();
  }, [params, router, login]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        gap: '16px',
        fontFamily: 'Inter, sans-serif',
        background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
        color: '#e2e8f0',
      }}
    >
      {/* Animated spinner */}
      <div
        style={{
          width: 48,
          height: 48,
          border: '3px solid rgba(99,102,241,0.2)',
          borderTopColor: '#6366f1',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <p style={{ fontSize: 16, color: '#a0aec0' }}>Signing you in…</p>
    </div>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#94A3B8' }}>Authenticating...</div>}>
      <AuthCallbackContent />
    </Suspense>
  );
}
