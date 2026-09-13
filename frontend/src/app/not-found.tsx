'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Compass, Search, Home } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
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
          maxWidth: '520px',
          width: '100%',
          textAlign: 'center',
          background: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '24px',
          padding: '3rem 2rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.25rem',
        }}
      >
        {/* Animated Compass Icon */}
        <motion.div
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(79, 70, 229, 0.4) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#818CF8',
            boxShadow: '0 0 32px rgba(99, 102, 241, 0.35)',
          }}
        >
          <Compass size={36} />
        </motion.div>

        <div>
          <div
            style={{
              fontSize: '4.5rem',
              fontWeight: 900,
              fontFamily: "var(--font-heading, 'Outfit')",
              lineHeight: 1,
              background: 'linear-gradient(135deg, #60A5FA 0%, #A855F7 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.04em',
            }}
          >
            404
          </div>
          <h1
            style={{
              color: '#F8FAFC',
              fontSize: '1.5rem',
              margin: '0.75rem 0 0.5rem 0',
              fontFamily: "var(--font-heading, 'Outfit')",
            }}
          >
            Route Corridor Not Found
          </h1>
          <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.5, margin: 0 }}>
            The travel corridor, booking record, or space you are looking for does not exist
            or has already completed its scheduled journey.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/search" style={{ textDecoration: 'none' }}>
            <Button variant="primary" size="md" leftIcon={<Search size={16} />}>
              Search Active Trips
            </Button>
          </Link>
          <Link href="/dashboard" style={{ textDecoration: 'none' }}>
            <Button variant="secondary" size="md" leftIcon={<Home size={16} />}>
              Return to Dashboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
