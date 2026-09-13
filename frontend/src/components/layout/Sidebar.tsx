'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Home,
  Search,
  PlusCircle,
  Clock,
  CalendarCheck,
  MessageSquare,
  Bell,
  Car,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import styles from './Sidebar.module.css';

export interface SidebarProps {
  isCollapsed?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed = false }) => {
  const pathname = usePathname();

  const navItems = [
    { href: '/dashboard', label: 'Home', icon: <Home size={20} /> },
    { href: '/search', label: 'Search Rides', icon: <Search size={20} /> },
    { href: '/offers/mine', label: 'My Offers', icon: <PlusCircle size={20} /> },
    { href: '/requests', label: 'My Requests', icon: <Clock size={20} /> },
    { href: '/bookings', label: 'My Bookings', icon: <CalendarCheck size={20} />, badge: '3' },
    { href: '/spaces', label: 'My Spaces', icon: <Car size={20} /> },
    { href: '/messages', label: 'Messages', icon: <MessageSquare size={20} /> },
    { href: '/notifications', label: 'Notifications', icon: <Bell size={20} /> },
  ];

  return (
    <aside className={`${styles.sidebar} ${isCollapsed ? styles.collapsed : ''}`}>
      <nav className={styles.navList}>
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname?.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navItem} ${isActive ? styles.active : ''}`}
            >
              {isActive && (
                <motion.div
                  className={styles.activeBackground}
                  layoutId="sidebarActivePill"
                  transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                />
              )}
              <span>{item.icon}</span>
              {!isCollapsed && <span>{item.label}</span>}
              {!isCollapsed && item.badge && <span className={styles.badge}>{item.badge}</span>}
            </Link>
          );
        })}
      </nav>

      <div className={styles.bottomSection}>
        <Link
          href="/settings"
          className={`${styles.navItem} ${pathname === '/settings' ? styles.active : ''}`}
        >
          <Settings size={20} />
          {!isCollapsed && <span>Settings & DPDP</span>}
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0.5rem 0.9rem', opacity: 0.6, fontSize: '11px' }}>
          <ShieldCheck size={14} color="#10B981" />
          {!isCollapsed && <span>DPDP Act 2023 Compliant</span>}
        </div>
      </div>
    </aside>
  );
};
