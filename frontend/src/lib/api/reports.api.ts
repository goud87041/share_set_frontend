import apiClient from './client';

export type ReportReason =
  | 'harassment'
  | 'fraud'
  | 'no_show'
  | 'unsafe_vehicle'
  | 'dangerous_driving'
  | 'other';

export interface FileReportPayload {
  reported_user_id: string;
  booking_id?: string;
  reason: ReportReason;
  details: string;
}

export interface ReportResponse {
  id: string;
  reporter_id: string;
  reported_user_id: string;
  booking_id?: string;
  reason: ReportReason;
  details: string;
  status: 'pending' | 'reviewed' | 'resolved';
  created_at: string;
}

export async function fileReport(payload: FileReportPayload): Promise<ReportResponse> {
  const res = await apiClient.post<ReportResponse>('/reports', payload);
  return res.data;
}
