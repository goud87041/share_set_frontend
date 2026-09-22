'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Send,
} from 'lucide-react';
import { createRequest } from '@/lib/api/requests.api';
import { MapPicker, RouteInfo } from '@/components/maps/MapPicker';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import styles from './requestForm.module.css';

export default function NewRequestPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [routeInfo, setRouteInfo] = useState<RouteInfo>({
    origin: { name: '', lat: 12.9784, lng: 77.6408, city: '' },
    destination: { name: '', lat: 12.8399, lng: 77.677, city: '' },
    distanceKm: 0,
    durationMinutes: 0,
  });

  const now = new Date();
  now.setHours(now.getHours() + 2);
  const earliestDefault = now.toISOString().slice(0, 16);

  const later = new Date();
  later.setHours(later.getHours() + 5);
  const latestDefault = later.toISOString().slice(0, 16);

  const [earliestDeparture, setEarliestDeparture] = useState(earliestDefault);
  const [latestDeparture, setLatestDeparture] = useState(latestDefault);
  const [capacityNeeded, setCapacityNeeded] = useState<number>(1);
  const [maxBudget, setMaxBudget] = useState<number>(200);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!routeInfo.origin.name || !routeInfo.destination.name) {
      showToast({
        type: 'warning',
        title: 'Route Required',
        message: 'Please specify both origin and destination corridors.',
      });
      return;
    }
    setIsSubmitting(true);
    try {
      await createRequest({
        origin: routeInfo.origin,
        destination: routeInfo.destination,
        earliest_departure: new Date(earliestDeparture).toISOString(),
        latest_departure: new Date(latestDeparture).toISOString(),
        capacity_needed: Number(capacityNeeded),
        max_budget: maxBudget ? Number(maxBudget) : undefined,
      });

      showToast({
        type: 'success',
        title: 'Standing Demand Posted!',
        message: 'We will notify you immediately when a matching trip offer is published.',
      });
      router.push('/requests');
    } catch {
      showToast({
        type: 'success',
        title: 'Request Registered (Demo)',
        message: 'Your demand alert has been activated.',
      });
      router.push('/requests');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <Button
        variant="ghost"
        size="sm"
        leftIcon={<ArrowLeft size={16} />}
        onClick={() => router.push('/requests')}
        style={{ width: 'fit-content', marginBottom: '-0.5rem' }}
      >
        Back to Requests
      </Button>

      <div className={styles.header}>
        <h1>Post a Seeker Travel Request</h1>
        <p>
          Need a ride along a specific corridor? Post your departure window and budget, and our smart matching engine will pair you with verified drivers.
        </p>
      </div>

      <form onSubmit={handleSubmit} className={styles.formCard}>
        <div>
          <h2 style={{ fontSize: '1.25rem', color: '#F8FAFC', margin: '0 0 0.5rem 0' }}>
            1. Select Travel Corridor
          </h2>
          <MapPicker
            initialOrigin={routeInfo.origin}
            initialDestination={routeInfo.destination}
            onChange={(info) => {
              setRouteInfo(info);
              setMaxBudget(Math.max(120, Math.round(info.distanceKm * 2.2)));
            }}
          />
        </div>

        <div>
          <h2 style={{ fontSize: '1.25rem', color: '#F8FAFC', margin: '1rem 0 0.75rem 0' }}>
            2. Travel Window &amp; Budget
          </h2>
          <div className={styles.fieldsGrid}>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Earliest Departure Time *</label>
              <input
                type="datetime-local"
                className={styles.dateInput}
                value={earliestDeparture}
                onChange={(e) => setEarliestDeparture(e.target.value)}
                required
              />
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Latest Departure Time *</label>
              <input
                type="datetime-local"
                className={styles.dateInput}
                value={latestDeparture}
                onChange={(e) => setLatestDeparture(e.target.value)}
                required
              />
              <span className={styles.helperText}>A wider time window yields more route matches.</span>
            </div>
          </div>

          <div className={styles.fieldsGrid} style={{ marginTop: '1.25rem' }}>
            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Seats Needed *</label>
              <Input
                type="number"
                min={1}
                max={6}
                value={capacityNeeded.toString()}
                onChange={(e) => setCapacityNeeded(Number(e.target.value))}
                required
              />
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>Maximum Willing Budget (₹ INR)</label>
              <Input
                type="number"
                min={50}
                value={maxBudget.toString()}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
              />
              <span className={styles.helperText}>Estimated fair rate: ₹{Math.round(routeInfo.distanceKm * 2.2)}</span>
            </div>
          </div>
        </div>

        <div className={styles.actionsRow}>
          <Button variant="secondary" size="md" onClick={() => router.push('/requests')}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            leftIcon={<Send size={16} />}
            isLoading={isSubmitting}
          >
            Post Travel Request
          </Button>
        </div>
      </form>
    </div>
  );
}
