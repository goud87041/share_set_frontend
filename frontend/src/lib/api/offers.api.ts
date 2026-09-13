import apiClient from './client';
import { Space } from './spaces.api';
import { User } from './auth.api';

/* ─── Types ─────────────────────────────────────────── */

export interface LocationPoint {
  name: string;
  lat: number;
  lng: number;
  geohash?: string;
  city?: string;
}

export type OfferStatus = 'active' | 'in_progress' | 'completed' | 'cancelled';

export interface Offer {
  id: string;
  provider_id: string;
  space_id: string;
  origin: LocationPoint;
  destination: LocationPoint;
  route_polyline?: string;
  departure_time: string;
  estimated_arrival_time?: string;
  available_capacity: number;
  price_per_unit: number;
  status: OfferStatus;
  description?: string;
  created_at: string;
  updated_at: string;
  provider?: User;
  space?: Space;
}

export interface ScoreBreakdown {
  origin_score: number;
  destination_score: number;
  time_score: number;
  route_overlap_score: number;
  rating_score: number;
  total_score: number;
}

export interface ScoredOffer extends Offer {
  match_score: number;
  score_breakdown?: ScoreBreakdown;
  distance_km?: number;
  duration_minutes?: number;
}

export interface CreateOfferPayload {
  space_id: string;
  origin: LocationPoint;
  destination: LocationPoint;
  departure_time: string;
  estimated_arrival_time?: string;
  available_capacity: number;
  price_per_unit: number;
  route_polyline?: string;
  description?: string;
}

export interface SearchOffersParams {
  origin_lat?: number;
  origin_lng?: number;
  dest_lat?: number;
  dest_lng?: number;
  departure_time?: string;
  capacity?: number;
  max_price?: number;
  radius_km?: number;
}

export interface MatchOffersParams {
  origin_lat: number;
  origin_lng: number;
  dest_lat: number;
  dest_lng: number;
  departure_time: string;
  capacity_needed: number;
  max_price?: number;
}

/* ─── API Methods ───────────────────────────────────── */

/**
 * Publish a new travel / space sharing offer.
 */
export async function createOffer(payload: CreateOfferPayload): Promise<Offer> {
  const { data } = await apiClient.post<Offer>('/offers', payload);
  return data;
}

/**
 * Search offers with geo bounding box or filter parameters.
 */
export async function searchOffers(params: SearchOffersParams): Promise<Offer[]> {
  const { data } = await apiClient.get<Offer[]>('/offers', { params });
  return data;
}

/**
 * Match offers using two-phase scoring engine.
 */
export async function matchOffers(params: MatchOffersParams): Promise<ScoredOffer[]> {
  const { data } = await apiClient.get<ScoredOffer[]>('/offers/match', { params });
  return data;
}

/**
 * Get offers created by current authenticated provider.
 */
export async function getMyOffers(): Promise<Offer[]> {
  const { data } = await apiClient.get<Offer[]>('/offers/mine');
  return data;
}

/**
 * Get single offer details by ID.
 */
export async function getOffer(id: string): Promise<ScoredOffer> {
  const { data } = await apiClient.get<ScoredOffer>(`/offers/${id}`);
  return data;
}

/**
 * Cancel an active offer.
 */
export async function cancelOffer(id: string): Promise<Offer> {
  const { data } = await apiClient.patch<Offer>(`/offers/${id}/cancel`);
  return data;
}
