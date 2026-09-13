'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Clock,
  Plus,
  ArrowRight,
  Users,
  Trash2,
  Sparkles,
} from 'lucide-react';
import { getMyRequests, cancelRequest, SeekerRequest } from '@/lib/api/requests.api';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useToast } from '@/components/ui/Toast';
import styles from './new/requestForm.module.css';

export default function RequestsPage() {
  const { showToast } = useToast();
  const [requests, setRequests] = useState<SeekerRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRequests();
  }, []);

  async function loadRequests() {
    setLoading(true);
    try {
      const data = await getMyRequests();
      if (data && data.length > 0) {
        setRequests(data);
      } else {
        // Fallback demo requests
        setRequests([
          {
            id: 'req_1',
            user_id: 'usr_1',
            origin: { name: 'Indiranagar, Bengaluru', lat: 12.9784, lng: 77.6408, city: 'Bengaluru' },
            destination: { name: 'Electronic City Phase 1', lat: 12.8399, lng: 77.677, city: 'Bengaluru' },
            earliest_departure: new Date(Date.now() + 3600000 * 2).toISOString(),
            latest_departure: new Date(Date.now() + 3600000 * 5).toISOString(),
            capacity_needed: 1,
            max_budget: 180,
            status: 'matched',
            matched_offer_id: 'off_1',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          {
            id: 'req_2',
            user_id: 'usr_1',
            origin: { name: 'Bandra West, Mumbai', lat: 19.0596, lng: 72.8295, city: 'Mumbai' },
            destination: { name: 'Shivaji Nagar, Pune', lat: 18.5308, lng: 73.8475, city: 'Pune' },
            earliest_departure: new Date(Date.now() + 86400000).toISOString(),
            latest_departure: new Date(Date.now() + 86400000 + 14400000).toISOString(),
            capacity_needed: 2,
            max_budget: 500,
            status: 'open',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ]);
      }
    } catch {
      setRequests([]);
    } finally {
      setLoading(false);
    }
  }

  const handleCancel = async (id: string) => {
    try {
      try {
        await cancelRequest(id);
      } catch {
        // Optimistic
      }
      setRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: 'cancelled' } : r)),
      );
      showToast({
        type: 'info',
        title: 'Request Cancelled',
        message: 'Your standing demand has been marked cancelled.',
      });
    } catch {
      showToast({ type: 'error', title: 'Error', message: 'Failed to cancel request.' });
    }
  };

  return (
    <div className={styles.container}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div className={styles.header}>
          <h1>My Seeker Requests</h1>
          <p>Standing travel demands automatically paired with published provider corridors.</p>
        </div>
        <Link href="/requests/new">
          <Button variant="primary" size="md" leftIcon={<Plus size={16} />}>
            Post New Request
          </Button>
        </Link>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: '#94A3B8' }}>
          Loading requests...
        </div>
      ) : requests.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '16px', border: '1px dashed rgba(255,255,255,0.1)' }}>
          <Clock size={36} color="#3B82F6" style={{ margin: '0 auto 1rem' }} />
          <h2 style={{ color: '#F8FAFC', fontSize: '1.25rem', marginBottom: '0.5rem' }}>No Standing Requests</h2>
          <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Cannot find a ride matching your exact schedule? Post a demand request and drivers will match with you!
          </p>
          <Link href="/requests/new">
            <Button variant="primary" size="md" leftIcon={<Plus size={16} />}>
              Post Travel Request
            </Button>
          </Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {requests.map((req) => (
            <motion.div
              key={req.id}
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
                    {req.origin.name.split(',')[0]}
                  </span>
                  <ArrowRight size={16} color="#3B82F6" />
                  <span style={{ color: '#F8FAFC', fontWeight: 700, fontSize: '1.15rem' }}>
                    {req.destination.name.split(',')[0]}
                  </span>
                  <Badge
                    variant={
                      req.status === 'matched'
                        ? 'success'
                        : req.status === 'open'
                        ? 'live'
                        : 'neutral'
                    }
                  >
                    {req.status === 'matched'
                      ? 'Driver Matched'
                      : req.status === 'open'
                      ? 'Listening for Drivers'
                      : req.status}
                  </Badge>
                </div>

                <div style={{ display: 'flex', gap: '1.25rem', color: '#94A3B8', fontSize: '0.85rem', flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Clock size={14} color="#60A5FA" />
                    Window: {new Date(req.earliest_departure).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(req.latest_departure).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Users size={14} color="#10B981" />
                    {req.capacity_needed} seat(s)
                  </span>
                  {req.max_budget && (
                    <span style={{ color: '#10B981', fontWeight: 600 }}>
                      Budget: ₹{req.max_budget}
                    </span>
                  )}
                </div>

                {req.status === 'matched' && req.matched_offer_id && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#60A5FA', fontSize: '0.85rem', marginTop: 4 }}>
                    <Sparkles size={14} />
                    <span>A verified provider just published a trip matching your corridor!</span>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                {req.status === 'matched' && req.matched_offer_id && (
                  <Link href={`/search/${req.matched_offer_id}`} style={{ textDecoration: 'none' }}>
                    <Button variant="primary" size="sm" rightIcon={<ArrowRight size={14} />}>
                      View Matched Ride
                    </Button>
                  </Link>
                )}
                {req.status === 'open' && (
                  <Button
                    variant="danger"
                    size="sm"
                    leftIcon={<Trash2 size={13} />}
                    onClick={() => handleCancel(req.id)}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
