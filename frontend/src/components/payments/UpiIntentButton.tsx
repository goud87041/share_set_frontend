'use client';

import React, { useState } from 'react';
import { Smartphone, ExternalLink } from 'lucide-react';
import { createOrder } from '@/lib/api/payments.api';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import styles from './payment.module.css';

export interface UpiIntentButtonProps {
  bookingId: string;
  amount: number;
  onPaymentSuccess: (paymentId: string) => void;
}

export const UpiIntentButton: React.FC<UpiIntentButtonProps> = ({
  bookingId,
  amount,
  onPaymentSuccess,
}) => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [isWaiting, setIsWaiting] = useState(false);

  const handleLaunchIntent = async () => {
    setLoading(true);
    try {
      const order = await createOrder({
        booking_id: bookingId,
        payment_method: 'upi_intent',
      });

      const intentUrl =
        order.intent_url ||
        `upi://pay?pa=setshare.escrow@razorpay&pn=SetShare%20Escrow&tr=${order.id}&am=${amount}&cu=INR&tn=SetShare%20Ride%20Escrow`;

      // Trigger UPI app intent deep-link
      if (typeof window !== 'undefined') {
        window.location.href = intentUrl;
      }

      setIsWaiting(true);

      // Simulate webhook / socket payment capture after user returns
      setTimeout(() => {
        setIsWaiting(false);
        onPaymentSuccess(`pay_${Date.now()}`);
      }, 4000);
    } catch {
      // Demo fallback
      setIsWaiting(true);
      setTimeout(() => {
        setIsWaiting(false);
        onPaymentSuccess(`pay_demo_${Date.now()}`);
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  if (isWaiting) {
    return (
      <div className={styles.waitingPrompt}>
        <div className={styles.spinner} />
        <div>
          <div style={{ color: '#F8FAFC', fontWeight: 600, fontSize: '0.95rem' }}>
            Authorizing in UPI App...
          </div>
          <div style={{ color: '#94A3B8', fontSize: '0.75rem', marginTop: 4 }}>
            Approve the payment of ₹{amount} in Google Pay, PhonePe, or Paytm.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.methodActionArea}>
      <Button
        variant="primary"
        size="lg"
        leftIcon={<Smartphone size={18} />}
        rightIcon={<ExternalLink size={16} />}
        style={{ width: '100%' }}
        isLoading={loading}
        onClick={handleLaunchIntent}
      >
        Launch UPI App (₹{amount})
      </Button>
      <div className={styles.upiAppsRow}>
        <span>Google Pay</span> • <span>PhonePe</span> • <span>Paytm</span> • <span>BHIM UPI</span>
      </div>
    </div>
  );
};
