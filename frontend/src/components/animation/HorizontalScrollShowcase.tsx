'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  PackageCheck,
  Zap,
  ShieldCheck,
  CreditCard,
  ArrowRight,
  Sparkles,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import styles from './HorizontalScrollShowcase.module.css';

interface FeatureCard {
  id: string;
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  tag: string;
  metric: string;
}

const FEATURE_CARDS: FeatureCard[] = [
  {
    id: 'space-share',
    number: '01',
    icon: <PackageCheck size={28} />,
    title: 'Space & Luggage Pooling',
    description:
      'Turn empty car trunks, backseats, or cargo room into recurring revenue. Verified travelers carry packages along their existing commute routes.',
    tag: 'Up to 70% Cheaper',
    metric: '₹8,500 Avg. Monthly Saver',
  },
  {
    id: 'smart-match',
    number: '02',
    icon: <Zap size={28} />,
    title: 'Instant GPS Matchmaking',
    description:
      'Proprietary corridor matching calculates optimal pickup waypoints with zero route detour. Get paired with riders and space seekers in seconds.',
    tag: 'Sub-3s Response',
    metric: '99.4% Route Alignment',
  },
  {
    id: 'trust-matrix',
    number: '03',
    icon: <ShieldCheck size={28} />,
    title: 'Aadhaar & DPDP Security',
    description:
      'Bank-grade verification with DigiLocker Aadhaar, encrypted KYC, and in-ride emergency SOS. Complete compliance with DPDP India 2023 regulations.',
    tag: '100% Verified Users',
    metric: '4.92 / 5 Trust Index',
  },
  {
    id: 'escrow-pay',
    number: '04',
    icon: <CreditCard size={28} />,
    title: 'Instant UPI Escrow Flow',
    description:
      'Zero-wait payment settlement. Rider funds are held in automated escrow and released directly to provider UPI accounts upon OTP trip validation.',
    tag: 'Zero Commission Fees',
    metric: 'T+0 Direct Settlement',
  },
  {
    id: 'smart-pricing',
    number: '05',
    icon: <TrendingUp size={28} />,
    title: 'Dynamic Transparent Pricing',
    description:
      'Fair, predictable cost-sharing algorithms based on fuel economy, distance, and weight tiers. Never face surge inflation or hidden ride surcharges.',
    tag: 'Algorithmic Fairness',
    metric: '₹2.4 / km Baseline',
  },
];

export const HorizontalScrollShowcase: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Transform vertical scroll progress into horizontal translateX
  // Moves from 0% to -65% across the scroll range
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-60%']);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['10%', '100%']);

  return (
    <div ref={targetRef} className={styles.sectionWrapper}>
      <div className={styles.stickyContainer}>
        {/* Section Header */}
        <div className={styles.headerContainer}>
          <div>
            <div className={styles.badge}>
              <Sparkles size={14} />
              The Set Share Ecosystem
            </div>
            <h2 className={styles.title}>
              Engineered for Frictionless Travel & Space
            </h2>
            <p className={styles.subtitle}>
              Scroll through our five-pillar architecture delivering seamless peer-to-peer mobility, package logistics, and trusted payments.
            </p>
          </div>

          <div className={styles.controls}>
            <div className={styles.scrollIndicator}>
              <span>Scroll Horizontal</span>
              <div className={styles.progressBarTrack}>
                <motion.div
                  className={styles.progressBarFill}
                  style={{ width: progressWidth }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Moving Track */}
        <div className={styles.trackWrapper}>
          <motion.div
            className={styles.track}
            style={{ x }}
            drag="x"
            dragConstraints={{ left: -1000, right: 0 }}
          >
            {FEATURE_CARDS.map((card) => (
              <div key={card.id} className={styles.card}>
                <div>
                  <span className={styles.cardNumber}>{card.number}</span>
                  <div className={styles.cardIconBox}>{card.icon}</div>
                  <h3 className={styles.cardHeading}>{card.title}</h3>
                  <p className={styles.cardDescription}>{card.description}</p>
                </div>

                <div className={styles.cardFooter}>
                  <span className={styles.cardTag}>{card.tag}</span>
                  <div className={styles.cardAction}>
                    <span>{card.metric}</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
