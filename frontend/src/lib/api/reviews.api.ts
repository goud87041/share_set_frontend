import apiClient from './client';

export interface Review {
  id: string;
  booking_id: string;
  reviewer_id: string;
  reviewee_id: string;
  rating: number;
  comment?: string;
  created_at: string;
  reviewer?: {
    id: string;
    name: string;
    avatar_url?: string;
  };
}

export interface CreateReviewPayload {
  booking_id: string;
  reviewee_id: string;
  rating: number;
  comment?: string;
}

export async function submitReview(payload: CreateReviewPayload): Promise<Review> {
  const res = await apiClient.post<Review>('/reviews', payload);
  return res.data;
}

export async function getUserReviews(userId: string): Promise<Review[]> {
  const res = await apiClient.get<Review[]>(`/reviews/user/${userId}`);
  return res.data;
}
