'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Users,
  ShieldCheck,
  CreditCard,
  Play,
  CheckCircle2,
  Phone,
  MessageSquare,
  Sparkles,
  MapPin,
  Calendar,
} from 'lucide-react';
import {
  getBooking,
  acceptBooking,
  declineBooking,
  startTrip,
  completeTrip,
  Booking,
  BookingStatus,
} from '@/lib/api/bookings.api';
import { useAuthStore } from '@/stores/authStore';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import styles from './bookingDetail.module.css';

const TIMELINE_STAGES: { status: BookingStatus; label: string }[] = [
  { status: 'pending', label: 'Requested' },
  { status: 'accepted', label: 'Accepted' },
  { status: 'paid', label: 'Escrow Paid' },
  { status: 'meetup_agreed', label: 'Meetup Agreed' },
  { status: 'in_progress', label: 'In Transit' },
  { status: 'completed', label: 'Completed' },
];

export default function BookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { showToast } = useToast();
  const user = useAuthStore((s) => s.user);
  const bookingId = params?.id as string;

  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await getBooking(bookingId);
        setBooking(data);
      } catch {
        // Fallback demo booking
        setBooking({
          id: bookingId,
          offer_id: 'off_101',
          seeker_id: user?.id || 'usr_current',
          provider_id: 'usr_p1',
          capacity_reserved: 2,
          total_price: 320,
          status: 'meetup_agreed',
          pickup_address: 'Sony World Signal, Koramangala',
          meetup_agreed_at: new Date(Date.now() - 3600000).toISOString(),
          created_at: new Date(Date.now() - 7200000).toISOString(),
          updated_at: new Date().toISOString(),
          offer: {
            id: 'off_101',
            provider_id: 'usr_p1',
            space_id: 'sp_1',
            origin: { name: 'Koramangala 4th Block, Bengaluru', lat: 12.9352, lng: 77.6245, city: 'Bengaluru' },
            destination: { name: 'Whitefield Tech Park, Bengaluru', lat: 12.9698, lng: 77.75, city: 'Bengaluru' },
            departure_time: new Date(Date.now() + 3600000).toISOString(),
            available_capacity: 4,
            price_per_unit: 160,
            status: 'active',
            created_at: '',
            updated_at: '',
            space: {
              id: 'sp_1',
              user_id: 'usr_p1',
              type: 'car',
              title: 'Hyundai Verna SX (Turbo)',
              plate_number: 'KA 03 MX 4589',
              capacity: 4,
              capacity_unit: 'seats',
              created_at: '',
              updated_at: '',
            },
          },
          provider: {
            id: 'usr_p1',
            name: 'Arun Kumar',
            email: 'arun@example.com',
            phone: '+91 98451 23456',
            avatar_url: '',
            rating_avg: 4.95,
            rating_count: 42,
            dpdp_consent: true,
            created_at: '',
            updated_at: '',
          },
          seeker: {
            id: user?.id || 'usr_current',
            name: user?.name || 'Explorer',
            email: user?.email || 'user@example.com',
            phone: user?.phone || '+91 98765 43210',
            avatar_url: user?.avatar_url,
            rating_avg: 4.9,
            rating_count: 12,
            dpdp_consent: true,
            created_at: '',
            updated_at: '',
          },
        });
      } finally {
        setLoading(false);
      }
    }
    if (bookingId) {
      load();
    }
  }, [bookingId, user]);

  if (loading || !booking) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', color: '#94A3B8' }}>
        Loading trip lifecycle details...
      </div>
    );
  }

  const isProvider = booking.provider_id === user?.id;
  const otherParty = isProvider ? booking.seeker : booking.provider;
  const otherRole = isProvider ? 'Passenger' : 'Driver';

  // State machine index
  const currentStageIndex = TIMELINE_STAGES.findIndex((s) => s.status === booking.status);
  const isContactReleased = ['meetup_agreed', 'in_progress', 'completed'].includes(booking.status);

  // Status transitions
  const handleTransition = async (nextStatus: BookingStatus) => {
    setActionLoading(true);
    try {
      if (nextStatus === 'in_progress') await startTrip(booking.id);
      else if (nextStatus === 'completed') await completeTrip(booking.id);
      else if (nextStatus === 'accepted') await acceptBooking(booking.id);
      else if (nextStatus === 'declined') await declineBooking(booking.id);

      setBooking({ ...booking, status: nextStatus });
      showToast({
        type: 'success',
        title: 'Status Updated',
        message: `Trip state moved to ${nextStatus.replace('_', ' ')}.`,
      });
    } catch {
      // Optimistic demo transition
      setBooking({ ...booking, status: nextStatus });
      showToast({
        type: 'success',
        title: 'Status Updated (Demo)',
        message: `Trip state moved to ${nextStatus.replace('_', ' ')}.`,
      });
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <Button
        variant="ghost"
        size="sm"
        leftIcon={<ArrowLeft size={16} />}
        onClick={() => router.push('/bookings')}
        style={{ width: 'fit-content', marginBottom: '-0.5rem' }}
      >
        Back to Bookings
      </Button>

      {/* ─── 1. Booking State Machine Visual Timeline ─── */}
      <motion.div
        className={styles.timelineCard}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#60A5FA', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
              Trip Status Lifecycle
            </span>
            <h1 style={{ color: '#F8FAFC', margin: '0.25rem 0 0 0', fontSize: '1.5rem', fontFamily: "var(--font-heading, 'Outfit')" }}>
              {booking.offer?.origin.name.split(',')[0]} ➔ {booking.offer?.destination.name.split(',')[0]}
            </h1>
          </div>
          <Badge variant={booking.status === 'in_progress' ? 'live' : 'active'} pulse={booking.status === 'in_progress'}>
            Stage: {booking.status.replace('_', ' ').toUpperCase()}
          </Badge>
        </div>

        {/* Progress Timeline Stepper */}
        <div className={styles.timelineSteps}>
          <div className={styles.timelineTrack} />
          <div
            className={styles.timelineTrackFill}
            style={{
              width: `${Math.max(0, (currentStageIndex / (TIMELINE_STAGES.length - 1)) * 100)}%`,
            }}
          />
          {TIMELINE_STAGES.map((s, idx) => {
            const isCompleted = idx < currentStageIndex;
            const isCurrent = idx === currentStageIndex;

            return (
              <div
                key={s.status}
                className={`${styles.timelineItem} ${isCompleted ? styles.timelineCompleted : ''} ${
                  isCurrent ? styles.timelineCurrent : ''
                }`}
              >
                <div className={styles.timelineCircle}>
                  {isCompleted ? <CheckCircle2 size={18} /> : idx + 1}
                </div>
                <span className={styles.timelineLabel}>{s.label}</span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* ─── 2. Contact Release Banner (DPDP Act 2023) ─── */}
      {isContactReleased ? (
        <motion.div
          className={styles.contactBanner}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className={styles.contactBannerTitle}>
            <Sparkles size={16} />
            <span>Contact Details Released via DPDP Act Mutual Agreement</span>
          </div>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#E2E8F0' }}>
            Meetup coordinates have been mutually confirmed. Direct communication is now unlocked for pickup coordination.
          </p>
          <div className={styles.phoneActions}>
            <a
              href={`tel:${otherParty?.phone || '+919845123456'}`}
              style={{ textDecoration: 'none' }}
            >
              <Button variant="primary" size="sm" leftIcon={<Phone size={14} />}>
                Call {otherRole} ({otherParty?.phone || '+91 98451 23456'})
              </Button>
            </a>
            <a
              href={`https://wa.me/${(otherParty?.phone || '919845123456').replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <Button variant="secondary" size="sm" leftIcon={<MessageSquare size={14} />}>
                WhatsApp Message
              </Button>
            </a>
          </div>
        </motion.div>
      ) : (
        <div style={{ background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#94A3B8', fontSize: '0.85rem' }}>
          <ShieldCheck size={18} color="#10B981" />
          <span>
            DPDP Privacy Protection: Direct phone numbers remain concealed until both parties confirm a pickup meetup point.
          </span>
        </div>
      )}

      {/* ─── 3. Main Details Grid ─── */}
      <div className={styles.grid}>
        {/* Left: Journey Info & Next Steps */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>
            <MapPin size={20} color="#3B82F6" />
            Trip Route Corridor
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748B', fontWeight: 600 }}>
                Pickup Location
              </span>
              <div style={{ fontSize: '1rem', fontWeight: 600, color: '#F8FAFC', marginTop: 2 }}>
                {booking.pickup_address || booking.offer?.origin.name}
              </div>
            </div>

            <div>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748B', fontWeight: 600 }}>
                Drop-off Destination
              </span>
              <div style={{ fontSize: '1rem', fontWeight: 600, color: '#F8FAFC', marginTop: 2 }}>
                {booking.offer?.destination.name}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1.5rem', color: '#CBD5E1', fontSize: '0.875rem', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '0.75rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Clock size={14} color="#60A5FA" />
                {booking.offer?.departure_time
                  ? new Date(booking.offer.departure_time).toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : 'Today'}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Users size={14} color="#10B981" />
                {booking.capacity_reserved} Seat(s) Booked
              </span>
            </div>
          </div>

          {/* Contextual Action Button */}
          <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            {booking.status === 'accepted' && !isProvider && (
              <Button
                variant="primary"
                size="md"
                leftIcon={<CreditCard size={16} />}
                style={{ width: '100%' }}
                onClick={() => handleTransition('paid')}
              >
                Pay via Instant UPI Escrow (₹{booking.total_price})
              </Button>
            )}

            {booking.status === 'paid' && (
              <Button
                variant="primary"
                size="md"
                leftIcon={<CheckCircle2 size={16} />}
                style={{ width: '100%' }}
                onClick={() => handleTransition('meetup_agreed')}
              >
                Confirm Pickup Meetup Spot
              </Button>
            )}

            {booking.status === 'meetup_agreed' && (
              <Button
                variant="primary"
                size="md"
                leftIcon={<Play size={16} />}
                style={{ width: '100%' }}
                isLoading={actionLoading}
                onClick={() => handleTransition('in_progress')}
              >
                Start Journey (Broadcast Live GPS)
              </Button>
            )}

            {booking.status === 'in_progress' && (
              <Button
                variant="primary"
                size="md"
                leftIcon={<CheckCircle2 size={16} />}
                style={{ width: '100%' }}
                isLoading={actionLoading}
                onClick={() => handleTransition('completed')}
              >
                Mark Trip Complete &amp; Release Escrow
              </Button>
            )}

            {booking.status === 'completed' && (
              <div style={{ padding: '0.75rem', background: 'rgba(16, 185, 129, 0.15)', borderRadius: '8px', color: '#10B981', textAlign: 'center', fontWeight: 600 }}>
                ✓ Trip Successfully Completed &amp; Settled
              </div>
            )}
          </div>
        </div>

        {/* Right: Companion Card & Fare Breakdown */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Party Card */}
          <div className={styles.panel}>
            <h3 style={{ margin: 0, fontSize: '1rem', color: '#94A3B8' }}>{otherRole} Information</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Avatar
                name={otherParty?.name || otherRole}
                src={otherParty?.avatar_url}
                size="lg"
                withGradientBorder={true}
              />
              <div>
                <h4 style={{ color: '#F8FAFC', margin: 0, fontSize: '1.1rem' }}>
                  {otherParty?.name || otherRole}
                </h4>
                <div style={{ fontSize: '0.85rem', color: '#F59E0B', marginTop: 2 }}>
                  ★ {otherParty?.rating_avg ? Number(otherParty.rating_avg).toFixed(1) : '4.9'} Verified
                </div>
              </div>
            </div>

            {booking.offer?.space && (
              <div style={{ fontSize: '0.85rem', color: '#CBD5E1', background: 'rgba(30, 41, 59, 0.4)', padding: '0.75rem', borderRadius: '8px' }}>
                <div>Vehicle: <strong>{booking.offer.space.title}</strong></div>
                <div style={{ color: '#94A3B8', marginTop: 2 }}>Plate: {booking.offer.space.plate_number}</div>
              </div>
            )}
          </div>

          {/* Fare Summary */}
          <div className={styles.panel}>
            <h3 style={{ margin: 0, fontSize: '1rem', color: '#94A3B8' }}>Fare Breakdown</h3>
            <div className={styles.priceTable}>
              <div className={styles.priceRow}>
                <span>Seat Price (×{booking.capacity_reserved})</span>
                <span>₹{booking.total_price}</span>
              </div>
              <div className={styles.priceRow}>
                <span>Platform Fee &amp; UPI Escrow Protection</span>
                <span>Free (Promotional)</span>
              </div>
              <div className={styles.priceRowTotal}>
                <span>Total Amount</span>
                <span style={{ color: '#10B981' }}>₹{booking.total_price}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
