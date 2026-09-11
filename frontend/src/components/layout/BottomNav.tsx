'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Plus, CalendarCheck, User } from 'lucide-react';
import styles from './BottomNav.module.css';

export const BottomNav: React.FC = () => {
  const pathname = usePathname();

  const tabs = [
    { href: '/dashboard', label: 'Home', icon: <Home size={20} /> },
    { href: '/search', label: 'Search', icon: <Search size={20} /> },
    { href: '/offers/new', label: 'Create', icon: <Plus size={24} />, isCreate: true },
    { href: '/bookings', label: 'Bookings', icon: <CalendarCheck size={20} /> },
    { href: '/profile', label: 'Profile', icon: <User size={20} /> },
  ];

  return (
    <nav className={styles.bottomNav} aria-label="Mobile Navigation">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;

        if (tab.isCreate) {
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={styles.navItem}
              aria-label="Create Offer or Request"
            >
              <div className={styles.createButton}>{tab.icon}</div>
              <span>{tab.label}</span>
            </Link>
          );
        }

        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`${styles.navItem} ${isActive ? styles.active : ''}`}
          >
            <div>{tab.icon}</div>
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
