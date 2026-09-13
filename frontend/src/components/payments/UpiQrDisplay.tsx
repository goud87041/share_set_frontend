'use client';

import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Clock, QrCode } from 'lucide-react';
import { createOrder } from '@/lib/api/payments.api';
import styles from './payment.module.css';

export interface UpiQrDisplayProps {
  bookingId: string;
  amount: number;
  onPaymentSuccess: (paymentId: string) => void;
}

export const UpiQrDisplay: React.FC<UpiQrDisplayProps> = ({
  bookingId,
  amount,
  onPaymentSuccess,
}) => {
  const [qrString, setQrString] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState(420); // 7 minutes

  useEffect(() => {
    async function loadQr() {
      try {
        const order = await createOrder({
          booking_id: bookingId,
          payment_method: 'upi_qr',
        });
        const upiPayload =
          order.qr_string ||
          `upi://pay?pa=setshare.escrow@razorpay&pn=SetShare%20Escrow&tr=${order.id}&am=${amount}&cu=INR&tn=Booking%20Escrow`;
        setQrString(upiPayload);
      } catch {
        // Demo fallback payload
        setQrString(
          `upi://pay?pa=setshare.escrow@razorpay&pn=SetShare%20Escrow&tr=ord_${bookingId}&am=${amount}&cu=INR&tn=Booking%20Escrow`
        );
      } finally {
        setLoading(false);
      }
    }

    loadQr();
  }, [bookingId, amount]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Simulate payment scan and completion after 8 seconds
    const completionSimulator = setTimeout(() => {
      onPaymentSuccess(`pay_qr_${Date.now()}`);
    }, 8000);

    return () => {
      clearInterval(timer);
      clearTimeout(completionSimulator);
    };
  }, [onPaymentSuccess]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  if (loading) {
    return (
      <div className={styles.waitingPrompt}>
        <div className={styles.spinner} />
        <span style={{ color: '#94A3B8', fontSize: '0.85rem' }}>
          Generating secure UPI QR code...
        </span>
      </div>
    );
  }

  return (
    <div className={styles.qrContainer}>
      <div className={styles.qrWrapper}>
        {qrString ? (
          <QRCodeSVG
            value={qrString}
            size={180}
            bgColor="#FFFFFF"
            fgColor="#0F172A"
            level="M"
          />
        ) : (
          <QrCode size={180} color="#0F172A" />
        )}
      </div>

      <div className={styles.qrPrompt}>
        Scan with <strong>Google Pay, PhonePe, Paytm</strong> or any UPI App
      </div>

      <div className={styles.qrTimer}>
        <Clock size={14} />
        <span>QR valid for {formattedTime}</span>
      </div>

      <div className={styles.upiAppsRow}>
        <span>UPI 2.0 Dynamic QR</span> • <span>Zero Platform Markups</span>
      </div>
    </div>
  );
};
