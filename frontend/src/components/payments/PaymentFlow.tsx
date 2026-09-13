'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  ShieldCheck,
  Smartphone,
  MessageSquare,
  QrCode,
  CreditCard,
} from 'lucide-react';
import { PaymentMethodType } from '@/lib/api/payments.api';
import { UpiIntentButton } from './UpiIntentButton';
import { UpiCollectForm } from './UpiCollectForm';
import { UpiQrDisplay } from './UpiQrDisplay';
import { PaymentSuccess } from './PaymentSuccess';
import styles from './payment.module.css';

export interface PaymentFlowProps {
  bookingId: string;
  amount: number;
  seats: number;
  isOpen: boolean;
  onClose: () => void;
  onPaymentComplete: () => void;
}

export const PaymentFlow: React.FC<PaymentFlowProps> = ({
  bookingId,
  amount,
  seats,
  isOpen,
  onClose,
  onPaymentComplete,
}) => {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>('upi_intent');
  const [successPaymentId, setSuccessPaymentId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSuccess = (paymentId: string) => {
    setSuccessPaymentId(paymentId);
  };

  const handleFinish = () => {
    onPaymentComplete();
    onClose();
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <motion.div
        className={styles.modalCard}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
      >
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerTitleGroup}>
            <h3 className={styles.headerTitle}>
              <CreditCard size={18} color="#60A5FA" />
              UPI Escrow Payment
            </h3>
            <p className={styles.headerSubtitle}>
              Protected by Set Share Peer-to-Peer Escrow Guarantee
            </p>
          </div>
          <button type="button" className={styles.closeButton} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {successPaymentId ? (
          <PaymentSuccess
            paymentId={successPaymentId}
            amount={amount}
            onContinue={handleFinish}
          />
        ) : (
          <div className={styles.content}>
            {/* Escrow Guarantee Notice */}
            <div className={styles.escrowBadge}>
              <ShieldCheck size={18} />
              <span>
                Payment is safely deposited into Escrow and only released when you reach your destination.
              </span>
            </div>

            {/* Price Breakdown */}
            <div className={styles.priceCard}>
              <div className={styles.priceRow}>
                <span>Trip Fare ({seats} seat{seats > 1 ? 's' : ''})</span>
                <span>₹{amount}</span>
              </div>
              <div className={styles.priceRow}>
                <span>Platform Escrow &amp; Safety Fee</span>
                <span style={{ color: '#10B981' }}>Free</span>
              </div>
              <div className={styles.priceTotalRow}>
                <span>Total Amount Due</span>
                <span className={styles.priceHighlight}>₹{amount}</span>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className={styles.methodsGrid}>
              {/* Option 1: UPI Intent */}
              <button
                type="button"
                className={`${styles.methodCard} ${
                  selectedMethod === 'upi_intent' ? styles.methodCardActive : ''
                }`}
                onClick={() => setSelectedMethod('upi_intent')}
              >
                <div className={styles.methodIconWrapper}>
                  <Smartphone size={18} />
                </div>
                <div className={styles.methodInfo}>
                  <div className={styles.methodName}>UPI App Intent</div>
                  <div className={styles.methodDesc}>GPay, PhonePe, Paytm, BHIM</div>
                </div>
                <span className={styles.methodTag}>Fastest</span>
              </button>

              {/* Option 2: UPI Collect */}
              <button
                type="button"
                className={`${styles.methodCard} ${
                  selectedMethod === 'upi_collect' ? styles.methodCardActive : ''
                }`}
                onClick={() => setSelectedMethod('upi_collect')}
              >
                <div className={styles.methodIconWrapper}>
                  <MessageSquare size={18} />
                </div>
                <div className={styles.methodInfo}>
                  <div className={styles.methodName}>UPI Collect Request</div>
                  <div className={styles.methodDesc}>Enter your UPI ID (VPA)</div>
                </div>
              </button>

              {/* Option 3: UPI QR */}
              <button
                type="button"
                className={`${styles.methodCard} ${
                  selectedMethod === 'upi_qr' ? styles.methodCardActive : ''
                }`}
                onClick={() => setSelectedMethod('upi_qr')}
              >
                <div className={styles.methodIconWrapper}>
                  <QrCode size={18} />
                </div>
                <div className={styles.methodInfo}>
                  <div className={styles.methodName}>Scan UPI QR Code</div>
                  <div className={styles.methodDesc}>Scan &amp; pay via desktop or second phone</div>
                </div>
              </button>
            </div>

            {/* Selected Action Panel */}
            <div>
              {selectedMethod === 'upi_intent' && (
                <UpiIntentButton
                  bookingId={bookingId}
                  amount={amount}
                  onPaymentSuccess={handleSuccess}
                />
              )}

              {selectedMethod === 'upi_collect' && (
                <UpiCollectForm
                  bookingId={bookingId}
                  amount={amount}
                  onPaymentSuccess={handleSuccess}
                />
              )}

              {selectedMethod === 'upi_qr' && (
                <UpiQrDisplay
                  bookingId={bookingId}
                  amount={amount}
                  onPaymentSuccess={handleSuccess}
                />
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
};
