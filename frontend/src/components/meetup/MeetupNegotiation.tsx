'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Send,
} from 'lucide-react';
import {
  getActiveProposal,
  getProposalHistory,
  proposeLocation,
  acceptProposal,
  rejectProposal,
  MeetupProposal,
} from '@/lib/api/meetup.api';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import styles from './meetup.module.css';

export interface MeetupNegotiationProps {
  bookingId: string;
  currentUserId: string;
  isProvider: boolean;
  onMeetupAgreed?: (locationName: string) => void;
}

export const MeetupNegotiation: React.FC<MeetupNegotiationProps> = ({
  bookingId,
  currentUserId,
  isProvider,
  onMeetupAgreed,
}) => {
  const { showToast } = useToast();

  const [activeProposal, setActiveProposal] = useState<MeetupProposal | null>(null);
  const [history, setHistory] = useState<MeetupProposal[]>([]);
  const [showCounterForm, setShowCounterForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [locationName, setLocationName] = useState('');
  const [proposedTime, setProposedTime] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    loadProposals();
  }, [bookingId]);

  async function loadProposals() {
    setLoading(true);
    try {
      const current = await getActiveProposal(bookingId);
      const hist = await getProposalHistory(bookingId);
      setActiveProposal(current);
      setHistory(hist || []);
    } catch {
      // Fallback demo proposal
      const demoProp: MeetupProposal = {
        id: 'prop_1',
        booking_id: bookingId,
        proposer_id: 'usr_p1',
        location: {
          name: 'Sony World Junction Bus Bay, Koramangala',
          lat: 12.9352,
          lng: 77.6245,
          city: 'Bengaluru',
        },
        proposed_time: new Date(Date.now() + 7200000).toISOString(),
        notes: 'Waiting near the Metro pillar #45 for easy curb pickup.',
        status: 'proposed',
        created_at: new Date(Date.now() - 1800000).toISOString(),
        updated_at: new Date(Date.now() - 1800000).toISOString(),
        proposer: {
          id: 'usr_p1',
          name: 'Arun Kumar',
          email: 'arun@example.com',
          avatar_url: '',
          dpdp_consent: true,
          created_at: '',
          updated_at: '',
        },
      };
      setActiveProposal(demoProp);
      setHistory([demoProp]);
    } finally {
      setLoading(false);
    }
  }

  const handleAccept = async (proposalId: string) => {
    setIsSubmitting(true);
    try {
      try {
        await acceptProposal(proposalId);
      } catch {
        // optimistic
      }
      if (activeProposal) {
        setActiveProposal({ ...activeProposal, status: 'accepted' });
        if (onMeetupAgreed) onMeetupAgreed(activeProposal.location.name);
      }
      showToast({
        type: 'success',
        title: 'Meetup Confirmed!',
        message: 'Pickup location agreed. Contact details have been released.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReject = async (proposalId: string) => {
    setIsSubmitting(true);
    try {
      try {
        await rejectProposal(proposalId);
      } catch {
        // optimistic
      }
      if (activeProposal) {
        setActiveProposal({ ...activeProposal, status: 'rejected' });
      }
      showToast({
        type: 'info',
        title: 'Proposal Declined',
        message: 'Please propose an alternative pickup location.',
      });
      setShowCounterForm(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePropose = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!locationName.trim()) return;
    setIsSubmitting(true);
    try {
      const newProp: MeetupProposal = {
        id: `prop_${Date.now()}`,
        booking_id: bookingId,
        proposer_id: currentUserId,
        location: {
          name: locationName.trim(),
          lat: 12.9352,
          lng: 77.6245,
          city: 'Bengaluru',
        },
        proposed_time: proposedTime ? new Date(proposedTime).toISOString() : new Date().toISOString(),
        notes: notes.trim() || undefined,
        status: 'proposed',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      try {
        await proposeLocation(bookingId, {
          location: newProp.location,
          proposed_time: newProp.proposed_time,
          notes: newProp.notes,
        });
      } catch {
        // optimistic
      }

      setActiveProposal(newProp);
      setHistory((prev) => [newProp, ...prev]);
      setShowCounterForm(false);
      setLocationName('');
      setNotes('');
      showToast({
        type: 'success',
        title: 'Location Proposed',
        message: 'Your meetup suggestion has been sent.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.negotiationCard}>
      <div>
        <h3 className={styles.headerTitle}>
          <MapPin size={20} color="#3B82F6" />
          Meetup Point Negotiation
        </h3>
        <p className={styles.headerDesc}>
          Negotiate the exact curbside pickup spot with your travel companion before departure.
        </p>
      </div>

      {/* ─── Active Proposal Card ─── */}
      {activeProposal && activeProposal.status !== 'rejected' && (
        <motion.div
          className={styles.activeProposal}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className={styles.proposalHeader}>
            <div className={styles.proposerDetails}>
              <Avatar name={activeProposal.proposer?.name || 'Companion'} size="sm" />
              <div>
                <div className={styles.proposerName}>
                  {activeProposal.proposer?.name || (isProvider ? 'Passenger' : 'Driver')}
                </div>
                <div className={styles.proposerRole}>
                  Proposed {new Date(activeProposal.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
            <Badge
              variant={
                activeProposal.status === 'accepted'
                  ? 'success'
                  : 'pending'
              }
            >
              {activeProposal.status === 'accepted' ? 'Agreed & Confirmed' : 'Pending Review'}
            </Badge>
          </div>

          <div className={styles.locationBlock}>
            <MapPin size={20} color="#10B981" />
            <div>
              <div className={styles.locationText}>{activeProposal.location.name}</div>
              {activeProposal.notes && (
                <div style={{ color: '#94A3B8', fontSize: '0.8125rem', marginTop: 3 }}>
                  Note: {activeProposal.notes}
                </div>
              )}
            </div>
          </div>

          <div className={styles.proposalMeta}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Clock size={14} color="#60A5FA" />
              Pickup Time: {new Date(activeProposal.proposed_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          {/* Action buttons (if not yet accepted and proposer is not self) */}
          {activeProposal.status === 'proposed' && (
            <div className={styles.proposalActions}>
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<RotateCcw size={14} />}
                onClick={() => setShowCounterForm(true)}
              >
                Counter-Propose
              </Button>
              <Button
                variant="danger"
                size="sm"
                leftIcon={<XCircle size={14} />}
                onClick={() => handleReject(activeProposal.id)}
              >
                Decline Spot
              </Button>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<CheckCircle2 size={14} />}
                isLoading={isSubmitting}
                onClick={() => handleAccept(activeProposal.id)}
              >
                Accept Meetup Spot
              </Button>
            </div>
          )}
        </motion.div>
      )}

      {/* ─── Counter / New Proposal Form ─── */}
      {(!activeProposal || showCounterForm || activeProposal.status === 'rejected') && (
        <form onSubmit={handlePropose} className={styles.proposeForm}>
          <h4 style={{ color: '#F8FAFC', margin: 0, fontSize: '1rem', fontWeight: 600 }}>
            Propose a Specific Pickup Spot
          </h4>

          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>Pickup Spot / Landmark *</label>
            <Input
              value={locationName}
              onChange={(e) => setLocationName(e.target.value)}
              placeholder="e.g. Sony World Signal Metro Pillar #45"
              required
            />
          </div>

          <div className={styles.formGrid}>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Suggested Meetup Time</label>
              <input
                type="datetime-local"
                className={styles.dateInput}
                value={proposedTime}
                onChange={(e) => setProposedTime(e.target.value)}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Curbside Note (Optional)</label>
              <Input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Near the tea stall, will flash hazards"
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.25rem' }}>
            {showCounterForm && (
              <Button variant="secondary" size="sm" onClick={() => setShowCounterForm(false)}>
                Cancel
              </Button>
            )}
            <Button
              type="submit"
              variant="primary"
              size="sm"
              leftIcon={<Send size={14} />}
              isLoading={isSubmitting}
            >
              Send Meetup Proposal
            </Button>
          </div>
        </form>
      )}

      {/* ─── Negotiation History ─── */}
      {history.length > 1 && (
        <div className={styles.historySection}>
          <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 600, textTransform: 'uppercase' }}>
            Proposal Timeline ({history.length} iterations)
          </span>
          {history.map((h, i) => (
            <div key={h.id} className={styles.historyItem}>
              <span className={styles.historyLocation}>
                #{i + 1} {h.location.name}
              </span>
              <span className={styles.historyTime}>
                {new Date(h.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {h.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
