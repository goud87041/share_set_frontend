'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  ArrowRight,
  Shield,
  MapPin,
  Users,
  Zap,
  ChevronRight,
} from 'lucide-react';
import { requestOtp, getGoogleAuthUrl } from '@/lib/api/auth.api';
import { useToast } from '@/components/ui/Toast';
import styles from './login.module.css';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  /* Show OAuth error if redirected back from failed Google login */
  useEffect(() => {
    const error = searchParams.get('error');
    if (error) {
      const messages: Record<string, string> = {
        oauth_failed: 'Google sign-in was cancelled or failed. Please try again.',
        token_failed: 'Authentication succeeded but session could not be created. Please try again.',
        missing_tokens: 'Sign-in could not be completed. Please try again.',
        profile_fetch_failed: 'Signed in but profile could not be loaded. Please try again.',
      };
      showToast({
        type: 'error',
        title: 'Sign-in failed',
        message: messages[error] ?? 'An unexpected error occurred during sign-in.',
      });
    }
  }, [searchParams, showToast]);

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; phone?: string; consent?: string }>({});

  /* ─── Validation ────────────────────────────────── */

  function validate(): boolean {
    const newErrors: typeof errors = {};

    if (!email.trim() && !phone.trim()) {
      newErrors.email = 'Email or phone number is required';
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Enter a valid email address';
    }

    if (phone.trim() && !/^[6-9]\d{9}$/.test(phone)) {
      newErrors.phone = 'Enter a valid 10-digit Indian phone number';
    }

    if (!dpdpConsent) {
      newErrors.consent = 'You must consent to continue';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  /* ─── Send OTP ──────────────────────────────────── */

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await requestOtp({
        email: email.trim() || undefined,
        phone: phone.trim() ? `+91${phone.trim()}` : undefined,
        dpdp_consent: dpdpConsent,
      });

      // Persist identifier for the verify page
      sessionStorage.setItem(
        'auth_pending',
        JSON.stringify({
          email: email.trim() || undefined,
          phone: phone.trim() ? `+91${phone.trim()}` : undefined,
        }),
      );

      showToast({
        type: 'success',
        title: 'OTP Sent',
        message: 'Check your email or phone for the verification code.',
      });

      router.push('/verify');
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Failed to send OTP. Please try again.';
      showToast({ type: 'error', title: 'Error', message });
    } finally {
      setIsSubmitting(false);
    }
  }

  /* ─── Google OAuth ──────────────────────────────── */

  function handleGoogleLogin() {
    window.location.href = getGoogleAuthUrl();
  }

  /* ─── Feature highlights (left panel) ───────────── */

  const features = [
    { icon: MapPin, title: 'Smart Matching', desc: 'AI-scored route matching for the best rides' },
    { icon: Users, title: 'Peer-to-Peer', desc: 'Connect directly with verified providers' },
    { icon: Zap, title: 'Instant Payments', desc: 'UPI Intent, Collect & QR — pay seamlessly' },
    { icon: Shield, title: 'DPDP Compliant', desc: 'Your data is protected under Indian law' },
  ];

  return (
    <div className={styles.container}>
      {/* ─── Left Panel: Brand / Illustration ─── */}
      <motion.div
        className={styles.leftPanel}
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className={styles.brandSection}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <MapPin size={28} />
            </div>
            <span className={styles.logoText}>Set Share</span>
          </div>
          <h1 className={styles.heroTitle}>
            Share Rides,
            <br />
            <span className={styles.heroAccent}>Save Together.</span>
          </h1>
          <p className={styles.heroDescription}>
            India&apos;s premium peer-to-peer travel &amp; space sharing platform
            with real-time GPS tracking and instant UPI payments.
          </p>
        </div>

        <div className={styles.features}>
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className={styles.featureItem}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
            >
              <div className={styles.featureIcon}>
                <f.icon size={20} />
              </div>
              <div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ─── Right Panel: Login Form ─── */}
      <motion.div
        className={styles.rightPanel}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
      >
        <div className={styles.formCard}>
          <div className={styles.formHeader}>
            <h2 className={styles.formTitle}>Welcome back</h2>
            <p className={styles.formSubtitle}>
              Sign in to continue your journey
            </p>
          </div>

          <form onSubmit={handleSendOtp} className={styles.form}>
            {/* Email Input */}
            <div className={styles.inputGroup}>
              <label htmlFor="login-email" className={styles.label}>
                Email Address
              </label>
              <div className={`${styles.inputWrapper} ${errors.email ? styles.inputError : ''}`}>
                <Mail size={18} className={styles.inputIcon} />
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  className={styles.input}
                  autoComplete="email"
                />
              </div>
              <AnimatePresence>
                {errors.email && (
                  <motion.span
                    className={styles.errorText}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                  >
                    {errors.email}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Divider */}
            <div className={styles.divider}>
              <span>or</span>
            </div>

            {/* Phone Input */}
            <div className={styles.inputGroup}>
              <label htmlFor="login-phone" className={styles.label}>
                Phone Number
              </label>
              <div className={`${styles.inputWrapper} ${errors.phone ? styles.inputError : ''}`}>
                <Phone size={18} className={styles.inputIcon} />
                <span className={styles.phonePrefix}>+91</span>
                <input
                  id="login-phone"
                  type="tel"
                  placeholder="9876543210"
                  value={phone}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                    setPhone(val);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  className={styles.input}
                  autoComplete="tel"
                  maxLength={10}
                />
              </div>
              <AnimatePresence>
                {errors.phone && (
                  <motion.span
                    className={styles.errorText}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                  >
                    {errors.phone}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* DPDP Consent */}
            <div className={styles.consentGroup}>
              <label className={styles.consentLabel} htmlFor="dpdp-consent">
                <input
                  id="dpdp-consent"
                  type="checkbox"
                  checked={dpdpConsent}
                  onChange={(e) => {
                    setDpdpConsent(e.target.checked);
                    if (errors.consent) setErrors((prev) => ({ ...prev, consent: undefined }));
                  }}
                  className={styles.checkbox}
                />
                <span className={styles.checkboxCustom} />
                <span className={styles.consentText}>
                  I consent to the processing of my personal data as per the{' '}
                  <a href="/privacy" className={styles.consentLink}>
                    DPDP Act 2023
                  </a>{' '}
                  and{' '}
                  <a href="/privacy" className={styles.consentLink}>
                    Privacy Policy
                  </a>
                </span>
              </label>
              <AnimatePresence>
                {errors.consent && (
                  <motion.span
                    className={styles.errorText}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                  >
                    {errors.consent}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Send OTP Button */}
            <motion.button
              type="submit"
              className={styles.submitButton}
              disabled={isSubmitting}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              {isSubmitting ? (
                <div className={styles.spinner} />
              ) : (
                <>
                  Send OTP
                  <ArrowRight size={18} />
                </>
              )}
            </motion.button>
          </form>

          {/* Separator */}
          <div className={styles.separator}>
            <span>or continue with</span>
          </div>

          {/* Google OAuth */}
          <motion.button
            type="button"
            className={styles.googleButton}
            onClick={handleGoogleLogin}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
          >
            <svg className={styles.googleIcon} viewBox="0 0 24 24" width="20" height="20">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span>Continue with Google</span>
            <ChevronRight size={16} className={styles.googleArrow} />
          </motion.button>

          <p className={styles.footerText}>
            New to Set Share? Your account will be created automatically.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#94A3B8' }}>Loading login...</div>}>
      <LoginContent />
    </Suspense>
  );
}
