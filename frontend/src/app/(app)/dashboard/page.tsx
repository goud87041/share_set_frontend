'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Car,
  Search,
  PlusCircle,
  CalendarCheck,
  ArrowRight,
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
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import styles from './dashboard.module.css';

interface TripItem {
  id: string;
  origin: string;
  destination: string;
  departureTime: string;
  status: 'in_progress' | 'meetup_agreed' | 'accepted' | 'pending';
  seats: number;
  price: number;
  partnerName: string;
  partnerRole: 'Driver' | 'Passenger';
}

interface ActivityItem {
  id: string;
  type: 'booking' | 'payment' | 'rating' | 'system';
  title: string;
  description: string;
  time: string;
  icon: React.ReactNode;
  iconBg: string;
}

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user);

  // Time-based greeting
  const [greeting, setGreeting] = useState('Welcome back');
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  // Dynamic or simulated active trips
  const [activeTrips] = useState<TripItem[]>([
    {
      id: 'bk_101',
      origin: 'Koramangala, Bengaluru',
      destination: 'Whitefield Tech Park',
      departureTime: 'Today at 5:30 PM',
      status: 'in_progress',
      seats: 2,
      price: 240,
      partnerName: 'Vikram Mehta',
      partnerRole: 'Driver',
    },
    {
      id: 'bk_102',
      origin: 'Powai, Mumbai',
      destination: 'Pune Shivaji Nagar',
      departureTime: 'Tomorrow at 7:00 AM',
      status: 'meetup_agreed',
      seats: 1,
      price: 450,
      partnerName: 'Neha Sharma',
      partnerRole: 'Passenger',
    },
  ]);

  // Recent activity items
  const [recentActivities] = useState<ActivityItem[]>([
    {
      id: 'act_1',
      type: 'payment',
      title: 'UPI Escrow Locked',
      description: '₹240 held securely for trip to Whitefield Tech Park.',
      time: '12 mins ago',
      icon: <Sparkles size={16} color="#3B82F6" />,
      iconBg: 'rgba(59, 130, 246, 0.15)',
    },
    {
      id: 'act_2',
      type: 'booking',
      title: 'Booking Accepted',
      description: 'Vikram accepted your ride request. Meetup point shared.',
      time: '45 mins ago',
      icon: <CalendarCheck size={16} color="#10B981" />,
      iconBg: 'rgba(16, 185, 129, 0.15)',
    },
    {
      id: 'act_3',
      type: 'rating',
      title: 'New 5-Star Review Received',
      description: '"Smooth commute, very polite and on-time!" — Rahul K.',
      time: 'Yesterday',
      icon: <Star size={16} color="#F59E0B" />,
      iconBg: 'rgba(245, 158, 11, 0.15)',
    },
    {
      id: 'act_4',
      type: 'system',
      title: 'DPDP Privacy Verified',
      description: 'Your contact info is encrypted and released only upon meetup agreement.',
      time: '2 days ago',
      icon: <ShieldCheck size={16} color="#8B5CF6" />,
      iconBg: 'rgba(139, 92, 246, 0.15)',
    },
  ]);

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
            Manage your rides, track active journeys with live GPS, and manage your vehicle spaces all in one place.
          </p>
        </div>

        <div className={styles.headerActions}>
          <Link href="/offers/new">
            <Button variant="primary" size="md" leftIcon={<Car size={16} />}>
              Publish Trip
            </Button>
          </Link>
          <Link href="/search">
            <Button variant="secondary" size="md" leftIcon={<Search size={16} />}>
              Search
            </Button>
          </Link>
        </div>
      </motion.section>

      {/* ─── 2. Stats Bar ─── */}
      <motion.section
        className={styles.statsGrid}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div className={styles.statCard}>
          <div className={styles.statIconWrapper} style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#3B82F6' }}>
            <Car size={24} />
          </div>
          <div className={styles.statDetails}>
            <span className={styles.statLabel}>Rides Offered</span>
            <span className={styles.statValue}>18</span>
            <span className={styles.statSubtext}>+3 this month</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIconWrapper} style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10B981' }}>
            <Users size={24} />
          </div>
          <div className={styles.statDetails}>
            <span className={styles.statLabel}>Rides Taken</span>
            <span className={styles.statValue}>32</span>
            <span className={styles.statSubtext}>Saved ~₹4,800</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIconWrapper} style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' }}>
            <Star size={24} />
          </div>
          <div className={styles.statDetails}>
            <span className={styles.statLabel}>Average Rating</span>
            <span className={styles.statValue}>
              {user?.rating_avg ? Number(user.rating_avg).toFixed(1) : '4.9'}
              <Star size={16} fill="#F59E0B" color="#F59E0B" style={{ marginLeft: 2 }} />
            </span>
            <span className={styles.statSubtext} style={{ color: '#F59E0B' }}>
              {user?.rating_count || 24} reviews
            </span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIconWrapper} style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#8B5CF6' }}>
            <Leaf size={24} />
          </div>
          <div className={styles.statDetails}>
            <span className={styles.statLabel}>CO₂ Emissions Saved</span>
            <span className={styles.statValue}>142 kg</span>
            <span className={styles.statSubtext}>Eco Champion</span>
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

          {activeTrips.length === 0 ? (
            <div className={styles.emptyCard}>
              <div className={styles.emptyIcon}>
                <Car size={24} />
              </div>
              <p>No active trips right now</p>
              <Link href="/search">
                <Button size="sm" variant="secondary">
                  Search Rides
                </Button>
              </Link>
            </div>
          ) : (
            activeTrips.map((trip) => (
              <div key={trip.id} className={styles.tripCard}>
                <div className={styles.tripTop}>
                  <div className={styles.tripRoute}>
                    <span>{trip.origin.split(',')[0]}</span>
                    <ArrowRight size={16} className={styles.routeArrow} />
                    <span>{trip.destination.split(',')[0]}</span>
                  </div>
                  <Badge
                    variant={
                      trip.status === 'in_progress'
                        ? 'live'
                        : trip.status === 'meetup_agreed'
                        ? 'success'
                        : 'info'
                    }
                    pulse={trip.status === 'in_progress'}
                  >
                    {trip.status === 'in_progress'
                      ? 'Live on Road'
                      : trip.status === 'meetup_agreed'
                      ? 'Meetup Ready'
                      : 'Confirmed'}
                  </Badge>
                </div>

                <div className={styles.tripMeta}>
                  <div className={styles.metaItem}>
                    <Clock size={14} color="#60A5FA" />
                    <span>{trip.departureTime}</span>
                  </div>
                  <div className={styles.metaItem}>
                    <Users size={14} color="#10B981" />
                    <span>
                      {trip.partnerRole}: {trip.partnerName}
                    </span>
                  </div>
                  <div className={styles.metaItem}>
                    <span style={{ color: '#F8FAFC', fontWeight: 600 }}>₹{trip.price}</span>
                    <span>({trip.seats} {trip.seats > 1 ? 'seats' : 'seat'})</span>
                  </div>
                </div>

                <div className={styles.tripActions}>
                  <Link href={`/bookings/${trip.id}`} style={{ textDecoration: 'none' }}>
                    <Button variant="primary" size="sm">
                      {trip.status === 'in_progress' ? 'Track Live Map' : 'View Trip Details'}
                    </Button>
                  </Link>
                  <Link href={`/bookings/${trip.id}`} style={{ textDecoration: 'none' }}>
                    <Button variant="ghost" size="sm">
                      Open Chat
                    </Button>
                  </Link>
                </div>
              </div>
            ))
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
            {recentActivities.map((act) => (
              <div key={act.id} className={styles.activityItem}>
                <div className={styles.activityIcon} style={{ background: act.iconBg }}>
                  {act.icon}
                </div>
                <div className={styles.activityBody}>
                  <h4 className={styles.activityTitle}>{act.title}</h4>
                  <p className={styles.activityDescription}>{act.description}</p>
                  <span className={styles.activityTime}>{act.time}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
