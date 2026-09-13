'use client';

import React, { useState, useEffect } from 'react';
import { Send, Clock } from 'lucide-react';
import { createOrder } from '@/lib/api/payments.api';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import styles from './payment.module.css';

export interface UpiCollectFormProps {
  bookingId: string;
  amount: number;
  onPaymentSuccess: (paymentId: string) => void;
}

export const UpiCollectForm: React.FC<UpiCollectFormProps> = ({
  bookingId,
  amount,
  onPaymentSuccess,
}) => {
  const [vpa, setVpa] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isRequested, setIsRequested] = useState(false);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRequested && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isRequested, timeLeft]);

  const validateVpa = (value: string): boolean => {
    // Standard VPA regex: username@handle
    const vpaRegex = /^[\w.-]+@[\w.-]+$/;
    return vpaRegex.test(value.trim());
  };

  const handleRequestCollect = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateVpa(vpa)) {
      setError('Please enter a valid UPI ID (e.g., name@okaxis, user@okhdfcbank)');
      return;
    }

    setLoading(true);
    try {
      await createOrder({
        booking_id: bookingId,
        payment_method: 'upi_collect',
        vpa: vpa.trim(),
      });

      setIsRequested(true);

      // Simulate payment approval after 4.5 seconds
      setTimeout(() => {
        onPaymentSuccess(`pay_collect_${Date.now()}`);
      }, 4500);
    } catch {
      // Demo fallback
      setIsRequested(true);
      setTimeout(() => {
        onPaymentSuccess(`pay_collect_demo_${Date.now()}`);
      }, 4000);
    } finally {
      setLoading(false);
    }
  };

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  if (isRequested) {
    return (
      <div className={styles.waitingPrompt}>
        <div className={styles.spinner} />
        <div>
          <div style={{ color: '#F8FAFC', fontWeight: 600, fontSize: '0.95rem' }}>
            Payment Request Sent to {vpa}
          </div>
          <div style={{ color: '#94A3B8', fontSize: '0.75rem', marginTop: 4 }}>
            Open your UPI application and approve the payment of ₹{amount}.
          </div>
        </div>
        <div className={styles.qrTimer} style={{ marginTop: '0.5rem' }}>
          <Clock size={14} />
          <span>Request expires in {formattedTime}</span>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.collectForm} onSubmit={handleRequestCollect}>
      <div className={styles.collectInputGroup}>
        <label className={styles.collectLabel}>Your UPI ID (VPA)</label>
        <Input
          placeholder="e.g. yourname@okhdfcbank"
          value={vpa}
          onChange={(e) => {
            setVpa(e.target.value);
            if (error) setError(null);
          }}
          error={error || undefined}
        />
        <span className={styles.collectHint}>
          Supports BHIM, Google Pay, PhonePe, Paytm, or any bank UPI handle.
        </span>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="md"
        leftIcon={<Send size={16} />}
        isLoading={loading}
        disabled={!vpa.trim()}
        style={{ width: '100%' }}
      >
        Send Payment Request (₹{amount})
      </Button>
    </form>
  );
};
