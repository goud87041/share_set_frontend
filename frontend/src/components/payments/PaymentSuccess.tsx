'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldCheck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import styles from './payment.module.css';

export interface PaymentSuccessProps {
  paymentId: string;
  amount: number;
  onContinue: () => void;
}

export const PaymentSuccess: React.FC<PaymentSuccessProps> = ({
  paymentId,
  amount,
  onContinue,
}) => {
  return (
    <motion.div
      className={styles.successContainer}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className={styles.successIconBadge}>
        <Check size={36} strokeWidth={3} />
      </div>

      <div>
        <h2 className={styles.successTitle}>Escrow Payment Secured</h2>
        <p className={styles.successDesc}>
          Your payment of ₹{amount} is safely locked in platform escrow. Funds will only be
          released to the driver upon successful trip completion.
        </p>
      </div>

      <div className={styles.receiptBox}>
        <div className={styles.receiptRow}>
          <span>Transaction ID</span>
          <span className={styles.receiptValue}>{paymentId}</span>
        </div>
        <div className={styles.receiptRow}>
          <span>Amount Paid</span>
          <span className={styles.receiptValue} style={{ color: '#10B981' }}>
            ₹{amount}
          </span>
        </div>
        <div className={styles.receiptRow}>
          <span>Escrow Status</span>
          <span className={styles.receiptValue} style={{ color: '#38BDF8' }}>
            Secured &amp; Held
          </span>
        </div>
        <div className={styles.receiptRow}>
          <span>Settlement Mechanism</span>
          <span className={styles.receiptValue}>Instant UPI Auto-Disbursal</span>
        </div>
      </div>

      <div className={styles.escrowBadge} style={{ width: '100%', justifyContent: 'center' }}>
        <ShieldCheck size={16} />
        <span>100% Refund Guarantee if trip is cancelled before departure</span>
      </div>

      <Button
        variant="primary"
        size="lg"
        rightIcon={<ArrowRight size={18} />}
        style={{ width: '100%', marginTop: '0.5rem' }}
        onClick={onContinue}
      >
        Continue to Meetup Coordination
      </Button>
    </motion.div>
  );
};
