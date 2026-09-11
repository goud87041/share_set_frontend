'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './Tabs.module.css';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  count?: number;
  badge?: number | string;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  variant?: 'underline' | 'pill' | 'segmented';
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  variant = 'underline',
  className = '',
}) => {
  return (
    <div className={`${styles.tabContainer} ${styles[variant]} ${className}`} role="tablist">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const badgeContent = tab.badge !== undefined ? tab.badge : tab.count;

        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            className={`${styles.tabButton} ${isActive ? styles.activeTab : ''}`}
            onClick={() => onChange(tab.id)}
          >
            {tab.icon && <span>{tab.icon}</span>}
            <span>{tab.label}</span>
            {badgeContent !== undefined && (
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '9999px',
                  background: isActive ? 'var(--color-navy)' : '#E2E8F0',
                  color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                  marginLeft: '4px',
                }}
              >
                {badgeContent}
              </span>
            )}
            {isActive && variant === 'underline' && (
              <motion.div
                className={styles.underlineIndicator}
                layoutId="activeTabUnderline"
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
