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
  hideSidebar?: boolean;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  user,
  hideSidebar = false,
}) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className={styles.shell}>
      <Header
        onToggleSidebar={hideSidebar ? undefined : () => setIsSidebarCollapsed((prev) => !prev)}
        user={user}
      />
      <div className={styles.body}>
        {!hideSidebar && <Sidebar isCollapsed={isSidebarCollapsed} />}
        <main className={hideSidebar ? styles.fullBleedContent : styles.mainContent}>
          {children}
        </main>
      </div>
      {!hideSidebar && <BottomNav />}
      <ToastContainer />
    </div>
  );
};
