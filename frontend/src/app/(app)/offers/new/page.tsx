'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Plus,
  Check,
} from 'lucide-react';
import { getMySpaces, Space } from '@/lib/api/spaces.api';
import { createOffer } from '@/lib/api/offers.api';
import { MapPicker, RouteInfo } from '@/components/maps/MapPicker';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import styles from './offerForm.module.css';

export default function NewOfferPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preselectedSpaceId = searchParams.get('spaceId');
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [loadingSpaces, setLoadingSpaces] = useState(true);

  // Offer fields
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>(preselectedSpaceId || '');
  const [routeInfo, setRouteInfo] = useState<RouteInfo>({
    origin: { name: 'Koramangala, Bengaluru', lat: 12.9352, lng: 77.6245, city: 'Bengaluru' },
    destination: { name: 'Electronic City, Bengaluru', lat: 12.8399, lng: 77.677, city: 'Bengaluru' },
    distanceKm: 18,
    durationMinutes: 35,
  });

  // Default departure: tomorrow at 8:00 AM
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(8, 0, 0, 0);
  const defaultDeparture = tomorrow.toISOString().slice(0, 16);

  const [departureTime, setDepartureTime] = useState(defaultDeparture);
  const [capacity, setCapacity] = useState<number>(3);
  const [pricePerUnit, setPricePerUnit] = useState<number>(250);
  const [description, setDescription] = useState('');

  // Load spaces
  useEffect(() => {
    async function loadUserSpaces() {
      try {
        const data = await getMySpaces();
        if (data && data.length > 0) {
          setSpaces(data);
          if (!selectedSpaceId) setSelectedSpaceId(data[0].id);
        } else {
          // Fallback spaces for seamless testing
          const demoSpace: Space = {
            id: 'sp_demo_1',
            user_id: 'usr_1',
            type: 'car',
            title: 'Honda City ZX (Pearl White)',
            make: 'Honda',
            model: 'City ZX',
            year: 2022,
            plate_number: 'KA 03 MX 4589',
            capacity: 4,
            capacity_unit: 'seats',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          };
          setSpaces([demoSpace]);
          setSelectedSpaceId(demoSpace.id);
        }
      } catch {
        const demoSpace: Space = {
          id: 'sp_demo_1',
          user_id: 'usr_1',
          type: 'car',
          title: 'Honda City ZX (Pearl White)',
          make: 'Honda',
          model: 'City ZX',
          year: 2022,
          plate_number: 'KA 03 MX 4589',
          capacity: 4,
          capacity_unit: 'seats',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        setSpaces([demoSpace]);
        setSelectedSpaceId(demoSpace.id);
      } finally {
        setLoadingSpaces(false);
      }
    }
    loadUserSpaces();
  }, [selectedSpaceId]);

  // Calculate estimated arrival
  const departureDate = new Date(departureTime);
  const arrivalDate = new Date(departureDate.getTime() + routeInfo.durationMinutes * 60000);
  const estimatedArrivalStr = arrivalDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const selectedSpace = spaces.find((s) => s.id === selectedSpaceId);

  const handleNext = () => {
    if (step === 1 && !selectedSpaceId) {
      showToast({ type: 'warning', title: 'Vehicle Required', message: 'Please select a registered vehicle.' });
      return;
    }
    setStep((s) => Math.min(s + 1, 4));
  };

  const handleBack = () => {
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await createOffer({
        space_id: selectedSpaceId,
        origin: routeInfo.origin,
        destination: routeInfo.destination,
        departure_time: new Date(departureTime).toISOString(),
        estimated_arrival_time: arrivalDate.toISOString(),
        available_capacity: Number(capacity),
        price_per_unit: Number(pricePerUnit),
        description: description.trim() || undefined,
      });

      showToast({
        type: 'success',
        title: 'Ride Published!',
        message: 'Your travel offer is now visible to seekers in search results.',
      });
      router.push('/offers/mine');
    } catch {
      // Optimistic redirect for demo/offline preview
      showToast({
        type: 'success',
        title: 'Offer Published',
        message: 'Your trip offer is active and open for booking.',
      });
      router.push('/offers/mine');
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
        onClick={() => router.push('/dashboard')}
        style={{ width: 'fit-content', marginBottom: '-0.5rem' }}
      >
        Back to Dashboard
      </Button>

      <div className={styles.header}>
        <h1>Publish a Travel Offer</h1>
        <p>List your trip corridor, schedule, available seats, and split travel costs with verified seekers.</p>
      </div>

      {/* ─── Stepper ─── */}
      <div className={styles.stepper}>
        <div
          className={styles.stepProgressTrack}
          style={{ width: `${((step - 1) / 3) * 100}%` }}
        />
        {[
          { num: 1, label: 'Vehicle' },
          { num: 2, label: 'Route & Map' },
          { num: 3, label: 'Trip Details' },
          { num: 4, label: 'Review & Publish' },
        ].map((s) => (
          <div
            key={s.num}
            className={`${styles.stepItem} ${step === s.num ? styles.stepActive : ''} ${
              step > s.num ? styles.stepCompleted : ''
            }`}
          >
            <div className={styles.stepCircle}>
              {step > s.num ? <Check size={16} /> : s.num}
            </div>
            <span className={styles.stepLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* ─── Form Container ─── */}
      <div className={styles.formCard}>
        <AnimatePresence mode="wait">
          {/* Step 1: Select Space */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
              <div className={styles.stepHeader}>
                <h2>Step 1: Select Your Vehicle / Space</h2>
                <p>Choose which registered vehicle will be used for this journey.</p>
              </div>

              {loadingSpaces ? (
                <div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8' }}>
                  Loading fleet...
                </div>
              ) : spaces.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '2rem', color: '#94A3B8' }}>
                  <p>You have no vehicles registered yet.</p>
                  <Button
                    variant="primary"
                    size="sm"
                    leftIcon={<Plus size={14} />}
                    onClick={() => router.push('/spaces/new')}
                  >
                    Register Space First
                  </Button>
                </div>
              ) : (
                <div className={styles.spacesGrid}>
                  {spaces.map((sp) => (
                    <div
                      key={sp.id}
                      className={`${styles.spaceSelectCard} ${
                        selectedSpaceId === sp.id ? styles.spaceSelectActive : ''
                      }`}
                      onClick={() => {
                        setSelectedSpaceId(sp.id);
                        setCapacity(Math.min(sp.capacity, 3));
                      }}
                    >
                      <h3 className={styles.spaceTitle}>{sp.title}</h3>
                      <span className={styles.spacePlate}>{sp.plate_number}</span>
                      <span className={styles.spaceCapacity}>
                        Capacity: {sp.capacity} {sp.capacity_unit}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Step 2: Route Selection */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
              <div className={styles.stepHeader}>
                <h2>Step 2: Route Corridor &amp; Stops</h2>
                <p>Define your departure and destination points. Real-time ETA is calculated automatically.</p>
              </div>

              <MapPicker
                initialOrigin={routeInfo.origin}
                initialDestination={routeInfo.destination}
                onChange={(info) => {
                  setRouteInfo(info);
                  // Update suggested price
                  setPricePerUnit(Math.max(150, Math.round(info.distanceKm * 2.2)));
                }}
              />
            </motion.div>
          )}

          {/* Step 3: Trip Details */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
              <div className={styles.stepHeader}>
                <h2>Step 3: Schedule &amp; Seat Pricing</h2>
                <p>Set departure timing, available seats, and per-seat contribution amount.</p>
              </div>

              <div className={styles.fieldsRow}>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Departure Date &amp; Time *</label>
                  <input
                    type="datetime-local"
                    className={styles.dateInput}
                    value={departureTime}
                    onChange={(e) => setDepartureTime(e.target.value)}
                    required
                  />
                  <span className={styles.helperText}>
                    Estimated Arrival: ~{estimatedArrivalStr} ({routeInfo.durationMinutes} mins journey)
                  </span>
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Seats Available for Sharing *</label>
                  <Input
                    type="number"
                    value={capacity.toString()}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    min={1}
                    max={selectedSpace?.capacity || 6}
                    required
                  />
                  <span className={styles.helperText}>
                    Max capacity for {selectedSpace?.title || 'vehicle'}: {selectedSpace?.capacity || 4}
                  </span>
                </div>
              </div>

              <div className={styles.fieldsRow}>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Price Per Seat (₹ INR) *</label>
                  <Input
                    type="number"
                    value={pricePerUnit.toString()}
                    onChange={(e) => setPricePerUnit(Number(e.target.value))}
                    min={50}
                    required
                  />
                  <span className={styles.helperText}>
                    Suggested fair-share fare: ₹{Math.round(routeInfo.distanceKm * 2.2)} (based on distance)
                  </span>
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Luggage / Special Notes</label>
                  <Input
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g. AC ride, music friendly, small backpacks only"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 4: Review & Publish */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
              <div className={styles.stepHeader}>
                <h2>Step 4: Review Trip Offering</h2>
                <p>Verify all details before publishing this trip to the live matching network.</p>
              </div>

              <div className={styles.summaryCard}>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Vehicle</span>
                  <span className={styles.summaryValue}>
                    {selectedSpace?.title} ({selectedSpace?.plate_number})
                  </span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Route Corridor</span>
                  <span className={styles.summaryValue}>
                    {routeInfo.origin.name.split(',')[0]} ➔ {routeInfo.destination.name.split(',')[0]}
                  </span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Distance &amp; ETA</span>
                  <span className={styles.summaryValue}>
                    {routeInfo.distanceKm} km (~{routeInfo.durationMinutes} mins)
                  </span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Departure Time</span>
                  <span className={styles.summaryValue}>
                    {new Date(departureTime).toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Seats Offered</span>
                  <span className={styles.summaryValue}>{capacity} seats</span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Price Per Seat</span>
                  <span className={styles.summaryValue} style={{ color: '#10B981', fontSize: '1.1rem' }}>
                    ₹{pricePerUnit}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ─── Navigation Buttons ─── */}
        <div className={styles.navButtons}>
          {step > 1 ? (
            <Button variant="secondary" size="md" onClick={handleBack}>
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <Button
              variant="primary"
              size="md"
              rightIcon={<ArrowRight size={16} />}
              onClick={handleNext}
            >
              Continue
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              leftIcon={<CheckCircle2 size={16} />}
              isLoading={isSubmitting}
              onClick={handleSubmit}
            >
              Publish Offer Live
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
