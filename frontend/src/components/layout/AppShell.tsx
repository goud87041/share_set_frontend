'use client';

import React, { useState } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { ToastContainer } from '../ui/Toast';
import styles from './AppShell.module.css';

export interface AppShellProps {
  children: React.ReactNode;
  user?: {
    name: string;
    email: string;
    avatarUrl?: string;
  } | null;
}

export const AppShell: React.FC<AppShellProps> = ({ children, user }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className={styles.shell}>
      <Header
        onToggleSidebar={() => setIsSidebarCollapsed((prev) => !prev)}
        user={user}
      />
      <div className={styles.body}>
        <Sidebar isCollapsed={isSidebarCollapsed} />
        <main className={styles.mainContent}>{children}</main>
      </div>
      <BottomNav />
      <ToastContainer />
    </div>
  );
};
