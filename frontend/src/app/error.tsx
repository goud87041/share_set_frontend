'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[Application Runtime Error]:', error);
  }, [error]);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at 50% 30%, #1e293b 0%, #0a0e1a 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{
          maxWidth: '500px',
          width: '100%',
          textAlign: 'center',
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(239, 68, 68, 0.25)',
          borderRadius: '24px',
          padding: '3rem 2rem',
          boxShadow: '0 25px 50px -12px rgba(239, 68, 68, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.25rem',
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#EF4444',
            boxShadow: '0 0 24px rgba(239, 68, 68, 0.3)',
          }}
        >
          <AlertTriangle size={32} />
        </div>

        <div>
          <h1
            style={{
              color: '#F8FAFC',
              fontSize: '1.5rem',
              margin: '0 0 0.5rem 0',
              fontFamily: "var(--font-heading, 'Outfit')",
            }}
          >
            Unexpected Application Interruption
          </h1>
          <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.5, margin: 0 }}>
            {error.message ||
              'A temporary glitch occurred while processing this request. Your data remains secure.'}
          </p>
          {error.digest && (
            <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '0.5rem' }}>
              Error Reference Digest: <code>{error.digest}</code>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
          <Button
            variant="primary"
            size="md"
            leftIcon={<RotateCcw size={16} />}
            onClick={() => reset()}
          >
            Retry Action
          </Button>
          <Link href="/dashboard" style={{ textDecoration: 'none' }}>
            <Button variant="secondary" size="md" leftIcon={<Home size={16} />}>
              Dashboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
