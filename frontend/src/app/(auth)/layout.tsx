'use client';

import React from 'react';
import styles from './auth.module.css';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={styles.authRoot}>
      {/* Animated gradient mesh background */}
      <div className={styles.meshBackground}>
        <div className={styles.meshOrb1} />
        <div className={styles.meshOrb2} />
        <div className={styles.meshOrb3} />
        <div className={styles.meshGrid} />
      </div>

      <main className={styles.authContent}>{children}</main>
    </div>
  );
}
