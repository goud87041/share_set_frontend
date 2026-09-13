import apiClient from './client';
import { Offer } from './offers.api';
import { User } from './auth.api';

/* ─── Types ─────────────────────────────────────────── */

export type BookingStatus =
  | 'pending'
  | 'accepted'
  | 'declined'
  | 'cancelled'
  | 'paid'
  | 'meetup_agreed'
  | 'in_progress'
  | 'completed';

export interface Booking {
  id: string;
  offer_id: string;
  seeker_id: string;
  provider_id: string;
  capacity_reserved: number;
  total_price: number;
  status: BookingStatus;
  pickup_address?: string;
  meetup_agreed_at?: string;
  started_at?: string;
  completed_at?: string;
  created_at: string;
  updated_at: string;
  offer?: Offer;
  seeker?: User;
  provider?: User;
}

export interface CreateBookingPayload {
  offer_id: string;
  capacity_reserved: number;
}

/* ─── API Methods ───────────────────────────────────── */

/**
 * Create a new seat reservation / booking request.
 */
export async function createBooking(
  offer_id: string,
  capacity_reserved: number,
): Promise<Booking> {
  const { data } = await apiClient.post<Booking>('/bookings', {
    offer_id,
    capacity_reserved,
  });
  return data;
}

/**
 * Get all bookings involving the current user (either seeker or provider).
 */
export async function getMyBookings(): Promise<Booking[]> {
  const { data } = await apiClient.get<Booking[]>('/bookings');
  return data;
}

/**
 * Get single booking details by ID.
 */
export async function getBooking(id: string): Promise<Booking> {
  const { data } = await apiClient.get<Booking>(`/bookings/${id}`);
  return data;
}

/**
 * Provider accepts a pending booking request.
 */
export async function acceptBooking(id: string): Promise<Booking> {
  const { data } = await apiClient.post<Booking>(`/bookings/${id}/accept`);
  return data;
}

/**
 * Provider declines a pending booking request.
 */
export async function declineBooking(id: string): Promise<Booking> {
  const { data } = await apiClient.post<Booking>(`/bookings/${id}/decline`);
  return data;
}

/**
 * Cancel a booking.
 */
export async function cancelBooking(id: string): Promise<Booking> {
  const { data } = await apiClient.post<Booking>(`/bookings/${id}/cancel`);
  return data;
}

/**
 * Start the trip (moves state from meetup_agreed to in_progress).
 */
export async function startTrip(id: string): Promise<Booking> {
  const { data } = await apiClient.post<Booking>(`/bookings/${id}/start`);
  return data;
}

/**
 * Mark trip completed.
 */
export async function completeTrip(id: string): Promise<Booking> {
  const { data } = await apiClient.post<Booking>(`/bookings/${id}/complete`);
  return data;
}
