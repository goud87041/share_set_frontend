'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Bell,
  CheckCheck,
  MapPin,
  MessageSquare,
  CreditCard,
  Car,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { useNotificationStore, AppNotification } from '@/stores/notificationStore';
import { Button } from '@/components/ui/Button';
import styles from '@/components/notifications/notifications.module.css';

export default function NotificationsPage() {
  const router = useRouter();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    addNotification,
  } = useNotificationStore();

  // Seed realistic demo notifications if empty
  useEffect(() => {
    if (notifications.length === 0) {
      const demoItems: AppNotification[] = [
        {
          id: 'notif_1',
          user_id: 'usr_current',
          title: 'Meetup Location Agreed',
          body: 'Arun Kumar confirmed Sony World Signal, Koramangala as the pickup spot. Direct phone contact is unlocked.',
          type: 'meetup',
          is_read: false,
          data: { booking_id: 'bk_1' },
          created_at: new Date(Date.now() - 15 * 60000).toISOString(),
        },
        {
          id: 'notif_2',
          user_id: 'usr_current',
          title: 'UPI Escrow Deposited',
          body: 'Your booking payment of ₹320 is safely secured in Set Share escrow. Driver will receive payment upon arrival.',
          type: 'payment',
          is_read: false,
          data: { booking_id: 'bk_1' },
          created_at: new Date(Date.now() - 45 * 60000).toISOString(),
        },
        {
          id: 'notif_3',
          user_id: 'usr_current',
          title: 'New Message from Companion',
          body: '"I have reached the meetup spot near gate 2."',
          type: 'message',
          is_read: true,
          data: { booking_id: 'bk_1' },
          created_at: new Date(Date.now() - 3600000).toISOString(),
        },
        {
          id: 'notif_4',
          user_id: 'usr_current',
          title: 'Trip Confirmed',
          body: 'Your ride request for Koramangala ➔ Whitefield has been accepted by Arun Kumar.',
          type: 'booking',
          is_read: true,
          data: { booking_id: 'bk_1' },
          created_at: new Date(Date.now() - 24 * 3600000).toISOString(),
        },
      ];

      demoItems.forEach((item) => addNotification(item));
    }
  }, [notifications.length, addNotification]);

  const filteredNotifications = notifications.filter((n) => {
    if (filter === 'unread') return !n.is_read;
    return true;
  });

  const getNotificationIcon = (type: AppNotification['type']) => {
    switch (type) {
      case 'booking':
        return <Car size={18} />;
      case 'meetup':
        return <MapPin size={18} />;
      case 'message':
        return <MessageSquare size={18} />;
      case 'payment':
        return <CreditCard size={18} />;
      default:
        return <AlertCircle size={18} />;
    }
  };

  const getIconClass = (type: AppNotification['type']) => {
    switch (type) {
      case 'booking':
        return styles.iconBooking;
      case 'meetup':
        return styles.iconMeetup;
      case 'message':
        return styles.iconMessage;
      case 'payment':
        return styles.iconPayment;
      default:
        return styles.iconSystem;
    }
  };

  const handleCardClick = (n: AppNotification) => {
    if (!n.is_read) {
      markAsRead(n.id);
    }
    if (n.data?.booking_id) {
      router.push(`/bookings/${n.data.booking_id}`);
    }
  };

  return (
    <div className={styles.pageContainer}>
      {/* Header */}
      <div className={styles.pageHeader}>
        <div className={styles.pageTitleGroup}>
          <h1 className={styles.pageTitle}>Notifications Inbox</h1>
          <p className={styles.pageSubtitle}>
            Real-time trip updates, meetup alerts, and payment escrow notices
          </p>
        </div>

        {unreadCount > 0 && (
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<CheckCheck size={16} />}
            onClick={() => markAllAsRead()}
          >
            Mark all as read
          </Button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className={styles.controlsBar}>
        <div className={styles.filterTabs}>
          <button
            type="button"
            className={`${styles.filterTab} ${filter === 'all' ? styles.filterTabActive : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({notifications.length})
          </button>
          <button
            type="button"
            className={`${styles.filterTab} ${filter === 'unread' ? styles.filterTabActive : ''}`}
            onClick={() => setFilter('unread')}
          >
            Unread ({unreadCount})
          </button>
        </div>

        <span style={{ fontSize: '0.75rem', color: '#64748B' }}>
          Real-time sync active
        </span>
      </div>

      {/* Notifications List */}
      <div className={styles.groupSection}>
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((n) => (
            <div
              key={n.id}
              className={`${styles.notificationCard} ${
                !n.is_read ? styles.notificationUnread : ''
              }`}
              onClick={() => handleCardClick(n)}
              style={{ cursor: 'pointer' }}
            >
              <div
                className={`${styles.itemIcon}`}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                }}
              >
                <div className={`${styles.itemIcon} ${getIconClass(n.type)}`}>
                  {getNotificationIcon(n.type)}
                </div>
              </div>

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      color: '#F8FAFC',
                    }}
                  >
                    {n.title}
                  </h3>
                  <span style={{ fontSize: '0.75rem', color: '#64748B' }}>
                    {new Date(n.created_at).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>

                <p style={{ margin: 0, fontSize: '0.85rem', color: '#CBD5E1', lineHeight: 1.45 }}>
                  {n.body}
                </p>

                {Boolean(n.data?.booking_id) && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.75rem',
                      color: '#60A5FA',
                      marginTop: '0.35rem',
                    }}
                  >
                    <span>View Booking Details</span>
                    <ExternalLink size={12} />
                  </div>
                )}
              </div>

              {!n.is_read && <div className={styles.unreadDot} style={{ marginTop: 6 }} />}
            </div>
          ))
        ) : (
          <div className={styles.emptyState} style={{ padding: '4rem 1rem' }}>
            <Bell size={36} color="#475569" style={{ margin: '0 auto 1rem auto' }} />
            <div style={{ color: '#F8FAFC', fontWeight: 600 }}>No notifications to display</div>
            <div style={{ color: '#64748B', fontSize: '0.8rem', marginTop: 4 }}>
              You are all caught up! New alerts will appear here in real-time.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
