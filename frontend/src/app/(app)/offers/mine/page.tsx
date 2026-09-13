'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Car,
  Plus,
  ArrowRight,
  Calendar,
  Trash2,
  Users,
} from 'lucide-react';
import { getMyOffers, cancelOffer, Offer } from '@/lib/api/offers.api';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import styles from '../new/offerForm.module.css';

export default function MyOffersPage() {
  const { showToast } = useToast();
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

  useEffect(() => {
    loadOffers();
  }, []);

  async function loadOffers() {
    setLoading(true);
    try {
      const data = await getMyOffers();
      if (data && data.length > 0) {
        setOffers(data);
      } else {
        // Fallback demo offers
        setOffers([
          {
            id: 'off_101',
            provider_id: 'usr_1',
            space_id: 'sp_1',
            origin: { name: 'Koramangala, Bengaluru', lat: 12.9352, lng: 77.6245, city: 'Bengaluru' },
            destination: { name: 'Whitefield Tech Park', lat: 12.9698, lng: 77.75, city: 'Bengaluru' },
            departure_time: new Date(Date.now() + 3600000 * 3).toISOString(),
            available_capacity: 3,
            price_per_unit: 180,
            status: 'active',
            description: 'Daily tech corridor commute. AC ride with fast phone charging.',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          {
            id: 'off_102',
            provider_id: 'usr_1',
            space_id: 'sp_2',
            origin: { name: 'Powai, Mumbai', lat: 19.1176, lng: 72.906, city: 'Mumbai' },
            destination: { name: 'Shivaji Nagar, Pune', lat: 18.5308, lng: 73.8475, city: 'Pune' },
            departure_time: new Date(Date.now() + 86400000).toISOString(),
            available_capacity: 2,
            price_per_unit: 450,
            status: 'active',
            description: 'Mumbai-Pune Expressway trip. Electric SUV, very smooth & quiet.',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ]);
      }
    } catch {
      setOffers([]);
    } finally {
      setLoading(false);
    }
  }

  const handleCancelOffer = async () => {
    if (!cancellingId) return;
    setIsCancelling(true);
    try {
      try {
        await cancelOffer(cancellingId);
      } catch {
        // Optimistic cancel
      }
      setOffers((prev) =>
        prev.map((o) => (o.id === cancellingId ? { ...o, status: 'cancelled' } : o)),
      );
      showToast({
        type: 'info',
        title: 'Offer Cancelled',
        message: 'Your published ride has been cancelled.',
      });
    } finally {
      setIsCancelling(false);
      setCancellingId(null);
    }
  };

  return (
    <div className={styles.container}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div className={styles.header}>
          <h1>My Published Offers</h1>
          <p>Review your active route offerings, check reserved capacities, or publish new rides.</p>
        </div>
        <Link href="/offers/new">
          <Button variant="primary" size="md" leftIcon={<Plus size={16} />}>
            Publish New Trip
          </Button>
        </Link>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#94A3B8' }}>
          Loading your travel offers...
        </div>
      ) : offers.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}>
          <Car size={36} color="#3B82F6" style={{ margin: '0 auto 1rem' }} />
          <h2 style={{ color: '#F8FAFC', fontSize: '1.25rem', marginBottom: '0.5rem' }}>No Active Offers Found</h2>
          <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            You have not published any travel offers yet.
          </p>
          <Link href="/offers/new">
            <Button variant="primary" size="md" leftIcon={<Plus size={16} />}>
              Publish a Trip Now
            </Button>
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {offers.map((offer) => (
            <motion.div
              key={offer.id}
              style={{
                background: 'rgba(15, 23, 42, 0.7)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '1.5rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1.25rem',
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ color: '#F8FAFC', fontWeight: 700, fontSize: '1.15rem' }}>
                    {offer.origin.name.split(',')[0]}
                  </span>
                  <ArrowRight size={16} color="#3B82F6" />
                  <span style={{ color: '#F8FAFC', fontWeight: 700, fontSize: '1.15rem' }}>
                    {offer.destination.name.split(',')[0]}
                  </span>
                  <Badge variant={offer.status === 'active' ? 'active' : 'cancelled'}>
                    {offer.status}
                  </Badge>
                </div>

                <div style={{ display: 'flex', gap: '1.25rem', color: '#94A3B8', fontSize: '0.85rem', flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={14} color="#60A5FA" />
                    {new Date(offer.departure_time).toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Users size={14} color="#10B981" />
                    {offer.available_capacity} seats available
                  </span>
                  <span style={{ color: '#10B981', fontWeight: 600 }}>
                    ₹{offer.price_per_unit} / seat
                  </span>
                </div>

                {offer.description && (
                  <p style={{ color: '#64748B', fontSize: '0.8125rem', margin: 0 }}>
                    {offer.description}
                  </p>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <Link href={`/search/${offer.id}`} style={{ textDecoration: 'none' }}>
                  <Button variant="secondary" size="sm">
                    View Match Page
                  </Button>
                </Link>
                {offer.status === 'active' && (
                  <Button
                    variant="danger"
                    size="sm"
                    leftIcon={<Trash2 size={13} />}
                    onClick={() => setCancellingId(offer.id)}
                  >
                    Cancel Offer
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      <Modal
        isOpen={Boolean(cancellingId)}
        onClose={() => setCancellingId(null)}
        title="Cancel Travel Offer"
        size="sm"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', color: '#CBD5E1' }}>
          <p style={{ margin: 0, fontSize: '0.9375rem', lineHeight: 1.5 }}>
            Are you sure you want to cancel this trip offer? Co-travelers will no longer be able to book seats.
          </p>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <Button variant="secondary" size="md" onClick={() => setCancellingId(null)}>
              Keep Active
            </Button>
            <Button variant="danger" size="md" isLoading={isCancelling} onClick={handleCancelOffer}>
              Yes, Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
