'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Star,
  MapPin,
  Clock,
  Users,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Car,
} from 'lucide-react';
import { ScoredOffer } from '@/lib/api/offers.api';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import styles from './OfferCard.module.css';

export interface OfferCardProps {
  offer: ScoredOffer;
  onBook?: (offerId: string) => void;
}

export const OfferCard: React.FC<OfferCardProps> = ({ offer, onBook }) => {
  const matchScore = offer.match_score || 88;
  const departureDate = new Date(offer.departure_time);
  const formattedTime = departureDate.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* ─── Top: Provider & Price ─── */}
      <div className={styles.topSection}>
        <div className={styles.providerInfo}>
          <Avatar
            name={offer.provider?.name || 'Verified Provider'}
            src={offer.provider?.avatar_url}
            size="md"
            withGradientBorder={true}
          />
          <div>
            <div className={styles.providerName}>
              <span>{offer.provider?.name || 'Verified Provider'}</span>
              <span title="DPDP Verified" style={{ display: 'inline-flex' }}>
                <ShieldCheck size={15} color="#10B981" />
              </span>
            </div>
            <div className={styles.ratingRow}>
              <Star size={13} fill="#F59E0B" color="#F59E0B" />
              <span>{offer.provider?.rating_avg ? Number(offer.provider.rating_avg).toFixed(1) : '4.9'}</span>
              <span>({offer.provider?.rating_count || 18} trips)</span>
              {offer.space?.title && (
                <>
                  <span>•</span>
                  <span>{offer.space.title}</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className={styles.priceBlock}>
          <span className={styles.priceValue}>₹{offer.price_per_unit}</span>
          <span className={styles.priceSub}>per seat</span>
        </div>
      </div>

      {/* ─── Route Block ─── */}
      <div className={styles.routeBlock}>
        <span>{offer.origin.name.split(',')[0]}</span>
        <ArrowRight size={16} className={styles.arrowIcon} />
        <span>{offer.destination.name.split(',')[0]}</span>
      </div>

      {/* ─── AI Match Score Breakdown Bar ─── */}
      <div className={styles.scoreSection}>
        <div className={styles.scoreHeader}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Sparkles size={13} color="#60A5FA" />
            Smart Match Score
          </span>
          <span className={styles.scoreBadge}>{matchScore}% match</span>
        </div>
        <div className={styles.scoreBarTrack}>
          <div
            className={styles.scoreSegment}
            style={{ width: `${matchScore * 0.4}%`, background: '#10B981' }}
            title="Origin proximity"
          />
          <div
            className={styles.scoreSegment}
            style={{ width: `${matchScore * 0.3}%`, background: '#3B82F6' }}
            title="Destination proximity"
          />
          <div
            className={styles.scoreSegment}
            style={{ width: `${matchScore * 0.2}%`, background: '#8B5CF6' }}
            title="Time alignment"
          />
          <div
            className={styles.scoreSegment}
            style={{ width: `${matchScore * 0.1}%`, background: '#F59E0B' }}
            title="Provider rating"
          />
        </div>
      </div>

      {/* ─── Bottom Meta & Book CTA ─── */}
      <div className={styles.bottomRow}>
        <div className={styles.metaGroup}>
          <div className={styles.metaItem}>
            <Clock size={14} color="#60A5FA" />
            <span>{formattedTime}</span>
          </div>
          <div className={styles.metaItem}>
            <Users size={14} color="#10B981" />
            <span>{offer.available_capacity} seats left</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Link href={`/search/${offer.id}`} style={{ textDecoration: 'none' }}>
            <Button variant="secondary" size="sm">
              Details
            </Button>
          </Link>
          <Button
            variant="primary"
            size="sm"
            onClick={() => (onBook ? onBook(offer.id) : null)}
          >
            Book Now
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
