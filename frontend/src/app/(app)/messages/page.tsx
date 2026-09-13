'use client';

import React from 'react';
import Link from 'next/link';
import { MessageSquare, ShieldCheck, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function MessagesPage() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '3rem' }}>
      <div>
        <h1 style={{ fontFamily: "var(--font-heading, 'Outfit')", fontSize: '1.75rem', fontWeight: 700, color: '#F8FAFC', margin: '0 0 0.25rem 0' }}>
          Direct Encrypted Messages
        </h1>
        <p style={{ color: '#94A3B8', fontSize: '0.875rem', margin: 0 }}>
          Live coordination chats with verified drivers and passengers
        </p>
      </div>

      <div
        style={{
          background: 'rgba(15, 23, 42, 0.6)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '16px',
          padding: '2.5rem 1.5rem',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
        }}
      >
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: 'rgba(59, 130, 246, 0.15)',
            border: '1px solid rgba(59, 130, 246, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#60A5FA',
          }}
        >
          <MessageSquare size={28} />
        </div>

        <div style={{ maxWidth: '460px' }}>
          <h3 style={{ color: '#F8FAFC', margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>
            Trip-Bound Coordination Channels
          </h3>
          <p style={{ color: '#94A3B8', fontSize: '0.85rem', lineHeight: 1.5, margin: 0 }}>
            In compliance with India's DPDP Act 2023, direct encrypted chat channels are tied to individual active bookings to safeguard personal contact information.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10B981', fontSize: '0.75rem' }}>
          <ShieldCheck size={16} />
          <span>Privacy Shield: Phone numbers masked until pickup is mutually agreed.</span>
        </div>

        <Link href="/bookings" style={{ textDecoration: 'none', marginTop: '0.5rem' }}>
          <Button variant="primary" size="md" rightIcon={<ArrowRight size={16} />}>
            Go to My Bookings
          </Button>
        </Link>
      </div>
    </div>
  );
}
