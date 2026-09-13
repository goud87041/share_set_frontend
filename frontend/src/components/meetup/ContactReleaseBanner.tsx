'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import styles from './meetup.module.css';

export interface ContactReleaseBannerProps {
  otherPartyName: string;
  otherPartyRole: 'Driver' | 'Passenger';
  phone?: string;
}

export const ContactReleaseBanner: React.FC<ContactReleaseBannerProps> = ({
  otherPartyName,
  otherPartyRole,
  phone = '+91 98451 23456',
}) => {
  const cleanNumber = phone.replace(/\D/g, '');

  return (
    <motion.div
      className={styles.bannerCard}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.bannerTextGroup}>
        <div className={styles.bannerTitle}>
          <Sparkles size={18} />
          <span>Contact Details Released via DPDP Act Mutual Consent</span>
        </div>
        <p className={styles.bannerDesc}>
          Pickup location and schedule have been agreed. Direct phone communications with{' '}
          <strong>{otherPartyName} ({otherPartyRole})</strong> are now unlocked for pickup coordination.
        </p>
      </div>

      <div className={styles.bannerActions}>
        <a href={`tel:${cleanNumber}`} style={{ textDecoration: 'none' }}>
          <Button variant="primary" size="sm" leftIcon={<Phone size={14} />}>
            Call {phone}
          </Button>
        </a>
        <a
          href={`https://wa.me/${cleanNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: 'none' }}
        >
          <Button variant="secondary" size="sm" leftIcon={<MessageSquare size={14} />}>
            WhatsApp
          </Button>
        </a>
      </div>
    </motion.div>
  );
};
