'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bell, Search, Menu, User, Car, Settings, LogOut } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { Dropdown, DropdownItem } from '../ui/Dropdown';
import { Input } from '../ui/Input';
import { useAuthStore } from '@/stores/authStore';
import styles from './Header.module.css';

export interface HeaderProps {
  onToggleSidebar?: () => void;
  unreadNotifications?: number;
  user?: {
    name?: string;
    email?: string;
    avatarUrl?: string;
  } | null;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
  unreadNotifications = 2,
  user: propUser,
}) => {
  const router = useRouter();
  const storeUser = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const currentUser = propUser || (storeUser ? {
    name: storeUser.name || 'User',
    email: storeUser.email,
    avatarUrl: storeUser.avatar_url,
  } : {
    name: 'Explorer',
    email: 'user@example.com',
  });

  const userMenuItems: DropdownItem[] = [
    {
      id: 'profile',
      label: 'My Profile',
      icon: <User size={16} />,
      onClick: () => router.push('/profile'),
    },
    {
      id: 'spaces',
      label: 'My Spaces & Vehicles',
      icon: <Car size={16} />,
      onClick: () => router.push('/spaces'),
    },
    {
      id: 'settings',
      label: 'Settings & Privacy (DPDP)',
      icon: <Settings size={16} />,
      onClick: () => router.push('/settings'),
    },
    {
      id: 'divider-1',
      label: '',
      divider: true,
    },
    {
      id: 'logout',
      label: 'Sign Out',
      icon: <LogOut size={16} />,
      danger: true,
      onClick: () => {
        logout();
        router.push('/login');
      },
    },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        {onToggleSidebar && (
          <button
            className={styles.menuToggle}
            onClick={onToggleSidebar}
            aria-label="Toggle navigation"
          >
            <Menu size={20} />
          </button>
        )}
        <Link href="/dashboard" className={styles.logoLink}>
          <div className={styles.logoIcon}>S</div>
          <span className={styles.brandText}>Set Share</span>
        </Link>
      </div>

      <div className={styles.searchContainer}>
        <Input
          placeholder="Search by city, route, or destination..."
          leftIcon={<Search size={16} />}
        />
      </div>

      <div className={styles.rightSection}>
        <button
          className={styles.iconButton}
          aria-label="Notifications"
          onClick={() => router.push('/notifications')}
        >
          <Bell size={18} />
          {unreadNotifications > 0 && (
            <span className={styles.notificationBadge}>{unreadNotifications}</span>
          )}
        </button>

        <Dropdown
          trigger={
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Avatar
                name={currentUser?.name || 'User'}
                src={currentUser?.avatarUrl}
                size="sm"
                isOnline={true}
                withGradientBorder={true}
              />
            </div>
          }
          items={userMenuItems}
          align="right"
        />
      </div>
    </header>
  );
};
