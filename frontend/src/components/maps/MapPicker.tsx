'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Compass } from 'lucide-react';
import { LocationPoint } from '@/lib/api/offers.api';
import { LocationAutocomplete } from '@/components/ui/LocationAutocomplete';
import { PlaceSuggestion } from '@/lib/api/places.api';
import styles from './mapPicker.module.css';

export interface RouteInfo {
  origin: LocationPoint;
  destination: LocationPoint;
  distanceKm: number;
  durationMinutes: number;
}

export interface MapPickerProps {
  initialOrigin?: LocationPoint;
  initialDestination?: LocationPoint;
  onChange?: (info: RouteInfo) => void;
}

const POPULAR_HUBS: { [city: string]: LocationPoint } = {
  Bengaluru: { name: 'Koramangala, Bengaluru', lat: 12.9352, lng: 77.6245, city: 'Bengaluru' },
  Mumbai: { name: 'Bandra West, Mumbai', lat: 19.0596, lng: 72.8295, city: 'Mumbai' },
  Pune: { name: 'Shivaji Nagar, Pune', lat: 18.5308, lng: 73.8475, city: 'Pune' },
  Hyderabad: { name: 'Hitec City, Hyderabad', lat: 17.4435, lng: 78.3772, city: 'Hyderabad' },
  Chennai: { name: 'T Nagar, Chennai', lat: 13.0418, lng: 80.2341, city: 'Chennai' },
  Goa: { name: 'Panaji, Goa', lat: 15.4909, lng: 73.8278, city: 'Goa' },
  Delhi: { name: 'Connaught Place, New Delhi', lat: 28.6315, lng: 77.2167, city: 'Delhi' },
};

function calculateHaversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  if (!lat1 || !lon1 || !lat2 || !lon2) return 15;
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export const MapPicker: React.FC<MapPickerProps> = ({
  initialOrigin,
  initialDestination,
  onChange,
}) => {
  const [origin, setOrigin] = useState<LocationPoint>(
    initialOrigin || {
      name: '',
      lat: 12.9352,
      lng: 77.6245,
      city: '',
    }
  );

  const [destination, setDestination] = useState<LocationPoint>(
    initialDestination || {
      name: '',
      lat: 12.9698,
      lng: 77.75,
      city: '',
    }
  );

  const distanceKm = Math.max(
    5,
    calculateHaversineKm(origin.lat, origin.lng, destination.lat, destination.lng)
  );
  // Estimate ~45 km/h avg speed including traffic
  const durationMinutes = Math.round((distanceKm / 45) * 60);

  useEffect(() => {
    if (onChange && origin.name && destination.name) {
      onChange({
        origin,
        destination,
        distanceKm,
        durationMinutes,
      });
    }
  }, [origin, destination, distanceKm, durationMinutes, onChange]);

  const handleSelectPresetOrigin = (city: string) => {
    if (POPULAR_HUBS[city]) {
      setOrigin(POPULAR_HUBS[city]);
    }
  };

  const handleSelectPresetDest = (city: string) => {
    if (POPULAR_HUBS[city]) {
      setDestination(POPULAR_HUBS[city]);
    }
  };

  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;
  const durationText = hours > 0 ? `${hours}h ${minutes}m` : `${minutes} mins`;

  return (
    <div className={styles.mapContainer}>
      {/* ─── Origin & Destination Inputs ─── */}
      <div className={styles.inputsRow}>
        <div className={styles.inputCard}>
          <label className={styles.inputLabel}>
            <MapPin size={14} color="#10B981" />
            Origin / Pickup Corridor
          </label>
          <LocationAutocomplete
            value={origin.name}
            onChange={(name) => setOrigin((prev) => ({ ...prev, name }))}
            onSelect={(place: PlaceSuggestion) =>
              setOrigin({
                name: place.name,
                lat: place.lat,
                lng: place.lng,
                city: place.city,
              })
            }
            placeholder="Search address, landmark or area..."
            icon="pin"
          />
          <div className={styles.presetsBar}>
            {['Bengaluru', 'Mumbai', 'Pune', 'Hyderabad'].map((city) => (
              <button
                key={city}
                type="button"
                className={styles.presetChip}
                onClick={() => handleSelectPresetOrigin(city)}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.inputCard}>
          <label className={styles.inputLabel}>
            <Navigation size={14} color="#3B82F6" />
            Destination / Drop-off Corridor
          </label>
          <LocationAutocomplete
            value={destination.name}
            onChange={(name) => setDestination((prev) => ({ ...prev, name }))}
            onSelect={(place: PlaceSuggestion) =>
              setDestination({
                name: place.name,
                lat: place.lat,
                lng: place.lng,
                city: place.city,
              })
            }
            placeholder="Search drop-off location or city..."
            icon="navigation"
          />
          <div className={styles.presetsBar}>
            {['Pune', 'Goa', 'Chennai', 'Delhi'].map((city) => (
              <button
                key={city}
                type="button"
                className={styles.presetChip}
                onClick={() => handleSelectPresetDest(city)}
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ─── Interactive Route Canvas Preview ─── */}
      <div className={styles.canvasArea}>
        <div className={styles.gridLines} />
        <svg className={styles.routePreviewSvg} viewBox="0 0 500 240" preserveAspectRatio="none">
          <defs>
            <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Route curve connecting Origin (60, 160) to Destination (440, 80) */}
          <path
            d="M 60 160 Q 220 220, 260 120 T 440 80"
            fill="none"
            stroke="url(#routeGradient)"
            strokeWidth="4"
            strokeDasharray="8 4"
            filter="url(#glow)"
          />

          {/* Origin Pin */}
          <circle cx="60" cy="160" r="10" fill="#10B981" />
          <circle cx="60" cy="160" r="16" fill="rgba(16, 185, 129, 0.25)" />
          <text x="60" y="195" fill="#10B981" fontSize="12" fontWeight="700" textAnchor="middle">
            {origin.name ? origin.name.split(',')[0] : 'Origin'}
          </text>

          {/* Destination Pin */}
          <circle cx="440" cy="80" r="10" fill="#3B82F6" />
          <circle cx="440" cy="80" r="16" fill="rgba(59, 130, 246, 0.25)" />
          <text x="440" y="55" fill="#60A5FA" fontSize="12" fontWeight="700" textAnchor="middle">
            {destination.name ? destination.name.split(',')[0] : 'Destination'}
          </text>
        </svg>

        <div style={{ position: 'absolute', bottom: '12px', right: '16px', fontSize: '11px', color: '#64748B', display: 'flex', alignItems: 'center', gap: 4 }}>
          <Compass size={13} color="#3B82F6" />
          <span>Interactive Route Simulation</span>
        </div>
      </div>

      {/* ─── Route Summary Strip ─── */}
      <div className={styles.routeStrip}>
        <div className={styles.stripItem}>
          <span className={styles.stripLabel}>Total Distance</span>
          <span className={styles.stripValue}>{distanceKm} km</span>
        </div>
        <div className={styles.stripDivider} />
        <div className={styles.stripItem}>
          <span className={styles.stripLabel}>Estimated Travel Time</span>
          <span className={styles.stripValue}>{durationText}</span>
        </div>
        <div className={styles.stripDivider} />
        <div className={styles.stripItem}>
          <span className={styles.stripLabel}>Recommended Pricing</span>
          <span className={styles.stripValue}>₹{Math.max(120, Math.round(distanceKm * 2.2))}</span>
        </div>
      </div>
    </div>
  );
};
