'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { LocationAutocomplete } from '../ui/LocationAutocomplete';
import { PlaceSuggestion } from '@/lib/api/places.api';
import styles from './StickySearchDock.module.css';

export const StickySearchDock: React.FC = () => {
  const router = useRouter();
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [fromPoint, setFromPoint] = useState<{ lat?: number; lng?: number }>({});
  const [toPoint, setToPoint] = useState<{ lat?: number; lng?: number }>({});

  const todayStr = new Date().toISOString().slice(0, 10);
  const [dateVal, setDateVal] = useState(todayStr);
  const [shareType] = useState<'rides' | 'space'>('rides');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (fromCity) params.set('from', fromCity);
    if (toCity) params.set('to', toCity);
    if (fromPoint.lat) params.set('fromLat', fromPoint.lat.toString());
    if (fromPoint.lng) params.set('fromLng', fromPoint.lng.toString());
    if (toPoint.lat) params.set('toLat', toPoint.lat.toString());
    if (toPoint.lng) params.set('toLng', toPoint.lng.toString());
    if (shareType) params.set('type', shareType);

    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className={styles.stickyWrapper}>
      <form onSubmit={handleSearch} className={styles.dockCard}>
        <div className={styles.inputGroup}>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>Origin</label>
            <LocationAutocomplete
              value={fromCity}
              onChange={(val) => {
                setFromCity(val);
                setFromPoint({});
              }}
              onSelect={(place: PlaceSuggestion) => {
                setFromCity(place.name);
                setFromPoint({ lat: place.lat, lng: place.lng });
              }}
              placeholder="Leaving from..."
              icon="pin"
            />
          </div>

          <div className={styles.divider} />

          <div className={styles.field}>
            <label className={styles.fieldLabel}>Destination</label>
            <LocationAutocomplete
              value={toCity}
              onChange={(val) => {
                setToCity(val);
                setToPoint({});
              }}
              onSelect={(place: PlaceSuggestion) => {
                setToCity(place.name);
                setToPoint({ lat: place.lat, lng: place.lng });
              }}
              placeholder="Going to..."
              icon="navigation"
            />
          </div>

          <div className={styles.divider} />

          <div className={styles.field}>
            <label className={styles.fieldLabel}>Date</label>
            <div className={styles.fieldInputWrapper}>
              <Calendar size={16} color="#73849A" />
              <input
                type="date"
                className={styles.fieldInput}
                value={dateVal}
                onChange={(e) => setDateVal(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className={styles.actionButton}>
          <Button
            type="submit"
            variant="accent"
            size="lg"
            rightIcon={<ArrowRight size={18} />}
            style={{ width: '100%', height: '48px' }}
          >
            Find Rides & Space
          </Button>
        </div>
      </form>
    </div>
  );
};
