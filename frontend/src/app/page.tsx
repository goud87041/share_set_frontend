'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Car,
  MapPin,
  Sparkles,
  ShieldCheck,
  Zap,
  ArrowRight,
  CheckCircle,
  Package,
  Users,
  Star,
  Lock,
  Clock,
  Coins,
  Compass,
} from 'lucide-react';
import { AppShell } from '@/components/layout';
import {
  Button,
  Input,
  Card,
  Modal,
  Badge,
  Avatar,
  Skeleton,
  EmptyState,
  Tabs,
  useToast,
} from '@/components/ui';
import {
  HorizontalScrollShowcase,
  StickySearchDock,
} from '@/components/animation';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('all');
  const [segmentedTab, setSegmentedTab] = useState('provider');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [phoneVal, setPhoneVal] = useState('9876543210');
  const { showToast } = useToast();

  const handleTriggerToast = (type: 'success' | 'error' | 'warning' | 'info') => {
    const titles = {
      success: 'UPI Escrow Confirmed!',
      error: 'Network Timeout',
      warning: 'Seat Reservation Expiring',
      info: 'New Route Match Found',
    };
    const messages = {
      success: 'Your ride from Mumbai to Pune is reserved and confirmed via UPI Escrow.',
      error: 'Unable to reach the GPS server. Reconnecting automatically...',
      warning: 'Please complete UPI checkout within 5 minutes to hold your seat.',
      info: 'A provider just published a trip matching your commute corridor.',
    };
    showToast({
      type,
      title: titles[type],
      message: messages[type],
    });
  };

  return (
    <AppShell
      hideSidebar={true}
      user={{
        name: 'Abhishek Goud',
        email: 'abhishek@setshare.in',
      }}
    >
      <div>
        {/* ============================================================ */}
        {/* HERO SECTION - WHITESPACE DEEP NAVY AESTHETIC                 */}
        {/* ============================================================ */}
        <section
          style={{
            backgroundColor: 'var(--bg-navy)',
            color: '#FFFFFF',
            padding: '5rem 2rem 6rem 2rem',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Background Pattern */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'radial-gradient(circle at 80% 20%, rgba(79, 156, 249, 0.15) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(255, 228, 146, 0.08) 0%, transparent 40%)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              maxWidth: '1280px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '4rem',
              alignItems: 'center',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {/* Left Content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.18)',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  width: 'max-content',
                  fontSize: 'var(--text-xs)',
                  fontWeight: 600,
                  color: '#FFFFFF',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-accent)',
                  }}
                />
                P2P Travel & Space Sharing Network
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: '-0.035em',
                  color: '#FFFFFF',
                }}
              >
                Get More Done with <span style={{ color: 'var(--color-accent)' }}>Set Share</span>
              </h1>

              <p
                style={{
                  fontSize: 'var(--text-lg)',
                  color: '#D4E5FB',
                  lineHeight: 1.6,
                  maxWidth: '520px',
                }}
              >
                Smart peer-to-peer mobility and luggage sharing. Connect with verified daily commuters, monetize empty trunk capacity, and split intercity transit costs with zero surge pricing.
              </p>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                <Link href="/login">
                  <Button
                    variant="accent"
                    size="lg"
                    rightIcon={<ArrowRight size={18} />}
                  >
                    Try Set Share free
                  </Button>
                </Link>
                <Link href="/search">
                  <Button
                    variant="outline"
                    size="lg"
                    style={{
                      color: '#FFFFFF',
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.06)',
                    }}
                  >
                    Explore Routes
                  </Button>
                </Link>
              </div>

              {/* Social Proof */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                }}
              >
                <div style={{ display: 'flex', marginLeft: '8px' }}>
                  {['Rajesh K.', 'Priya S.', 'Vikram M.', 'Ananya D.'].map((name, i) => (
                    <div
                      key={name}
                      style={{
                        marginLeft: i > 0 ? '-12px' : 0,
                        border: '2px solid var(--bg-navy)',
                        borderRadius: '50%',
                      }}
                    >
                      <Avatar name={name} size="sm" />
                    </div>
                  ))}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="#FFE492" color="#FFE492" />
                    ))}
                    <span style={{ fontWeight: 700, fontSize: 'var(--text-sm)', marginLeft: '4px' }}>
                      4.9 / 5
                    </span>
                  </div>
                  <span style={{ fontSize: 'var(--text-xs)', color: '#A5C5F4' }}>
                    Trusted by 45,000+ verified commuters in India
                  </span>
                </div>
              </div>
            </div>

            {/* Right Interactive Mockup (Whitespace SaaS Illustration style) */}
            <div style={{ position: 'relative' }}>
              <div
                style={{
                  background: '#FFFFFF',
                  borderRadius: 'var(--radius-xl)',
                  padding: '1.75rem',
                  boxShadow: '0 25px 60px rgba(0, 0, 0, 0.35)',
                  color: 'var(--text-primary)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.25rem',
                }}
              >
                {/* Mockup Top Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid #F1F5F9',
                    paddingBottom: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: '#EBF3FE',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-navy)',
                      }}
                    >
                      <Car size={20} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 'var(--text-sm)', color: 'var(--color-navy)' }}>
                        Live Intercity Match
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                        Express Highway • Departure in 45 min
                      </div>
                    </div>
                  </div>
                  <Badge variant="completed" pulse={true}>
                    Live Match
                  </Badge>
                </div>

                {/* Route Pill */}
                <div
                  style={{
                    background: '#F8FAFC',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1rem',
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <MapPin size={16} color="var(--color-navy)" />
                    <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--color-navy)' }}>
                      Mumbai (BKC Hub)
                    </span>
                    <ArrowRight size={14} color="#94A3B8" />
                    <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--color-navy)' }}>
                      Pune (Hinjawadi Phase 1)
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span>Distance: 148 km</span>
                    <span style={{ fontWeight: 700, color: 'var(--color-navy)', fontSize: 'var(--text-sm)' }}>
                      ₹380 / seat • ₹180 / 10kg
                    </span>
                  </div>
                </div>

                {/* Driver & Space Attributes */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '0.75rem',
                  }}
                >
                  <div
                    style={{
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-md)',
                      background: '#F0F9FF',
                      border: '1px solid #BAE6FD',
                    }}
                  >
                    <div style={{ fontSize: '11px', color: '#0369A1', fontWeight: 600 }}>
                      Available Capacity
                    </div>
                    <div style={{ fontWeight: 700, color: '#0C4A6E', fontSize: 'var(--text-sm)', marginTop: '2px' }}>
                      2 Seats + 40kg Space
                    </div>
                  </div>
                  <div
                    style={{
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-md)',
                      background: '#ECFDF5',
                      border: '1px solid #A7F3D0',
                    }}
                  >
                    <div style={{ fontSize: '11px', color: '#047857', fontWeight: 600 }}>
                      Trust & KYC Matrix
                    </div>
                    <div style={{ fontWeight: 700, color: '#064E3B', fontSize: 'var(--text-sm)', marginTop: '2px' }}>
                      Aadhaar Verified 100%
                    </div>
                  </div>
                </div>

                {/* Instant Escrow Pay Button */}
                <Button
                  variant="navy"
                  size="md"
                  rightIcon={<ArrowRight size={16} />}
                  onClick={() => handleTriggerToast('success')}
                  style={{ width: '100%' }}
                >
                  Confirm with UPI Escrow Guarantee
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* STICKY QUICK SEARCH DOCK                                      */}
        {/* ============================================================ */}
        <StickySearchDock />

        {/* ============================================================ */}
        {/* STICKY HORIZONTAL SCROLL SHOWCASE (GSAP / FRAMER MOTION)      */}
        {/* ============================================================ */}
        <HorizontalScrollShowcase />

        {/* ============================================================ */}
        {/* WHITESPACE "WORK TOGETHER / TRAVEL TOGETHER" LIGHT SECTION     */}
        {/* ============================================================ */}
        <section
          style={{
            backgroundColor: '#FFFFFF',
            padding: '6rem 2rem',
          }}
        >
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#EBF3FE',
                  color: '#1E60D5',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: 'var(--text-xs)',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '1rem',
                }}
              >
                Peer-to-Peer Logistics
              </div>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  fontWeight: 800,
                  color: 'var(--color-navy)',
                  letterSpacing: '-0.03em',
                  marginBottom: '1rem',
                }}
              >
                Work together, travel together, save together
              </h2>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: 'var(--text-lg)',
                  maxWidth: '680px',
                  margin: '0 auto',
                }}
              >
                Cut travel expenses by up to 70% while transforming wasted vehicular space into sustainable community logistics.
              </p>
            </div>

            {/* 4 Feature Columns matching Whitespace Clean Cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '2rem',
              }}
            >
              {[
                {
                  icon: <Car size={24} />,
                  title: 'Seat & Ride Sharing',
                  desc: 'Split fuel costs with verified professionals commuting along your daily office route or intercity highway.',
                  action: 'Explore Rides',
                },
                {
                  icon: <Package size={24} />,
                  title: 'Trunk & Space Logistics',
                  desc: 'Monetize excess boot space. Carry peer parcels, documents, or luggage safely for trusted community members.',
                  action: 'Offer Space',
                },
                {
                  icon: <ShieldCheck size={24} />,
                  title: 'Aadhaar Verified Trust',
                  desc: 'Multi-layer security with DigiLocker verification, emergency SOS contacts, and encrypted ride PIN validation.',
                  action: 'Trust Standards',
                },
                {
                  icon: <Coins size={24} />,
                  title: 'Zero Commission Escrow',
                  desc: 'Automated UPI payout released instantly once OTP or QR verification triggers at destination arrival.',
                  action: 'UPI Escrow Flow',
                },
              ].map((feat, idx) => (
                <div
                  key={idx}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-xl)',
                    padding: '2rem',
                    boxShadow: '0 8px 24px rgba(4, 56, 115, 0.06)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all var(--transition-normal)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: 'var(--radius-lg)',
                        background: '#EBF3FE',
                        color: 'var(--color-navy)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '1.5rem',
                      }}
                    >
                      {feat.icon}
                    </div>
                    <h3
                      style={{
                        fontSize: 'var(--text-xl)',
                        fontWeight: 700,
                        color: 'var(--color-navy)',
                        marginBottom: '0.75rem',
                      }}
                    >
                      {feat.title}
                    </h3>
                    <p
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: 'var(--text-sm)',
                        lineHeight: 1.6,
                      }}
                    >
                      {feat.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      paddingTop: '1.5rem',
                      marginTop: '1.5rem',
                      borderTop: '1px solid #F1F5F9',
                    }}
                  >
                    <Button variant="ghost" size="sm" rightIcon={<ArrowRight size={14} />}>
                      {feat.action}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* INTERACTIVE COMPONENT SYSTEM PLAYGROUND                       */}
        {/* ============================================================ */}
        <section
          style={{
            backgroundColor: 'var(--bg-secondary)',
            padding: '5rem 2rem',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
            <div style={{ marginBottom: '3rem' }}>
              <Badge variant="active">Live Design System</Badge>
              <h2
                style={{
                  fontSize: 'var(--text-3xl)',
                  fontWeight: 800,
                  color: 'var(--color-navy)',
                  marginTop: '0.5rem',
                }}
              >
                Whitespace UI Component Suite
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-base)' }}>
                Test all interactive elements rendered with the new Whitespace palette and high-contrast typography.
              </p>
            </div>

            {/* Buttons Showcase */}
            <Card variant="default" padding="spacious" style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: 'var(--text-lg)', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                Button Variants & Whitespace Signatures
              </h3>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <Button variant="accent" rightIcon={<ArrowRight size={16} />}>
                  Accent Yellow (Whitespace CTA)
                </Button>
                <Button variant="navy">Deep Royal Navy</Button>
                <Button variant="primary">Sky Blue Primary</Button>
                <Button variant="secondary">Secondary Clean</Button>
                <Button variant="outline">Outline Border</Button>
                <Button variant="ghost">Ghost Plain</Button>
                <Button variant="danger">Danger Alert</Button>
                <Button variant="success">Success Positive</Button>
                <Button variant="primary" isLoading={true}>
                  Saving
                </Button>
              </div>
            </Card>

            {/* Tabs & Segmented Controls */}
            <Card variant="default" padding="spacious" style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: 'var(--text-lg)', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                Tabs & Segmented Selectors
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <Tabs
                  variant="underline"
                  activeTab={activeTab}
                  onChange={setActiveTab}
                  tabs={[
                    { id: 'all', label: 'All Trips & Space' },
                    { id: 'rides', label: 'Seat Rides Only', badge: 14 },
                    { id: 'cargo', label: 'Trunk Cargo Only', badge: 8 },
                    { id: 'recurring', label: 'Daily Commutes' },
                  ]}
                />
                <div style={{ width: 'max-content' }}>
                  <Tabs
                    variant="segmented"
                    activeTab={segmentedTab}
                    onChange={setSegmentedTab}
                    tabs={[
                      { id: 'provider', label: 'Share Ride / Space' },
                      { id: 'rider', label: 'Book Ride / Send Parcel' },
                    ]}
                  />
                </div>
              </div>
            </Card>

            {/* Inputs & Toast Triggers */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '2rem',
                marginBottom: '2rem',
              }}
            >
              <Card variant="default" padding="normal">
                <h3 style={{ fontSize: 'var(--text-base)', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                  Form Controls & Inputs
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <Input
                    label="Search Location"
                    placeholder="Enter locality or landmark..."
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    leftIcon={<MapPin size={16} />}
                  />
                  <Input
                    label="Mobile Phone (India)"
                    type="tel"
                    isPhone={true}
                    value={phoneVal}
                    onChange={(e) => setPhoneVal(e.target.value)}
                    helperText="We will send an OTP via SMS/WhatsApp"
                  />
                </div>
              </Card>

              <Card variant="default" padding="normal">
                <h3 style={{ fontSize: 'var(--text-base)', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                  Interactive Toast Triggers
                </h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Test floating notification feedback in the new theme:
                </p>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <Button variant="success" size="sm" onClick={() => handleTriggerToast('success')}>
                    UPI Success
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleTriggerToast('error')}>
                    Error Alert
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => handleTriggerToast('warning')}>
                    Warning Toast
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleTriggerToast('info')}>
                    Info Notice
                  </Button>
                </div>
                <div style={{ marginTop: '1.5rem' }}>
                  <Button variant="navy" size="sm" onClick={() => setIsModalOpen(true)}>
                    Launch Interactive Modal
                  </Button>
                </div>
              </Card>
            </div>

            {/* Badges and Avatars */}
            <Card variant="default" padding="normal">
              <h3 style={{ fontSize: 'var(--text-base)', color: 'var(--color-navy)', marginBottom: '1rem' }}>
                Status Badges & Online Avatars
              </h3>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <Badge variant="active" pulse={true}>
                  Active Commuter
                </Badge>
                <Badge variant="completed">Verified Trip</Badge>
                <Badge variant="pending">Pending Payment</Badge>
                <Badge variant="paid">UPI Escrow Paid</Badge>
                <Badge variant="cancelled">Cancelled</Badge>
                <Badge variant="neutral">Draft Route</Badge>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: 'auto' }}>
                  <Avatar name="Abhishek Goud" size="sm" isOnline={true} />
                  <Avatar name="Pooja Sharma" size="md" isOnline={true} />
                  <Avatar name="Vikram Mehta" size="lg" isOnline={false} />
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Modal Demonstration */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Instant Route Verification"
          size="md"
          footer={
            <>
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="navy"
                onClick={() => {
                  setIsModalOpen(false);
                  handleTriggerToast('success');
                }}
              >
                Confirm Match
              </Button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
              You are about to lock in 2 seats and 30kg trunk capacity on Mumbai → Pune Expressway with verified driver <strong>Rajesh Kumar</strong>.
            </p>
            <div
              style={{
                background: '#F8FAFC',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', marginBottom: '6px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Passenger Fare:</span>
                <span style={{ fontWeight: 700, color: 'var(--color-navy)' }}>₹760.00</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', marginBottom: '6px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Luggage Space (30kg):</span>
                <span style={{ fontWeight: 700, color: 'var(--color-navy)' }}>₹320.00</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--text-sm)', borderTop: '1px solid #E2E8F0', paddingTop: '6px' }}>
                <span style={{ fontWeight: 700, color: 'var(--color-navy)' }}>Total in Escrow:</span>
                <span style={{ fontWeight: 800, color: 'var(--color-navy)', fontSize: 'var(--text-base)' }}>₹1,080.00</span>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </AppShell>
  );
}
