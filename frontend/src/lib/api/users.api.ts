import apiClient from './client';
import type { User } from './auth.api';

/* ─── Types ─────────────────────────────────────────── */

export interface UpdateProfilePayload {
  name?: string;
  avatar_url?: string;
  bio?: string;
}

/* ─── Users API Functions ───────────────────────────── */

/**
 * Get the currently authenticated user's profile.
 */
export async function getProfile(): Promise<User> {
  const { data } = await apiClient.get<User>('/users/me');
  return data;
}

/**
 * Update the current user's profile fields.
 */
export async function updateProfile(payload: UpdateProfilePayload): Promise<User> {
  const { data } = await apiClient.patch<User>('/users/me', payload);
  return data;
}

/**
 * Get a user's public profile by ID.
 */
export async function getPublicProfile(userId: string): Promise<User> {
  const { data } = await apiClient.get<User>(`/users/${userId}`);
  return data;
}

/**
 * Export all personal data (DPDP compliance).
 * Returns downloadable JSON blob.
 */
export async function exportData(): Promise<Blob> {
  const { data } = await apiClient.get('/users/me/export', {
    responseType: 'blob',
  });
  return data;
}

/**
 * Delete the current user's account (DPDP compliance).
 */
export async function deleteAccount(): Promise<void> {
  await apiClient.delete('/users/me');
}
