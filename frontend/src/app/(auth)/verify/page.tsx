'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, RefreshCw } from 'lucide-react';
import { verifyOtp, requestOtp } from '@/lib/api/auth.api';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/components/ui/Toast';
import styles from './verify.module.css';

const OTP_LENGTH = 6;
const RESEND_COOLDOWN = 60; // seconds

export default function VerifyPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const login = useAuthStore((s) => s.login);

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [countdown, setCountdown] = useState(RESEND_COOLDOWN);
  const [error, setError] = useState('');

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const authPendingRef = useRef<{ email?: string; phone?: string } | null>(null);

  /* ─── Load pending auth data ────────────────────── */

  useEffect(() => {
    const raw = sessionStorage.getItem('auth_pending');
    if (!raw) {
      router.replace('/login');
      return;
    }
    authPendingRef.current = JSON.parse(raw);
  }, [router]);

  /* ─── Countdown Timer ───────────────────────────── */

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((c) => c - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  /* ─── Auto-focus first input ────────────────────── */

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  /* ─── Submit OTP ────────────────────────────────── */

  const handleSubmit = useCallback(
    async (code: string) => {
      if (!authPendingRef.current) return;
      setIsVerifying(true);
      setError('');

      try {
        const result = await verifyOtp({
          email: authPendingRef.current.email,
          phone: authPendingRef.current.phone,
          code,
        });

        // Success!
        login(
          result.user,
          result.tokens.access_token,
          result.tokens.refresh_token,
        );

        setIsSuccess(true);
        sessionStorage.removeItem('auth_pending');

        showToast({
          type: 'success',
          title: 'Welcome!',
          message: `Signed in as ${result.user.name || result.user.email}`,
        });

        // Delay redirect to show success animation
        setTimeout(() => {
          router.replace('/dashboard');
        }, 1500);
      } catch (err: unknown) {
        const message =
          (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
          'Invalid OTP. Please try again.';
        setError(message);
        setOtp(Array(OTP_LENGTH).fill(''));
        inputRefs.current[0]?.focus();
      } finally {
        setIsVerifying(false);
      }
    },
    [login, router, showToast],
  );

  /* ─── OTP Input Handlers ────────────────────────── */

  function handleChange(index: number, value: string) {
    if (error) setError('');

    // Only allow single digit
    const digit = value.replace(/\D/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    // Auto-focus next input
    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit on last digit
    if (digit && index === OTP_LENGTH - 1) {
      const code = newOtp.join('');
      if (code.length === OTP_LENGTH) {
        handleSubmit(code);
      }
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasteData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasteData) return;

    const newOtp = [...otp];
    pasteData.split('').forEach((char, i) => {
      if (i < OTP_LENGTH) newOtp[i] = char;
    });
    setOtp(newOtp);

    // Focus last filled or next empty
    const focusIndex = Math.min(pasteData.length, OTP_LENGTH - 1);
    inputRefs.current[focusIndex]?.focus();

    if (pasteData.length === OTP_LENGTH) {
      handleSubmit(newOtp.join(''));
    }
  }

  /* ─── Resend OTP ────────────────────────────────── */

  async function handleResend() {
    if (countdown > 0 || !authPendingRef.current || isResending) return;
    setIsResending(true);
    setError('');

    try {
      await requestOtp({
        email: authPendingRef.current.email,
        phone: authPendingRef.current.phone,
        dpdp_consent: true,
      });
      setCountdown(RESEND_COOLDOWN);
      showToast({
        type: 'success',
        title: 'OTP Resent',
        message: 'A new verification code has been sent.',
      });
    } catch {
      showToast({
        type: 'error',
        title: 'Error',
        message: 'Failed to resend OTP. Please try again.',
      });
    } finally {
      setIsResending(false);
    }
  }

  /* ─── Format countdown ─────────────────────────── */

  const minutes = Math.floor(countdown / 60);
  const seconds = countdown % 60;
  const countdownDisplay = `${minutes}:${seconds.toString().padStart(2, '0')}`;

  /* ─── Identifier display ────────────────────────── */

  const identifier = authPendingRef.current?.email || authPendingRef.current?.phone || '';

  return (
    <div className={styles.container}>
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* Back Button */}
        <motion.button
          className={styles.backButton}
          onClick={() => router.push('/login')}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={18} />
          <span>Back</span>
        </motion.button>

        <AnimatePresence mode="wait">
          {isSuccess ? (
            /* ─── Success State ─── */
            <motion.div
              key="success"
              className={styles.successState}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, type: 'spring', damping: 15 }}
            >
              <div className={styles.successIcon}>
                <CheckCircle2 size={48} />
              </div>
              <h2 className={styles.successTitle}>Verified!</h2>
              <p className={styles.successText}>
                Redirecting to your dashboard...
              </p>
              <div className={styles.successBar}>
                <motion.div
                  className={styles.successBarFill}
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.5, ease: 'linear' }}
                />
              </div>
            </motion.div>
          ) : (
            /* ─── OTP Entry State ─── */
            <motion.div
              key="otp"
              className={styles.otpSection}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className={styles.header}>
                <div className={styles.iconCircle}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M22 7l-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <h1 className={styles.title}>Verify Your Identity</h1>
                <p className={styles.subtitle}>
                  We&apos;ve sent a 6-digit code to{' '}
                  <span className={styles.identifier}>{identifier}</span>
                </p>
              </div>

              {/* OTP Inputs */}
              <div className={styles.otpGrid} onPaste={handlePaste}>
                {otp.map((digit, index) => (
                  <motion.input
                    key={index}
                    ref={(el) => { inputRefs.current[index] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className={`${styles.otpInput} ${digit ? styles.otpFilled : ''} ${error ? styles.otpError : ''}`}
                    disabled={isVerifying}
                    aria-label={`Digit ${index + 1}`}
                    autoComplete="one-time-code"
                    initial={false}
                    animate={error ? { x: [0, -6, 6, -4, 4, 0] } : {}}
                    transition={{ duration: 0.4 }}
                  />
                ))}
              </div>

              {/* Error Message */}
              <AnimatePresence>
                {error && (
                  <motion.p
                    className={styles.errorMessage}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                  >
                    {error}
                  </motion.p>
                )}
              </AnimatePresence>

              {/* Verifying indicator */}
              {isVerifying && (
                <div className={styles.verifyingState}>
                  <div className={styles.spinner} />
                  <span>Verifying...</span>
                </div>
              )}

              {/* Resend */}
              <div className={styles.resendSection}>
                {countdown > 0 ? (
                  <p className={styles.resendCountdown}>
                    Resend code in <span className={styles.timer}>{countdownDisplay}</span>
                  </p>
                ) : (
                  <motion.button
                    className={styles.resendButton}
                    onClick={handleResend}
                    disabled={isResending}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <RefreshCw size={14} className={isResending ? styles.spinning : ''} />
                    {isResending ? 'Sending...' : 'Resend OTP'}
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
