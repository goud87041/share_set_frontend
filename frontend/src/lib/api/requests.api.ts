import apiClient from './client';
import { LocationPoint } from './offers.api';

/* ─── Types ─────────────────────────────────────────── */

export type RequestStatus = 'open' | 'matched' | 'expired' | 'cancelled';

export interface SeekerRequest {
  id: string;
  user_id: string;
  origin: LocationPoint;
  destination: LocationPoint;
  earliest_departure: string;
  latest_departure: string;
  capacity_needed: number;
  max_budget?: number;
  status: RequestStatus;
  matched_offer_id?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateRequestPayload {
  origin: LocationPoint;
  destination: LocationPoint;
  earliest_departure: string;
  latest_departure: string;
  capacity_needed: number;
  max_budget?: number;
}

/* ─── API Methods ───────────────────────────────────── */

/**
 * Post a standing demand request as a seeker.
 */
export async function createRequest(payload: CreateRequestPayload): Promise<SeekerRequest> {
  const { data } = await apiClient.post<SeekerRequest>('/requests', payload);
  return data;
}

/**
 * Get all requests posted by current user.
 */
export async function getMyRequests(): Promise<SeekerRequest[]> {
  const { data } = await apiClient.get<SeekerRequest[]>('/requests/mine');
  return data;
}

/**
 * Cancel an open seeker request.
 */
export async function cancelRequest(id: string): Promise<SeekerRequest> {
  const { data } = await apiClient.patch<SeekerRequest>(`/requests/${id}/cancel`);
  return data;
}
