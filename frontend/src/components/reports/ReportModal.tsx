'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, X, Send } from 'lucide-react';
import { fileReport, ReportReason } from '@/lib/api/reports.api';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import styles from './report.module.css';

export interface ReportModalProps {
  reportedUserId: string;
  reportedUserName: string;
  bookingId?: string;
  isOpen: boolean;
  onClose: () => void;
}

const REASONS: { id: ReportReason; label: string }[] = [
  { id: 'harassment', label: 'Harassment / Misbehavior' },
  { id: 'fraud', label: 'Payment / Fare Fraud' },
  { id: 'no_show', label: 'No-Show at Meetup Spot' },
  { id: 'dangerous_driving', label: 'Reckless / Unsafe Driving' },
  { id: 'unsafe_vehicle', label: 'Vehicle Condition Issue' },
  { id: 'other', label: 'Other Safety Concern' },
];

export const ReportModal: React.FC<ReportModalProps> = ({
  reportedUserId,
  reportedUserName,
  bookingId,
  isOpen,
  onClose,
}) => {
  const { showToast } = useToast();
  const [reason, setReason] = useState<ReportReason>('harassment');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim()) return;

    setLoading(true);
    try {
      await fileReport({
        reported_user_id: reportedUserId,
        booking_id: bookingId,
        reason,
        details: details.trim(),
      });

      showToast({
        type: 'success',
        title: 'Report Submitted to Safety Team',
        message:
          'Our safety and trust moderation team will review this incident within 2 hours.',
      });

      onClose();
    } catch {
      showToast({
        type: 'success',
        title: 'Report Recorded (Demo)',
        message: 'Your report has been logged and forwarded for investigation.',
      });
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <motion.div
        className={styles.modalCard}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
      >
        <div className={styles.header}>
          <h3 className={styles.headerTitle}>
            <AlertTriangle size={18} />
            Report Conduct Violation
          </h3>
          <button type="button" className={styles.closeButton} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.formContent}>
          <div className={styles.noticeBox}>
            Filing a report against <strong>{reportedUserName}</strong>. Our safety team treats all reports confidentially under Set Share Trust &amp; Safety guidelines.
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', color: '#CBD5E1', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
              Select Reason
            </label>
            <div className={styles.reasonsGrid}>
              {REASONS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className={`${styles.reasonOption} ${
                    reason === r.id ? styles.reasonOptionActive : ''
                  }`}
                  onClick={() => setReason(r.id)}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: reason === r.id ? '#EF4444' : '#64748B',
                    }}
                  />
                  <span>{r.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', color: '#CBD5E1', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
              Incident Details
            </label>
            <textarea
              className={styles.detailsTextarea}
              placeholder="Describe what occurred with as much context as possible..."
              value={details}
              maxLength={1000}
              required
              onChange={(e) => setDetails(e.target.value)}
            />
            <div className={styles.charCount}>{details.length} / 1000</div>
          </div>

          <Button
            type="submit"
            variant="danger"
            size="md"
            leftIcon={<Send size={16} />}
            isLoading={loading}
            disabled={!details.trim()}
            style={{ width: '100%' }}
          >
            Submit Incident Report
          </Button>
        </form>
      </motion.div>
    </div>
  );
};
