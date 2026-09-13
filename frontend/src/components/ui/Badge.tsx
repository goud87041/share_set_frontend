import React from 'react';
import styles from './Badge.module.css';

export type BadgeVariant =
  | 'active'
  | 'pending'
  | 'completed'
  | 'cancelled'
  | 'paid'
  | 'neutral'
  | 'live'
  | 'success'
  | 'info'
  | 'warning'
  | 'danger'
  | 'default';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  showDot?: boolean;
  pulse?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  showDot = false,
  pulse = false,
  className = '',
}) => {
  return (
    <span
      className={`${styles.badge} ${styles[variant]} ${pulse ? styles.pulse : ''} ${className}`}
    >
      {showDot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  );
};
