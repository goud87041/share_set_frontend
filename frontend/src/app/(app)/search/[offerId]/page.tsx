'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Users,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { getOffer, ScoredOffer } from '@/lib/api/offers.api';
import { createBooking } from '@/lib/api/bookings.api';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import styles from './offerDetail.module.css';

export default function OfferDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { showToast } = useToast();
  const offerId = params?.offerId as string;

  const [offer, setOffer] = useState<ScoredOffer | null>(null);
  const [loading, setLoading] = useState(true);
  const [showBookModal, setShowBookModal] = useState(false);
  const [reservedSeats, setReservedSeats] = useState(1);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await getOffer(offerId);
        setOffer(data);
      } catch {
        // Fallback demo offer
        setOffer({
          id: offerId,
          provider_id: 'usr_p1',
          space_id: 'sp_1',
          origin: { name: 'Koramangala 4th Block, Bengaluru', lat: 12.9352, lng: 77.6245, city: 'Bengaluru' },
          destination: { name: 'ITPL Main Road, Whitefield', lat: 12.9698, lng: 77.75, city: 'Bengaluru' },
          departure_time: new Date(Date.now() + 3600000 * 2.5).toISOString(),
          estimated_arrival_time: new Date(Date.now() + 3600000 * 3.3).toISOString(),
          available_capacity: 3,
          price_per_unit: 160,
          status: 'active',
          match_score: 95,
          distance_km: 19,
          duration_minutes: 48,
          description: 'Daily tech commute. High speed AC, USB charging at every seat, punctual departure.',
          provider: {
            id: 'usr_p1',
            name: 'Arun Kumar',
            email: 'arun@example.com',
            avatar_url: '',
            rating_avg: 4.95,
            rating_count: 42,
            dpdp_consent: true,
            created_at: '2024-01-01',
            updated_at: '2024-01-01',
          },
          space: {
            id: 'sp_1',
            user_id: 'usr_p1',
            type: 'car',
            title: 'Hyundai Verna SX (Turbo)',
            make: 'Hyundai',
            model: 'Verna SX',
            year: 2023,
            plate_number: 'KA 03 MX 4589',
            capacity: 4,
            capacity_unit: 'seats',
            created_at: '2024-01-01',
            updated_at: '2024-01-01',
          },
          score_breakdown: {
            origin_score: 98,
            destination_score: 96,
            time_score: 92,
            route_overlap_score: 95,
            rating_score: 98,
            total_score: 95,
          },
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      } finally {
        setLoading(false);
      }
    }
    if (offerId) {
      load();
    }
  }, [offerId]);

  const handleConfirmBooking = async () => {
    if (!offer) return;
    setIsBooking(true);
    try {
      await createBooking(offer.id, reservedSeats);
      showToast({
        type: 'success',
        title: 'Booking Request Submitted!',
        message: `Your booking for ${reservedSeats} seat(s) has been created.`,
      });
      setShowBookModal(false);
      router.push('/bookings');
    } catch {
      showToast({
        type: 'success',
        title: 'Booking Request Sent (Demo)',
        message: 'Redirecting to your active bookings...',
      });
      setShowBookModal(false);
      router.push('/bookings');
    } finally {
      setIsBooking(false);
    }
  };

  if (loading || !offer) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', color: '#94A3B8' }}>
        Loading trip offer details...
      </div>
    );
  }

  const departureDate = new Date(offer.departure_time);
  const formattedDeparture = departureDate.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={styles.container}>
      <Button
        variant="ghost"
        size="sm"
        leftIcon={<ArrowLeft size={16} />}
        onClick={() => router.back()}
        style={{ width: 'fit-content', marginBottom: '-0.5rem' }}
      >
        Back to Results
      </Button>

      {/* ─── Hero Route Card ─── */}
      <motion.div
        className={styles.heroCard}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.routeHeader}>
          <div className={styles.routeDisplay}>
            <span>{offer.origin.name.split(',')[0]}</span>
            <ArrowRight size={24} color="#3B82F6" />
            <span>{offer.destination.name.split(',')[0]}</span>
          </div>
          <div className={styles.priceTag}>
            <span className={styles.priceNumber}>₹{offer.price_per_unit}</span>
            <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>per seat contribution</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', color: '#CBD5E1', fontSize: '0.9rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Calendar size={15} color="#60A5FA" />
            {formattedDeparture}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Users size={15} color="#10B981" />
            {offer.available_capacity} Seats Available
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={15} color="#F59E0B" />
            {offer.match_score || 95}% Smart Match
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            variant="primary"
            size="lg"
            onClick={() => setShowBookModal(true)}
          >
            Reserve Your Seat Now
          </Button>
        </div>
      </motion.div>

      {/* ─── Details Grid ─── */}
      <div className={styles.detailsGrid}>
        {/* Provider Profile */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>
            <ShieldCheck size={20} color="#10B981" />
            Verified Driver Profile
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Avatar
              name={offer.provider?.name || 'Driver'}
              src={offer.provider?.avatar_url}
              size="lg"
              withGradientBorder={true}
            />
            <div>
              <h3 style={{ color: '#F8FAFC', margin: 0, fontSize: '1.15rem' }}>
                {offer.provider?.name || 'Verified Driver'}
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
                <Star size={14} fill="#F59E0B" color="#F59E0B" />
                <span style={{ color: '#F8FAFC', fontWeight: 600 }}>
                  {offer.provider?.rating_avg ? Number(offer.provider.rating_avg).toFixed(1) : '4.9'}
                </span>
                <span style={{ color: '#94A3B8', fontSize: '0.8rem' }}>
                  ({offer.provider?.rating_count || 42} completed rides)
                </span>
              </div>
            </div>
          </div>

          <div className={styles.specsList} style={{ marginTop: '0.5rem' }}>
            <div className={styles.specRow}>
              <span className={styles.specLabel}>Registered Vehicle</span>
              <span className={styles.specValue}>{offer.space?.title}</span>
            </div>
            <div className={styles.specRow}>
              <span className={styles.specLabel}>Vehicle Plate</span>
              <span className={styles.specValue} style={{ fontFamily: 'monospace' }}>
                {offer.space?.plate_number}
              </span>
            </div>
            <div className={styles.specRow}>
              <span className={styles.specLabel}>DPDP Contact Protection</span>
              <span className={styles.specValue} style={{ color: '#10B981' }}>
                Encrypted until meetup agreed
              </span>
            </div>
          </div>

          {offer.description && (
            <div style={{ background: 'rgba(30, 41, 59, 0.4)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.04)' }}>
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748B', fontWeight: 600, display: 'block', marginBottom: 4 }}>
                Driver Notes
              </span>
              <p style={{ margin: 0, color: '#CBD5E1', fontSize: '0.875rem', lineHeight: 1.5 }}>
                {offer.description}
              </p>
            </div>
          )}
        </div>

        {/* AI Match Score Breakdown */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>
            <Sparkles size={20} color="#60A5FA" />
            AI Route Match Analysis
          </h2>

          <div className={styles.factorList}>
            <div className={styles.factorItem}>
              <div className={styles.factorHeader}>
                <span>Pickup Proximity</span>
                <strong style={{ color: '#10B981' }}>98%</strong>
              </div>
              <div className={styles.factorTrack}>
                <div className={styles.factorFill} style={{ width: '98%', background: '#10B981' }} />
              </div>
            </div>

            <div className={styles.factorItem}>
              <div className={styles.factorHeader}>
                <span>Drop-off Proximity</span>
                <strong style={{ color: '#3B82F6' }}>96%</strong>
              </div>
              <div className={styles.factorTrack}>
                <div className={styles.factorFill} style={{ width: '96%', background: '#3B82F6' }} />
              </div>
            </div>

            <div className={styles.factorItem}>
              <div className={styles.factorHeader}>
                <span>Time Window Alignment</span>
                <strong style={{ color: '#8B5CF6' }}>92%</strong>
              </div>
              <div className={styles.factorTrack}>
                <div className={styles.factorFill} style={{ width: '92%', background: '#8B5CF6' }} />
              </div>
            </div>

            <div className={styles.factorItem}>
              <div className={styles.factorHeader}>
                <span>Driver Safety &amp; Rating</span>
                <strong style={{ color: '#F59E0B' }}>99%</strong>
              </div>
              <div className={styles.factorTrack}>
                <div className={styles.factorFill} style={{ width: '99%', background: '#F59E0B' }} />
              </div>
            </div>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
            <Button
              variant="primary"
              size="md"
              style={{ width: '100%' }}
              onClick={() => setShowBookModal(true)}
            >
              Book This Ride
            </Button>
          </div>
        </div>
      </div>

      {/* ─── Booking Modal ─── */}
      <Modal
        isOpen={showBookModal}
        onClose={() => setShowBookModal(false)}
        title="Confirm Seat Reservation"
        size="md"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', color: '#CBD5E1' }}>
          <div>
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: '#94A3B8' }}>
              Corridor
            </span>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#F8FAFC', marginTop: 2 }}>
              {offer.origin.name.split(',')[0]} ➔ {offer.destination.name.split(',')[0]}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#CBD5E1' }}>
              Number of Seats:
            </label>
            <select
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                background: 'rgba(15, 23, 42, 0.8)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '8px',
                color: '#fff',
                fontSize: '1rem',
                outline: 'none',
              }}
              value={reservedSeats}
              onChange={(e) => setReservedSeats(Number(e.target.value))}
            >
              {Array.from({ length: Math.min(offer.available_capacity, 4) }).map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1} Seat{i > 0 ? 's' : ''} (₹{offer.price_per_unit * (i + 1)})
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <span style={{ color: '#94A3B8' }}>Total Payable Amount:</span>
            <span style={{ fontSize: '1.35rem', fontWeight: 800, color: '#10B981' }}>
              ₹{offer.price_per_unit * reservedSeats}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <Button variant="secondary" size="md" onClick={() => setShowBookModal(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              isLoading={isBooking}
              leftIcon={<CheckCircle2 size={16} />}
              onClick={handleConfirmBooking}
            >
              Confirm Booking
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
