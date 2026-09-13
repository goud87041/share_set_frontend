import apiClient from './client';
import { LocationPoint } from './offers.api';
import { User } from './auth.api';

/* ─── Types ─────────────────────────────────────────── */

export type ProposalStatus = 'proposed' | 'accepted' | 'rejected' | 'countered';

export interface MeetupProposal {
  id: string;
  booking_id: string;
  proposer_id: string;
  location: LocationPoint;
  proposed_time: string;
  notes?: string;
  status: ProposalStatus;
  created_at: string;
  updated_at: string;
  proposer?: User;
}

export interface ProposeLocationPayload {
  location: LocationPoint;
  proposed_time: string;
  notes?: string;
}

/* ─── API Methods ───────────────────────────────────── */

/**
 * Get the current active meetup proposal for a booking.
 */
export async function getActiveProposal(bookingId: string): Promise<MeetupProposal | null> {
  const { data } = await apiClient.get<MeetupProposal | null>(`/meetup/booking/${bookingId}`);
  return data;
}

/**
 * Get proposal negotiation history for a booking.
 */
export async function getProposalHistory(bookingId: string): Promise<MeetupProposal[]> {
  const { data } = await apiClient.get<MeetupProposal[]>(`/meetup/booking/${bookingId}/history`);
  return data;
}

/**
 * Propose a new or counter pickup meetup location.
 */
export async function proposeLocation(
  bookingId: string,
  payload: ProposeLocationPayload,
): Promise<MeetupProposal> {
  const { data } = await apiClient.post<MeetupProposal>(
    `/meetup/booking/${bookingId}/propose`,
    payload,
  );
  return data;
}

/**
 * Accept a meetup location proposal.
 */
export async function acceptProposal(proposalId: string): Promise<MeetupProposal> {
  const { data } = await apiClient.post<MeetupProposal>(`/meetup/proposal/${proposalId}/accept`);
  return data;
}

/**
 * Reject a meetup location proposal.
 */
export async function rejectProposal(proposalId: string): Promise<MeetupProposal> {
  const { data } = await apiClient.post<MeetupProposal>(`/meetup/proposal/${proposalId}/reject`);
  return data;
}
