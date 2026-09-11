'use client';

import React, { useState } from 'react';
import {
  Car,
  MapPin,
  Sparkles,
  Shield,
  Zap,
  Navigation,
  Compass,
  ArrowRight,
  CheckCircle,
  Clock,
  Coins,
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

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('all');
  const [segmentedTab, setSegmentedTab] = useState('provider');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [phoneVal, setPhoneVal] = useState('9876543210');
  const { showToast } = useToast();

  const handleTriggerToast = (type: 'success' | 'error' | 'warning' | 'info') => {
    const titles = {
      success: 'Booking Confirmed!',
      error: 'Connection Lost',
      warning: 'Seat Reservation Expiring',
      info: 'New Route Match Found',
    };
    const messages = {
      success: 'Your ride from Mumbai to Pune is reserved and confirmed via UPI.',
      error: 'Unable to reach the GPS server. Reconnecting automatically...',
      warning: 'Please complete UPI checkout within 5 minutes to hold your seat.',
      info: 'A provider just published a trip matching your commute route.',
    };
    showToast({
      type,
      title: titles[type],
      message: messages[type],
    });
  };

  return (
    <AppShell
      user={{
        name: 'Abhishek Goud',
        email: 'abhishek@setshare.in',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* Hero Section */}
        <section
          style={{
            position: 'relative',
            padding: '2.5rem 2rem',
            borderRadius: '24px',
            background:
              'linear-gradient(135deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.9) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.6)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-100px',
              right: '-100px',
              width: '300px',
              height: '300px',
              background: 'radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />
          <div style={{ maxWidth: '780px', position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <Badge variant="active" showDot pulse>
                Phase 1 Active • Design System Ready
              </Badge>
              <Badge variant="paid">DPDP Act 2023 Compliant</Badge>
              <Badge variant="completed">Next.js 14 App Router</Badge>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                lineHeight: 1.15,
                fontWeight: 800,
                letterSpacing: '-0.03em',
                marginBottom: '1rem',
                background: 'linear-gradient(135deg, #FFFFFF 30%, #93C5FD 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Peer-to-Peer Travel & Space Sharing Platform
            </h1>

            <p
              style={{
                fontSize: '1.05rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                marginBottom: '1.75rem',
              }}
            >
              Seamless intercity ridesharing, vehicle capacity monetization, and space sharing with
              sub-second WebSocket dispatch, instant UPI integration, and cryptographic contact release.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Button
                variant="primary"
                size="lg"
                leftIcon={<Sparkles size={18} />}
                onClick={() => setIsModalOpen(true)}
              >
                Explore Components Modal
              </Button>
              <Button
                variant="secondary"
                size="lg"
                leftIcon={<Zap size={18} />}
                onClick={() => handleTriggerToast('success')}
              >
                Test Real-time Toast
              </Button>
            </div>
          </div>
        </section>

        {/* Component Showcase Tabs */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>
                Design System & Primitives
              </h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                Verifying typography, micro-interactions, responsive states and tokens
              </p>
            </div>

            <Tabs
              variant="pill"
              activeTab={activeTab}
              onChange={setActiveTab}
              tabs={[
                { id: 'all', label: 'All Primitives' },
                { id: 'buttons', label: 'Buttons' },
                { id: 'cards', label: 'Cards' },
                { id: 'badges', label: 'Badges & Avatars' },
              ]}
            />
          </div>

          {/* Buttons Showcase */}
          {(activeTab === 'all' || activeTab === 'buttons') && (
            <Card variant="elevated" padding="spacious">
              <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Zap size={18} color="#3B82F6" />
                Button Variants & Sizes
              </h3>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '1.5rem' }}>
                <Button variant="primary" size="md">Primary Gradient</Button>
                <Button variant="secondary" size="md">Secondary Border</Button>
                <Button variant="ghost" size="md">Ghost Surface</Button>
                <Button variant="success" size="md" leftIcon={<CheckCircle size={16} />}>Success State</Button>
                <Button variant="danger" size="md">Danger State</Button>
                <Button variant="primary" size="md" isLoading>Loading</Button>
                <Button variant="secondary" size="md" disabled>Disabled</Button>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Sizes:</span>
                <Button variant="primary" size="sm">Small (32px)</Button>
                <Button variant="primary" size="md">Medium (42px)</Button>
                <Button variant="primary" size="lg">Large (50px)</Button>
              </div>
            </Card>
          )}

          {/* Form & Input Showcase */}
          {activeTab === 'all' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
              <Card variant="default" padding="normal">
                <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Navigation size={18} color="#F59E0B" />
                  Input Fields & Controls
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <Input
                    label="Origin Landmark or Address"
                    placeholder="e.g. Bandra Kurla Complex, Mumbai"
                    leftIcon={<MapPin size={16} />}
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    helperText="Geocoding suggestions auto-fetch via Google Places API"
                  />

                  <Input
                    label="Mobile Number (DPDP Protected)"
                    isPhone
                    value={phoneVal}
                    onChange={(e) => setPhoneVal(e.target.value)}
                    helperText="Masked until meetup agreement is confirmed"
                  />

                  <Input
                    label="Validation Error State"
                    defaultValue="invalid_seat_capacity"
                    error="Capacity must be an integer between 1 and 6"
                  />
                </div>
              </Card>

              <Card variant="default" padding="normal">
                <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Compass size={18} color="#10B981" />
                  Mode Selector & Segmented Tabs
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                      ROLE SWITCHER
                    </label>
                    <Tabs
                      variant="segmented"
                      activeTab={segmentedTab}
                      onChange={setSegmentedTab}
                      tabs={[
                        { id: 'provider', label: 'Ride Provider', icon: <Car size={16} /> },
                        { id: 'seeker', label: 'Seat Seeker', icon: <Compass size={16} /> },
                      ]}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                      TEST TOAST SYSTEM (AUTO-DISMISS & PROGRESS)
                    </label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <Button variant="secondary" size="sm" onClick={() => handleTriggerToast('success')}>
                        Success Toast
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => handleTriggerToast('error')}>
                        Error Toast
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => handleTriggerToast('warning')}>
                        Warning Toast
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => handleTriggerToast('info')}>
                        Info Toast
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Cards & Avatars Showcase */}
          {(activeTab === 'all' || activeTab === 'cards' || activeTab === 'badges') && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              <Card variant="interactive" padding="normal">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <Badge variant="active" showDot pulse>In Transit</Badge>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-primary)' }}>₹450</span>
                </div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Mumbai ➔ Pune Express</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                  Honda City ZX • 3 seats remaining • AC, Fastag included
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Avatar name="Rahul Sharma" size="sm" isOnline withGradientBorder />
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600 }}>Rahul S.</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>⭐ 4.9 (48 trips)</div>
                    </div>
                  </div>
                  <Button variant="primary" size="sm" rightIcon={<ArrowRight size={14} />}>
                    View
                  </Button>
                </div>
              </Card>

              <Card variant="interactive" padding="normal">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <Badge variant="pending">Pending Provider</Badge>
                  <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-accent)' }}>₹850</span>
                </div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Bengaluru ➔ Mysuru</h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                  Hyundai Creta • Departure in 2 hours • Trunk storage available
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Avatar name="Priya Patel" size="sm" isOnline />
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 600 }}>Priya P.</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>⭐ 5.0 (12 trips)</div>
                    </div>
                  </div>
                  <Button variant="secondary" size="sm" rightIcon={<ArrowRight size={14} />}>
                    Manage
                  </Button>
                </div>
              </Card>

              <Card variant="default" padding="normal">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Shimmer Skeletons</h4>
                  <Badge variant="neutral">Loading State</Badge>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Skeleton variant="circular" width={44} height={44} />
                    <div style={{ flex: 1 }}>
                      <Skeleton variant="text" width="60%" />
                      <Skeleton variant="text" width="40%" />
                    </div>
                  </div>
                  <Skeleton variant="rectangular" width="100%" height={56} />
                  <Skeleton variant="text" width="80%" />
                </div>
              </Card>
            </div>
          )}

          {/* Empty State Showcase */}
          {activeTab === 'all' && (
            <Card variant="outlined" padding="normal">
              <EmptyState
                icon={<Car size={28} />}
                title="No Scheduled Trips Found"
                description="There are currently no matching carpool routes for this specific time window. Post a standing demand request and we will notify you immediately when a provider matches your journey."
                action={
                  <Button
                    variant="primary"
                    size="md"
                    leftIcon={<Navigation size={16} />}
                    onClick={() => handleTriggerToast('info')}
                  >
                    Post Travel Request
                  </Button>
                }
              />
            </Card>
          )}
        </section>
      </div>

      {/* Demo Interactive Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Phase 1 Verification & Overview"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setIsModalOpen(false);
                handleTriggerToast('success');
              }}
            >
              Acknowledge & Proceed
            </Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', lineHeight: 1.6 }}>
          <p style={{ color: 'var(--text-secondary)' }}>
            Phase 1 establishes the fundamental design tokens, custom components, typography scale,
            and responsive application shell.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
              gap: '12px',
              padding: '12px',
              background: 'rgba(15, 23, 42, 0.6)',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>FRAMEWORK</div>
              <div style={{ fontWeight: 700 }}>Next.js 14</div>
            </div>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>TYPOGRAPHY</div>
              <div style={{ fontWeight: 700 }}>Inter + Outfit</div>
            </div>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>STATE STORE</div>
              <div style={{ fontWeight: 700 }}>Zustand</div>
            </div>
            <div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>COMPLIANCE</div>
              <div style={{ fontWeight: 700, color: '#10B981' }}>DPDP Act 2023</div>
            </div>
          </div>

          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            All 11 primitive UI components (Button, Input, Card, Modal, Toast, Badge, Avatar,
            Skeleton, EmptyState, Tabs, Dropdown) and 4 layout components (RootLayout, AppShell,
            Header, Sidebar, BottomNav) are operational.
          </p>
        </div>
      </Modal>
    </AppShell>
  );
}
