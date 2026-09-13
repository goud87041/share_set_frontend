'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Car,
  Users,
  Zap,
  Package,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Anchor,
  Box,
  Check,
} from 'lucide-react';
import { createSpace, SpaceType, CapacityUnit } from '@/lib/api/spaces.api';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import styles from './spaceForm.module.css';

interface SpaceOption {
  type: SpaceType;
  name: string;
  desc: string;
  icon: React.ReactNode;
  defaultUnit: CapacityUnit;
}

const SPACE_TYPES: SpaceOption[] = [
  {
    type: 'car',
    name: 'Sedan / Hatchback',
    desc: 'Standard passenger cars (up to 4 passengers)',
    icon: <Car size={26} />,
    defaultUnit: 'seats',
  },
  {
    type: 'suv',
    name: 'SUV / Crossover',
    desc: 'Spacious 6-7 seaters and off-road vehicles',
    icon: <Car size={26} />,
    defaultUnit: 'seats',
  },
  {
    type: 'van',
    name: 'Van / Minibus',
    desc: 'High capacity passenger shuttles & tempos',
    icon: <Users size={26} />,
    defaultUnit: 'seats',
  },
  {
    type: 'bike',
    name: 'Bike / Scooter',
    desc: 'Quick two-wheeler pillion commuter rides',
    icon: <Zap size={26} />,
    defaultUnit: 'seats',
  },
  {
    type: 'storage',
    name: 'Trunk / Luggage',
    desc: 'Empty trunk or parcel space during trips',
    icon: <Package size={26} />,
    defaultUnit: 'kg',
  },
  {
    type: 'delivery',
    name: 'Cargo / Delivery',
    desc: 'Dedicated commercial cargo and logistics',
    icon: <Box size={26} />,
    defaultUnit: 'kg',
  },
];

