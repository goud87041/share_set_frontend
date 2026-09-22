'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Car,
  Search,
  PlusCircle,
  CalendarCheck,
  TrendingUp,
  Clock,
  ShieldCheck,
  Leaf,
  Star,
  Users,
  Bell,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { getMyBookings, Booking } from '@/lib/api/bookings.api';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import styles from './dashboard.module.css';

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);
  const notifications = useNotificationStore((s) => s.notifications);

  // Time-based greeting
  const [greeting, setGreeting] = useState('Welcome back');
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  // Real user bookings
  const [activeTrips, setActiveTrips] = useState<Booking[]>([]);
  const [loadingTrips, setLoadingTrips] = useState(true);

  useEffect(() => {
    async function loadTrips() {
      try {
        const bookings = await getMyBookings();
        const active = (bookings || []).filter(
          (b) =>
            b.status === 'in_progress' ||
            b.status === 'meetup_agreed' ||
            b.status === 'accepted' ||
            b.status === 'pending'
        );
        setActiveTrips(active);
      } catch {
        setActiveTrips([]);
      } finally {
        setLoadingTrips(false);
      }
    }
    loadTrips();
  }, []);

  // Quick Action Buttons
  const quickActions = [
    {
      title: 'Offer a Ride',
      description: 'Share your empty seats & offset travel costs',
      href: '/offers/new',
      icon: <Car size={24} />,
      gradient: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
    },
    {
      title: 'Find a Ride',
      description: 'Search matching routes with AI-scored rankings',
      href: '/search',
      icon: <Search size={24} />,
      gradient: 'linear-gradient(135deg, #10B981 0%, #047857 100%)',
    },
    {
      title: 'Post a Request',
      description: 'Set your route and let verified providers find you',
      href: '/requests/new',
      icon: <PlusCircle size={24} />,
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    },
    {
      title: 'My Bookings',
      description: 'View active trips, chat & track live coordinates',
      href: '/bookings',
      icon: <CalendarCheck size={24} />,
      gradient: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
    },
  ];

  return (
    <div className={styles.dashboard}>
      {/* ─── 1. Welcome / Hero Section ─── */}
      <motion.section
        className={styles.welcomeHeader}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className={styles.greetingArea}>
          <div className={styles.greetingSub}>
            <Sparkles size={14} color="#60A5FA" />
            <span>Set Share Dashboard</span>
          </div>
          <h1 className={styles.greetingTitle}>
            {greeting},{' '}
            <span className={styles.greetingName}>
              {user?.name ? user.name.split(' ')[0] : 'Traveler'}
            </span>
          </h1>
          <p className={styles.greetingDesc}>
            Manage your rides, track active journeys with live GPS, and coordinate meetups all in one place.
          </p>
        </div>

        <div className={styles.userStatusBadge}>
          <div className={styles.statusDot} />
          <span>COMMUNITY TRAVELER</span>
          <span className={styles.verificationPill}>
            <ShieldCheck size={12} /> DPDP Verified
          </span>
        </div>
      </motion.section>

      {/* ─── 2. Key Metrics Row ─── */}
      <motion.section
        className={styles.statsGrid}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div className={styles.statCard}>
          <div className={styles.statIconWrapper} style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6' }}>
            <Car size={24} />
          </div>
          <div className={styles.statDetails}>
            <span className={styles.statLabel}>Active Trips</span>
            <span className={styles.statValue}>{activeTrips.length}</span>
            <span className={styles.statSubtext}>Currently scheduled</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIconWrapper} style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' }}>
            <Star size={24} />
          </div>
          <div className={styles.statDetails}>
            <span className={styles.statLabel}>Community Rating</span>
            <span className={styles.statValue}>
              {user?.rating_avg ? Number(user.rating_avg).toFixed(1) : '5.0'}
              <Star size={16} fill="#F59E0B" color="#F59E0B" style={{ marginLeft: 2 }} />
            </span>
            <span className={styles.statSubtext} style={{ color: '#F59E0B' }}>
              {user?.rating_count || 0} reviews
            </span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIconWrapper} style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10B981' }}>
            <Leaf size={24} />
          </div>
          <div className={styles.statDetails}>
            <span className={styles.statLabel}>Trip Status</span>
            <span className={styles.statValue}>
              {activeTrips.length > 0 ? 'On Track' : 'Ready'}
            </span>
            <span className={styles.statSubtext}>Verified Community</span>
          </div>
        </div>
      </motion.section>

      {/* ─── 3. Quick Actions Grid ─── */}
      <section>
        <div className={styles.sectionTitle}>
          <span>Quick Actions</span>
        </div>
        <div className={styles.actionsGrid}>
          {quickActions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 + index * 0.05 }}
            >
              <Link href={action.href} className={styles.actionCard}>
                <div className={styles.actionIcon} style={{ background: action.gradient }}>
                  {action.icon}
                </div>
                <div className={styles.actionContent}>
                  <h4 className={styles.actionTitle}>
                    {action.title}
                    <ChevronRight size={16} style={{ opacity: 0.6 }} />
                  </h4>
                  <p className={styles.actionDesc}>{action.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── 4. Active Trips & Activity Feed ─── */}
      <div className={styles.dashboardGrid}>
        {/* Active Trips Panel */}
        <motion.div
          className={styles.panelCard}
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
        >
          <div className={styles.panelHeader}>
            <h3 className={styles.panelTitle}>
              <TrendingUp size={18} color="#3B82F6" />
              Active &amp; Upcoming Trips
            </h3>
            <Link href="/bookings" className={styles.viewAllLink}>
              View all <ChevronRight size={14} />
            </Link>
          </div>

          {loadingTrips ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8', fontSize: '0.9rem' }}>
              Loading your scheduled trips...
            </div>
          ) : activeTrips.length === 0 ? (
            <div className={styles.emptyCard}>
              <div className={styles.emptyIcon}>
                <Car size={24} />
              </div>
              <p>No active trips right now</p>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <Link href="/search">
                  <Button size="sm" variant="primary">
                    Search Rides
                  </Button>
                </Link>
                <Link href="/offers/new">
                  <Button size="sm" variant="secondary">
                    Offer a Ride
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            activeTrips.map((trip) => {
              const originName = trip.offer?.origin.name || 'Origin';
              const destName = trip.offer?.destination.name || 'Destination';
              const partner = trip.provider?.name || trip.seeker?.name || 'Verified Member';
              const statusVariant =
                trip.status === 'in_progress'
                  ? 'success'
                  : trip.status === 'meetup_agreed'
                    ? 'info'
                    : 'warning';

              return (
                <div key={trip.id} className={styles.tripCard}>
                  <div className={styles.tripTop}>
                    <div className={styles.tripRoute}>
                      <span className={styles.tripOrigin}>{originName.split(',')[0]}</span>
                      <span className={styles.tripArrow}>➔</span>
                      <span className={styles.tripDest}>{destName.split(',')[0]}</span>
                    </div>
                    <Badge variant={statusVariant}>
                      {trip.status.replace('_', ' ').toUpperCase()}
                    </Badge>
                  </div>

                  <div className={styles.tripMeta}>
                    <div className={styles.metaItem}>
                      <Clock size={14} />
                      <span>
                        {trip.offer?.departure_time
                          ? new Date(trip.offer.departure_time).toLocaleDateString([], {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                          : 'Scheduled'}
                      </span>
                    </div>
                    <div className={styles.metaItem}>
                      <Users size={14} />
                      <span>{trip.capacity_reserved} seat(s)</span>
                    </div>
                    <div className={styles.metaItem}>
                      <span style={{ color: '#10B981', fontWeight: 600 }}>₹{trip.total_price}</span>
                    </div>
                  </div>

                  <div className={styles.tripPartner}>
                    <span>Traveler: <strong>{partner}</strong></span>
                  </div>

                  <div className={styles.tripActions}>
                    <Link href={`/bookings/${trip.id}`} style={{ textDecoration: 'none' }}>
                      <Button variant="primary" size="sm">
                        {trip.status === 'in_progress' ? 'Track Live Map' : 'View Trip Details'}
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </motion.div>

        {/* Recent Activity Feed */}
        <motion.div
          className={styles.panelCard}
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <div className={styles.panelHeader}>
            <h3 className={styles.panelTitle}>
              <Bell size={18} color="#F59E0B" />
              Recent Activity
            </h3>
            <Link href="/notifications" className={styles.viewAllLink}>
              Inbox <ChevronRight size={14} />
            </Link>
          </div>

          <div className={styles.activityList}>
            {notifications.length === 0 ? (
              <div className={styles.emptyCard}>
                <p>No recent activity</p>
                <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                  Notifications and trip updates will appear here.
                </span>
              </div>
            ) : (
              notifications.slice(0, 5).map((act) => (
                <div key={act.id} className={styles.activityItem}>
                  <div
                    className={styles.activityIcon}
                    style={{ background: 'rgba(59, 130, 246, 0.15)' }}
                  >
                    <Sparkles size={16} color="#3B82F6" />
                  </div>
                  <div className={styles.activityBody}>
                    <h4 className={styles.activityTitle}>{act.title}</h4>
                    <p className={styles.activityDescription}>{act.body}</p>
                    <span className={styles.activityTime}>
                      {new Date(act.created_at).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
