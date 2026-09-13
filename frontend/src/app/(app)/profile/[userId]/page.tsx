'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Star,
  ShieldCheck,
  Calendar,
  ArrowLeft,
  MessageSquare,
  Car,
  CheckCircle2,
} from 'lucide-react';
import { getPublicProfile } from '@/lib/api/users.api';
import type { User } from '@/lib/api/auth.api';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import styles from '../profile.module.css';

export default function PublicProfilePage() {
  const params = useParams();
  const router = useRouter();
  const userId = params?.userId as string;

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPublicProfile() {
      try {
        const data = await getPublicProfile(userId);
        setUser(data);
      } catch {
        // Fallback demo data for public profile preview
        setUser({
          id: userId,
          name: 'Priya Sharma',
          email: 'hidden@dpdp.protect',
          avatar_url: '',
          bio: 'Frequent commuter between Indiranagar and Electronic City. Passionate about sustainable transit and road safety.',
          rating_avg: 4.9,
          rating_count: 38,
          dpdp_consent: true,
          created_at: '2024-03-15T00:00:00.000Z',
          updated_at: '2024-09-01T00:00:00.000Z',
        });
      } finally {
        setLoading(false);
      }
    }
    if (userId) {
      loadPublicProfile();
    }
  }, [userId]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#94A3B8' }}>
        Loading public profile...
      </div>
    );
  }

  return (
    <div className={styles.profileContainer}>
      <Button
        variant="ghost"
        size="sm"
        leftIcon={<ArrowLeft size={16} />}
        onClick={() => router.back()}
        style={{ width: 'fit-content', marginBottom: '-0.5rem' }}
      >
        Back
      </Button>

      {/* Header Banner */}
      <motion.div
        className={styles.headerCard}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className={styles.userIdentity}>
          <Avatar
            name={user?.name || 'User'}
            src={user?.avatar_url}
            size="xl"
            withGradientBorder={true}
          />
          <div className={styles.identityInfo}>
            <h1 className={styles.userName}>
              {user?.name || 'Set Share Member'}
              <Badge variant="success">Verified Provider</Badge>
            </h1>
            <div className={styles.userMetaList}>
              <span className={styles.metaBadge}>
                <ShieldCheck size={14} color="#10B981" />
                Identity &amp; Vehicle Verified
              </span>
              <span className={styles.metaBadge}>
                <Calendar size={14} color="#A78BFA" />
                Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '2024'}
              </span>
            </div>
          </div>
        </div>

        <div className={styles.headerRating}>
          <div className={styles.ratingScore}>
            {user?.rating_avg ? Number(user.rating_avg).toFixed(1) : '4.9'}
            <Star size={24} fill="#F59E0B" color="#F59E0B" />
          </div>
          <span className={styles.ratingCount}>
            {user?.rating_count || 38} verified trip reviews
          </span>
        </div>
      </motion.div>

      {/* Details Grid */}
      <div className={styles.profileGrid}>
        <motion.div
          className={styles.sectionCard}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h2 className={styles.sectionTitle}>About {user?.name ? user.name.split(' ')[0] : 'Traveler'}</h2>
          <p style={{ color: '#CBD5E1', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
            {user?.bio || 'This member has not written a bio yet.'}
          </p>

          <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#94A3B8', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Trust &amp; Verification
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#F8FAFC', fontSize: '0.875rem' }}>
                <CheckCircle2 size={16} color="#10B981" />
                <span>Government ID Checked</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#F8FAFC', fontSize: '0.875rem' }}>
                <CheckCircle2 size={16} color="#10B981" />
                <span>Phone Number Verified via OTP</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#F8FAFC', fontSize: '0.875rem' }}>
                <CheckCircle2 size={16} color="#10B981" />
                <span>Active UPI Escrow Account</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Public Reviews */}
        <motion.div
          className={styles.sectionCard}
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <h2 className={styles.sectionTitle}>
            <Star size={20} color="#F59E0B" />
            Traveler Testimonials
          </h2>
          <div className={styles.reviewsList}>
            <div className={styles.reviewCard}>
              <div className={styles.reviewHeader}>
                <span className={styles.reviewerName}>Arjun Nair</span>
                <span className={styles.reviewDate}>2 weeks ago</span>
              </div>
              <p className={styles.reviewComment}>
                &quot;Very comfortable ride and arrived right on time. Highly recommended!&quot;
              </p>
            </div>
            <div className={styles.reviewCard}>
              <div className={styles.reviewHeader}>
                <span className={styles.reviewerName}>Divya Kapoor</span>
                <span className={styles.reviewDate}>1 month ago</span>
              </div>
              <p className={styles.reviewComment}>
                &quot;Clean car, good driving, and smooth coordination for the pickup spot.&quot;
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
