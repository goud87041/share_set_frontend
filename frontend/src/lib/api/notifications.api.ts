import apiClient from './client';
import { AppNotification } from '@/stores/notificationStore';

export interface GetNotificationsParams {
  unread_only?: boolean;
  limit?: number;
  offset?: number;
}

export async function getNotifications(
  params?: GetNotificationsParams
): Promise<AppNotification[]> {
  const res = await apiClient.get<AppNotification[]>('/notifications', { params });
  return res.data;
}

export async function getUnreadCount(): Promise<{ unread_count: number }> {
  const res = await apiClient.get<{ unread_count: number }>('/notifications/unread-count');
  return res.data;
}

export async function markNotificationRead(id: string): Promise<void> {
  await apiClient.patch(`/notifications/${id}/read`);
}

export async function markAllNotificationsRead(): Promise<void> {
  await apiClient.post('/notifications/read-all');
}
