import apiClient from './client';

/* ─── Types ─────────────────────────────────────────── */

export interface OtpRequestPayload {
  email?: string;
  phone?: string;
  dpdp_consent: boolean;
}

export interface OtpVerifyPayload {
  email?: string;
  phone?: string;
  code: string;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}

export interface AuthResponse {
  user: User;
  tokens: AuthTokens;
}

export interface User {
  id: string;
  email: string;
  phone?: string;
  name?: string;
  avatar_url?: string;
  bio?: string;
  rating_avg?: number;
  rating_count?: number;
  dpdp_consent: boolean;
  created_at: string;
  updated_at: string;
}

/* ─── Auth API Functions ────────────────────────────── */

/**
 * Request OTP for email/phone authentication.
 * Requires DPDP Act 2023 consent flag.
 */
export async function requestOtp(payload: OtpRequestPayload) {
  const { data } = await apiClient.post('/auth/otp/request', payload);
  return data;
}

/**
 * Verify OTP code and receive auth tokens + user.
 */
export async function verifyOtp(payload: OtpVerifyPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/otp/verify', payload);
  return data;
}

/**
 * Refresh access token using the refresh token.
 */
export async function refreshToken(refresh_token: string): Promise<AuthTokens> {
  const { data } = await apiClient.post<AuthTokens>('/auth/token/refresh', {
    refresh_token,
  });
  return data;
}

/**
 * Logout and invalidate the current session.
 */
export async function logout() {
  const { data } = await apiClient.post('/auth/logout');
  return data;
}

/**
 * Get Google OAuth redirect URL.
 */
export function getGoogleAuthUrl(): string {
  const rawUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const origin = rawUrl.replace(/\/api\/v1\/?$/i, '').replace(/\/+$/, '');
  return `${origin}/auth/google`;
}
