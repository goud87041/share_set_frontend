'use client';

import { create } from 'zustand';
import { getSocket } from '@/lib/socket/socketClient';
import apiClient, { getAccessToken } from '@/lib/api/client';

export interface AppNotification {
  id: string;
  user_id: string;
  title: string;
  body: string;
  type: 'booking' | 'meetup' | 'message' | 'payment' | 'system';
  is_read: boolean;
  data?: Record<string, unknown>;
  created_at: string;
}

interface NotificationState {
  unreadCount: number;
  notifications: AppNotification[];
  isLoading: boolean;

  /* Actions */
  setUnreadCount: (count: number) => void;
  incrementUnread: () => void;
  addNotification: (notification: AppNotification) => void;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  fetchUnreadCount: () => Promise<void>;
  initSocketListeners: () => () => void;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  unreadCount: 0,
  notifications: [],
  isLoading: false,

  setUnreadCount: (count) => set({ unreadCount: Math.max(0, count) }),

  incrementUnread: () => set((state) => ({ unreadCount: state.unreadCount + 1 })),

  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications],
      unreadCount: notification.is_read ? state.unreadCount : state.unreadCount + 1,
    })),

  markAsRead: async (notificationId) => {
    // Optimistic update
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === notificationId ? { ...n, is_read: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    }));

    try {
      await apiClient.patch(`/notifications/${notificationId}/read`);
    } catch {
      // Graceful local handling
    }
  },

  markAllAsRead: async () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, is_read: true })),
      unreadCount: 0,
    }));

    try {
      await apiClient.post('/notifications/read-all');
    } catch {
      // Graceful local handling
    }
  },

  fetchUnreadCount: async () => {
    // Skip if user is not authenticated — avoids 401 spam
    if (!getAccessToken()) return;
    try {
      const res = await apiClient.get('/notifications/unread-count');
      const count = res.data?.unread_count ?? res.data?.count ?? 0;
      set({ unreadCount: count });
    } catch {
      // If endpoint not reached or mock
    }
  },

  initSocketListeners: () => {
    const socket = getSocket();
    if (!socket) return () => {};

    const handleNewNotification = (notification: AppNotification) => {
      get().addNotification(notification);
    };

    socket.on('notification.new', handleNewNotification);
    socket.on('notification:new', handleNewNotification);

    return () => {
      socket.off('notification.new', handleNewNotification);
      socket.off('notification:new', handleNewNotification);
    };
  },
}));
