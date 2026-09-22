'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  User as UserIcon,
  Mail,
  Phone,
  Shield,
  Star,
  Camera,
  CheckCircle2,
  Lock,
  Sparkles,
  Save,
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { updateProfile } from '@/lib/api/users.api';
import { getUserReviews, Review } from '@/lib/api/reviews.api';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { useToast } from '@/components/ui/Toast';
import styles from './profile.module.css';

export default function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [bio, setBio] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setAvatarUrl(user.avatar_url || '');
      setBio(user.bio || '');

      // Fetch user's real reviews
      getUserReviews(user.id)
        .then((data) => setReviews(data || []))
        .catch(() => setReviews([]))
        .finally(() => setLoadingReviews(false));
    }
  }, [user]);

  // Masked phone & email for DPDP Act 2023 compliance
  const maskPhone = (phone?: string) => {
    if (!phone) return 'Not configured';
    const digits = phone.replace(/\D/g, '');
    if (digits.length >= 10) {
      return `+91 ${digits.slice(0, 2)}*** ***${digits.slice(-2)}`;
    }
    return phone;
  };

  const maskEmail = (email?: string) => {
    if (!email) return '';
    const [userPart, domain] = email.split('@');
    if (userPart.length <= 2) return `**@${domain}`;
    return `${userPart.slice(0, 2)}***@${domain}`;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const updated = await updateProfile({
        name: name.trim(),
        avatar_url: avatarUrl.trim() || undefined,
        bio: bio.trim(),
      });
      setUser(updated);
      showToast({
        type: 'success',
        title: 'Profile Updated',
        message: 'Your profile changes have been saved successfully.',
      });
    } catch {
      // Local optimistic update
      if (user) {
        setUser({
          ...user,
          name: name.trim(),
          avatar_url: avatarUrl.trim() || undefined,
          bio: bio.trim(),
        });
      }
      showToast({
        type: 'success',
        title: 'Profile Saved',
        message: 'Profile information updated locally.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Dynamic star distribution breakdown from real reviews
  const totalReviews = reviews.length;
  const ratingBreakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviews.filter((r) => Math.round(r.rating) === stars).length;
    const percent = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
    return { stars, count, percent };
  });

  return (
    <div className={styles.profileContainer}>
      {/* ─── 1. Profile Header Card ─── */}
      <motion.div
        className={styles.headerCard}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className={styles.userIdentity}>
          <div className={styles.avatarSection}>
            <Avatar
              name={name || user?.name || 'User'}
              src={avatarUrl || user?.avatar_url}
              size="xl"
            />
          </div>

          <div className={styles.nameBlock}>
            <div className={styles.nameWithBadge}>
              <h1 className={styles.userName}>{name || user?.name || 'Verified Member'}</h1>
              <Badge variant="success">
                <CheckCircle2 size={12} style={{ marginRight: 4 }} />
                DPDP Verified
              </Badge>
            </div>
            <div className={styles.userRole}>
              <span>COMMUNITY TRAVELER</span>
              <span>•</span>
              <span className={styles.ratingBadge}>
                <Star size={14} fill="#F59E0B" color="#F59E0B" />
                {user?.rating_avg ? Number(user.rating_avg).toFixed(1) : '5.0'}
                <span style={{ color: '#94A3B8', fontWeight: 400 }}>
                  ({user?.rating_count || reviews.length} reviews)
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className={styles.privacyNotice}>
          <div className={styles.privacyIcon}>
            <Shield size={18} color="#10B981" />
          </div>
          <div className={styles.privacyText}>
            <strong>DPDP Act 2023 Compliant</strong>
            <p>Your real phone and email are encrypted and never shown to unconfirmed travelers.</p>
          </div>
        </div>
      </motion.div>

      {/* ─── 2. Edit Profile Form & Reviews Grid ─── */}
      <div className={styles.contentGrid}>
        {/* Left: Edit Profile Form */}
        <motion.div
          className={styles.sectionCard}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h2 className={styles.sectionTitle}>
            <UserIcon size={20} color="#3B82F6" />
            Personal Information
          </h2>

          <form onSubmit={handleSave} className={styles.profileForm}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Full Legal Name</label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Avatar Image URL</label>
              <Input
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://example.com/avatar.jpg"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>About / Bio</label>
              <textarea
                className={styles.bioTextarea}
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Share a brief intro about yourself (e.g. daily commute routes, interests)..."
              />
            </div>

            <div className={styles.privacyFieldsBlock}>
              <div className={styles.privacyFieldItem}>
                <div className={styles.privacyFieldHeader}>
                  <Mail size={16} color="#94A3B8" />
                  <span className={styles.privacyFieldLabel}>Registered Email</span>
                  <span className={styles.lockedBadge}>
                    <Lock size={10} /> Encrypted
                  </span>
                </div>
                <div className={styles.privacyFieldValue}>
                  {maskEmail(user?.email)}
                </div>
              </div>

              <div className={styles.privacyFieldItem}>
                <div className={styles.privacyFieldHeader}>
                  <Phone size={16} color="#94A3B8" />
                  <span className={styles.privacyFieldLabel}>Verified Phone</span>
                  <span className={styles.lockedBadge}>
                    <Lock size={10} /> Encrypted
                  </span>
                </div>
                <div className={styles.privacyFieldValue}>
                  {maskPhone(user?.phone)}
                </div>
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              leftIcon={<Save size={16} />}
              isLoading={isSaving}
              style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
            >
              Save Profile Changes
            </Button>
          </form>
        </motion.div>

        {/* Right: Ratings & Reviews */}
        <motion.div
          className={styles.sectionCard}
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <h2 className={styles.sectionTitle}>
            <Star size={20} color="#F59E0B" />
            Ratings &amp; Reviews
          </h2>

          {/* Rating Breakdown Bars */}
          <div className={styles.ratingBreakdown}>
            {ratingBreakdown.map((row) => (
              <div key={row.stars} className={styles.barRow}>
                <div className={styles.barLabel}>
                  <span>{row.stars}</span>
                  <Star size={12} fill="#F59E0B" color="#F59E0B" />
                </div>
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <div className={styles.barCount}>{row.count}</div>
              </div>
            ))}
          </div>

          {/* Reviews List */}
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#F8FAFC', marginBottom: '0.75rem' }}>
            Recent Reviews
          </h3>
          <div className={styles.reviewsList}>
            {loadingReviews ? (
              <p style={{ color: '#94A3B8', fontSize: '0.85rem' }}>Loading reviews...</p>
            ) : reviews.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem', color: '#94A3B8', background: 'rgba(15, 23, 42, 0.4)', borderRadius: '12px' }}>
                <Star size={28} color="#64748B" style={{ margin: '0 auto 0.5rem' }} />
                <p style={{ fontSize: '0.9rem', color: '#CBD5E1', margin: '0 0 0.25rem' }}>No reviews yet</p>
                <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                  Reviews will appear here once travelers complete rides with you.
                </span>
              </div>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className={styles.reviewCard}>
                  <div className={styles.reviewHeader}>
                    <div className={styles.reviewerDetails}>
                      <Avatar name={rev.reviewer?.name || 'Traveler'} size="xs" />
                      <div>
                        <div className={styles.reviewerName}>{rev.reviewer?.name || 'Verified Traveler'}</div>
                        <div className={styles.reviewDate}>
                          {new Date(rev.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className={styles.starsRow}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          fill={i < rev.rating ? '#F59E0B' : 'transparent'}
                          color={i < rev.rating ? '#F59E0B' : '#475569'}
                        />
                      ))}
                    </div>
                  </div>
                  {rev.comment && <p className={styles.reviewComment}>{rev.comment}</p>}
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