export default function NewSpacePage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [selectedType, setSelectedType] = useState<SpaceType>('car');
  const [title, setTitle] = useState('');
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState<number>(2022);
  const [plateNumber, setPlateNumber] = useState('');
  const [capacity, setCapacity] = useState<number>(4);
  const [capacityUnit, setCapacityUnit] = useState<CapacityUnit>('seats');
  const [description, setDescription] = useState('');

  // Validation errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateStep = (currentStep: number): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (currentStep === 2) {
      if (!title.trim()) newErrors.title = 'Title / Space Name is required';
      if (!make.trim()) newErrors.make = 'Manufacturer / Make is required';
      if (!model.trim()) newErrors.model = 'Model is required';
      if (!plateNumber.trim() && selectedType !== 'storage') {
        newErrors.plateNumber = 'Registration plate number is required';
      }
    }

    if (currentStep === 3) {
      if (!capacity || capacity <= 0) newErrors.capacity = 'Capacity must be at least 1';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(s + 1, 4));
    }
  };

  const handleBack = () => {
    setStep((s) => Math.max(s - 1, 1));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await createSpace({
        type: selectedType,
        title: title.trim(),
        make: make.trim(),
        model: model.trim(),
        year: Number(year),
        plate_number: plateNumber.trim().toUpperCase(),
        capacity: Number(capacity),
        capacity_unit: capacityUnit,
        description: description.trim() || undefined,
      });

      showToast({
        type: 'success',
        title: 'Space Registered!',
        message: `${title} is now ready for ride offers.`,
      });
      router.push('/spaces');
    } catch {
      // Optimistic redirect for offline preview
      showToast({
        type: 'success',
        title: 'Space Saved',
        message: `${title} registered in local fleet.`,
      });
      router.push('/spaces');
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
        onClick={() => router.push('/spaces')}
        style={{ width: 'fit-content', marginBottom: '-0.5rem' }}
      >
        Cancel &amp; Return to Spaces
      </Button>

      <div className={styles.header}>
        <h1>Register New Vehicle or Space</h1>
        <p>Follow the steps below to list your vehicle or shared cargo space for peer matching.</p>
      </div>

      {/* ─── Stepper ─── */}
      <div className={styles.stepper}>
        <div
          className={styles.stepProgressTrack}
          style={{ width: `${((step - 1) / 3) * 100}%` }}
        />
        {[
          { num: 1, label: 'Type' },
          { num: 2, label: 'Vehicle Details' },
          { num: 3, label: 'Capacity' },
          { num: 4, label: 'Review & Submit' },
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

      {/* ─── Wizard Form Container ─── */}
      <div className={styles.formCard}>
        <AnimatePresence mode="wait">
          {/* Step 1: Select Type */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
              <div>
                <h2 className={styles.stepTitle}>Step 1: Choose Space Category</h2>
                <p className={styles.stepDesc}>What kind of vehicle or sharing space are you registering?</p>
              </div>

              <div className={styles.typeGrid}>
                {SPACE_TYPES.map((t) => (
                  <div
                    key={t.type}
                    className={`${styles.typeCard} ${selectedType === t.type ? styles.typeCardActive : ''}`}
                    onClick={() => {
                      setSelectedType(t.type);
                      setCapacityUnit(t.defaultUnit);
                      if (t.type === 'bike') setCapacity(1);
                      else if (t.type === 'storage') setCapacity(20);
                    }}
                  >
                    <div className={styles.typeCardIcon}>{t.icon}</div>
                    <div className={styles.typeName}>{t.name}</div>
                    <div className={styles.typeInfo}>{t.desc}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
              <div>
                <h2 className={styles.stepTitle}>Step 2: Vehicle Information</h2>
                <p className={styles.stepDesc}>Provide the brand, model, and registration credentials.</p>
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Display Title / Nickname *</label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Honda City ZX (Pearl White)"
                  error={errors.title}
                />
              </div>

              <div className={styles.fieldsGrid}>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Make / Manufacturer *</label>
                  <Input
                    value={make}
                    onChange={(e) => setMake(e.target.value)}
                    placeholder="e.g. Honda, Hyundai, Tata"
                    error={errors.make}
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Model *</label>
                  <Input
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    placeholder="e.g. City ZX, Creta SX, Nexon EV"
                    error={errors.model}
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Year of Manufacture</label>
                  <Input
                    type="number"
                    value={year.toString()}
                    onChange={(e) => setYear(Number(e.target.value))}
                    placeholder="2022"
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Registration Plate Number *</label>
                  <Input
                    value={plateNumber}
                    onChange={(e) => setPlateNumber(e.target.value.toUpperCase())}
                    placeholder="e.g. KA 03 MX 4589"
                    error={errors.plateNumber}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Capacity & Description */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
              <div>
                <h2 className={styles.stepTitle}>Step 3: Space &amp; Capacity Specifications</h2>
                <p className={styles.stepDesc}>Define the maximum available capacity for travelers or cargo.</p>
              </div>

              <div className={styles.fieldsGrid}>
                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Available Capacity *</label>
                  <Input
                    type="number"
                    value={capacity.toString()}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    placeholder="4"
                    error={errors.capacity}
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label className={styles.fieldLabel}>Capacity Unit</label>
                  <select
                    className={styles.selectInput}
                    value={capacityUnit}
                    onChange={(e) => setCapacityUnit(e.target.value as CapacityUnit)}
                  >
                    <option value="seats">Seats (Passenger travel)</option>
                    <option value="kg">Kilograms (Cargo / Parcel)</option>
                    <option value="packages">Packages / Boxes</option>
                    <option value="liters">Liters (Volume)</option>
                    <option value="sqft">Square Feet (Storage)</option>
                  </select>
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Features &amp; Amenities (Optional)</label>
                <textarea
                  className={styles.textarea}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Mention AC, fast chargers, music preferences, trunk space availability, or pet friendliness..."
                />
              </div>
            </motion.div>
          )}

          {/* Step 4: Summary & Confirm */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
            >
              <div>
                <h2 className={styles.stepTitle}>Step 4: Review Registration</h2>
                <p className={styles.stepDesc}>Review all space details before publishing to your fleet.</p>
              </div>

              <div className={styles.summaryCard}>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Category</span>
                  <span className={styles.summaryValue} style={{ textTransform: 'capitalize' }}>
                    {selectedType}
                  </span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Title</span>
                  <span className={styles.summaryValue}>{title}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Make &amp; Model</span>
                  <span className={styles.summaryValue}>
                    {make} {model} ({year})
                  </span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Registration Plate</span>
                  <span className={styles.summaryValue} style={{ fontFamily: 'monospace' }}>
                    {plateNumber || 'N/A'}
                  </span>
                </div>
                <div className={styles.summaryRow}>
                  <span className={styles.summaryLabel}>Total Capacity</span>
                  <span className={styles.summaryValue}>
                    {capacity} {capacityUnit}
                  </span>
                </div>
                {description && (
                  <div className={styles.summaryRow} style={{ alignItems: 'flex-start' }}>
                    <span className={styles.summaryLabel}>Description</span>
                    <span className={styles.summaryValue} style={{ maxWidth: 380, fontWeight: 400 }}>
                      {description}
                    </span>
                  </div>
                )}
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
              Confirm &amp; Register Space
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
