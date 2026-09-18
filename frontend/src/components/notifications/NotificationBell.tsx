'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bell,
  MapPin,
  MessageSquare,
  CreditCard,
  Car,
  AlertCircle,
} from 'lucide-react';
import { useNotificationStore, AppNotification } from '@/stores/notificationStore';
import styles from './notifications.module.css';

export const NotificationBell: React.FC = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    unreadCount,
    notifications,
    markAsRead,
    markAllAsRead,
    fetchUnreadCount,
    initSocketListeners,
  } = useNotificationStore();

  useEffect(() => {
    fetchUnreadCount();
    const cleanup = initSocketListeners();
    return () => cleanup();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getNotificationIcon = (type: AppNotification['type']) => {
    switch (type) {
      case 'booking':
        return <Car size={15} />;
      case 'meetup':
        return <MapPin size={15} />;
      case 'message':
        return <MessageSquare size={15} />;
      case 'payment':
        return <CreditCard size={15} />;
      default:
        return <AlertCircle size={15} />;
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

  const handleItemClick = (n: AppNotification) => {
    if (!n.is_read) {
      markAsRead(n.id);
    }
    setIsOpen(false);

    if (n.data?.booking_id) {
      router.push(`/bookings/${n.data.booking_id}`);
    } else {
      router.push('/notifications');
    }
  };

  const previewItems = notifications.slice(0, 5);

  return (
    <div className={styles.bellContainer} ref={containerRef}>
      <button
        type="button"
        className={styles.bellButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Notifications"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className={styles.unreadBadge}>
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className={styles.dropdownMenu}>
          <div className={styles.dropdownHeader}>
            <span className={styles.dropdownTitle}>Notifications</span>
            {unreadCount > 0 && (
              <button
                type="button"
                className={styles.markAllBtn}
                onClick={() => markAllAsRead()}
              >
                Mark all read
              </button>
            )}
          </div>

          <div className={styles.dropdownList}>
            {previewItems.length > 0 ? (
              previewItems.map((n) => (
                <div
                  key={n.id}
                  className={`${styles.dropdownItem} ${!n.is_read ? styles.itemUnread : ''}`}
                  onClick={() => handleItemClick(n)}
                >
                  <div className={`${styles.itemIcon} ${getIconClass(n.type)}`}>
                    {getNotificationIcon(n.type)}
                  </div>
                  <div className={styles.itemContent}>
                    <div className={styles.itemTitle}>{n.title}</div>
                    <div className={styles.itemBody}>{n.body}</div>
                    <div className={styles.itemTime}>
                      {new Date(n.created_at).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                  {!n.is_read && <div className={styles.unreadDot} />}
                </div>
              ))
            ) : (
              <div className={styles.emptyState}>No notifications yet</div>
            )}
          </div>

          <div className={styles.dropdownFooter}>
            <Link
              href="/notifications"
              className={styles.seeAllLink}
              onClick={() => setIsOpen(false)}
            >
              View all notifications ➔
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
