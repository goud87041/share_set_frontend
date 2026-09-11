'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Calendar, ArrowRight, Package, Users } from 'lucide-react';
import { Button } from '../ui/Button';
import styles from './StickySearchDock.module.css';

export const StickySearchDock: React.FC = () => {
  const router = useRouter();
  const [fromCity, setFromCity] = useState('Mumbai');
  const [toCity, setToCity] = useState('Pune');
  const [dateVal, setDateVal] = useState('2026-09-12');
  const [shareType, setShareType] = useState<'rides' | 'space'>('rides');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?from=${encodeURIComponent(fromCity)}&to=${encodeURIComponent(toCity)}&type=${shareType}`);
  };

  return (
    <div className={styles.stickyWrapper}>
      <form onSubmit={handleSearch} className={styles.dockCard}>
        <div className={styles.inputGroup}>
          <div className={styles.field}>
            <label className={styles.fieldLabel}>Origin</label>
            <div className={styles.fieldInputWrapper}>
              <MapPin size={16} color="#043873" />
              <input
                className={styles.fieldInput}
                value={fromCity}
                onChange={(e) => setFromCity(e.target.value)}
                placeholder="Leaving from..."
              />
            </div>
          </div>

          <div className={styles.divider} />

          <div className={styles.field}>
            <label className={styles.fieldLabel}>Destination</label>
            <div className={styles.fieldInputWrapper}>
              <MapPin size={16} color="#4F9CF9" />
              <input
                className={styles.fieldInput}
                value={toCity}
                onChange={(e) => setToCity(e.target.value)}
                placeholder="Going to..."
              />
            </div>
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
            style={{ width: '100%' }}
          >
            Find Rides & Space
          </Button>
        </div>
      </form>
    </div>
  );
};
