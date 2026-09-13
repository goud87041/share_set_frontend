'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Navigation,
  Gauge,
  Clock,
  Radio,
  LocateFixed,
  Layers,
  Sparkles,
} from 'lucide-react';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useBookingSocket, LiveLocationData } from '@/lib/socket/useBookingSocket';
import { Button } from '@/components/ui/Button';
import styles from './tracking.module.css';

export interface LiveTrackingMapProps {
  bookingId: string;
  originName: string;
  destinationName: string;
  meetupName?: string;
  isProvider: boolean;
}

export const LiveTrackingMap: React.FC<LiveTrackingMapProps> = ({
  bookingId,
  originName,
  destinationName,
  meetupName,
  isProvider,
}) => {
  const [progress, setProgress] = useState(0.35); // 0 to 1 along path
  const [speedKmH, setSpeedKmH] = useState(42);
  const [etaMinutes, setEtaMinutes] = useState(14);
  const [isBroadcasting, setIsBroadcasting] = useState(false);

  const { lastLiveLocation, sendLocation } = useBookingSocket({
    bookingId,
  });

  const {
    lat,
    lng,
    speed,
    isTracking,
    startTracking,
    stopTracking,
  } = useGeolocation({
    enableHighAccuracy: true,
    autoStart: false,
    onPositionChange: (coords) => {
      if (isBroadcasting) {
        sendLocation(coords);
      }
    },
  });

  // Calculate coordinates along a smooth SVG spline
  // ViewBox: 0 0 600 300
  // Origin: (80, 220)
  // Meetup: (240, 160)
  // Dest: (520, 80)
  const originCoord = { x: 80, y: 220 };
  const meetupCoord = { x: 250, y: 155 };
  const destCoord = { x: 520, y: 80 };

  const currentVehiclePos = useMemo(() => {
    // Cubic bezier interpolation: P(t) = (1-t)^3*P0 + 3*(1-t)^2*t*P1 + 3*(1-t)*t^2*P2 + t^3*P3
    const t = progress;
    const p0 = originCoord;
    const p1 = { x: 140, y: 190 };
    const p2 = { x: 380, y: 120 };
    const p3 = destCoord;

    const x =
      Math.pow(1 - t, 3) * p0.x +
      3 * Math.pow(1 - t, 2) * t * p1.x +
      3 * (1 - t) * Math.pow(t, 2) * p2.x +
      Math.pow(t, 3) * p3.x;

    const y =
      Math.pow(1 - t, 3) * p0.y +
      3 * Math.pow(1 - t, 2) * t * p1.y +
      3 * (1 - t) * Math.pow(t, 2) * p2.y +
      Math.pow(t, 3) * p3.y;

    return { x, y };
  }, [progress]);

  // Simulate vehicle cruise animation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 0.95) return 0.15;
        return Number((prev + 0.015).toFixed(3));
      });

      setSpeedKmH((prev) => {
        const delta = Math.floor(Math.random() * 5) - 2;
        return Math.max(30, Math.min(65, prev + delta));
      });

      setEtaMinutes((prev) => {
        if (prev <= 2) return 15;
        return prev;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Update speed when real GPS coordinates are received
  useEffect(() => {
    if (lastLiveLocation?.speed) {
      // speed in m/s converted to km/h
      setSpeedKmH(Math.round(lastLiveLocation.speed * 3.6));
    }
  }, [lastLiveLocation]);

  const handleToggleBroadcast = () => {
    if (isBroadcasting) {
      stopTracking();
      setIsBroadcasting(false);
    } else {
      startTracking();
      setIsBroadcasting(true);
    }
  };

  return (
    <div className={styles.trackingCard}>
      {/* Header */}
      <div className={styles.trackingHeader}>
        <div className={styles.trackingHeaderLeft}>
          <div className={styles.radarBeacon}>
            <div className={styles.radarCore} />
            <div className={styles.radarWave} />
          </div>
          <div>
            <h3 className={styles.trackingTitle}>Live Trip Telemetry</h3>
            <p className={styles.trackingSubtitle}>
              Real-time GPS coordinates synced over WebSocket
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div className={styles.legendItem}>
            <Radio size={14} color="#10B981" />
            <span style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 600 }}>
              {isBroadcasting || isTracking ? 'Broadcasting GPS' : 'Beacon Active'}
            </span>
          </div>
        </div>
      </div>

      {/* Telemetry HUD Grid */}
      <div className={styles.telemetryGrid}>
        <div className={styles.telemetryItem}>
          <div className={styles.telemetryLabel}>
            <Gauge size={13} color="#38BDF8" />
            <span>Telemetry Speed</span>
          </div>
          <div className={styles.telemetryValue}>
            {speedKmH}
            <span className={styles.telemetryUnit}>km/h</span>
          </div>
        </div>

        <div className={styles.telemetryItem}>
          <div className={styles.telemetryLabel}>
            <Clock size={13} color="#F59E0B" />
            <span>ETA to Meetup</span>
          </div>
          <div className={styles.telemetryValue}>
            ~{etaMinutes}
            <span className={styles.telemetryUnit}>mins</span>
          </div>
        </div>

        <div className={styles.telemetryItem}>
          <div className={styles.telemetryLabel}>
            <Navigation size={13} color="#818CF8" />
            <span>Remaining</span>
          </div>
          <div className={styles.telemetryValue}>
            {(12.4 * (1 - progress)).toFixed(1)}
            <span className={styles.telemetryUnit}>km</span>
          </div>
        </div>
      </div>

      {/* Map Canvas Viewport */}
      <div className={styles.mapViewport}>
        <svg
          className={styles.svgMapCanvas}
          viewBox="0 0 600 300"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Subtle Grid Lines */}
          <line x1="0" y1="75" x2="600" y2="75" className={styles.roadGrid} />
          <line x1="0" y1="150" x2="600" y2="150" className={styles.roadGrid} />
          <line x1="0" y1="225" x2="600" y2="225" className={styles.roadGrid} />
          <line x1="150" y1="0" x2="150" y2="300" className={styles.roadGrid} />
          <line x1="300" y1="0" x2="300" y2="300" className={styles.roadGrid} />
          <line x1="450" y1="0" x2="450" y2="300" className={styles.roadGrid} />

          {/* Route Paths */}
          <path
            d="M 80 220 C 140 190, 380 120, 520 80"
            className={styles.routePathBase}
          />
          <path
            d="M 80 220 C 140 190, 380 120, 520 80"
            className={styles.routePathGlow}
          />

          {/* Origin Pin */}
          <circle cx={originCoord.x} cy={originCoord.y} r="8" className={styles.mapPinOrigin} />
          <text
            x={originCoord.x}
            y={originCoord.y + 20}
            fill="#94A3B8"
            fontSize="10"
            textAnchor="middle"
          >
            Origin
          </text>

          {/* Meetup Pin */}
          {meetupName && (
            <>
              <circle
                cx={meetupCoord.x}
                cy={meetupCoord.y}
                r="7"
                className={styles.mapPinMeetup}
              />
              <text
                x={meetupCoord.x}
                y={meetupCoord.y - 12}
                fill="#38BDF8"
                fontSize="10"
                fontWeight="600"
                textAnchor="middle"
              >
                Meetup Spot
              </text>
            </>
          )}

          {/* Destination Pin */}
          <circle
            cx={destCoord.x}
            cy={destCoord.y}
            r="8"
            className={styles.mapPinDestination}
          />
          <text
            x={destCoord.x}
            y={destCoord.y + 20}
            fill="#94A3B8"
            fontSize="10"
            textAnchor="middle"
          >
            Destination
          </text>

          {/* Live Animated Moving Vehicle Pin */}
          <g
            className={styles.vehicleMarker}
            transform={`translate(${currentVehiclePos.x - 14}, ${currentVehiclePos.y - 14})`}
          >
            <circle
              cx="14"
              cy="14"
              r="16"
              fill="#6366F1"
              fillOpacity="0.25"
            />
            <circle
              cx="14"
              cy="14"
              r="9"
              fill="#4F46E5"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <path
              d="M 14 8 L 18 17 L 14 15 L 10 17 Z"
              fill="#FFFFFF"
            />
          </g>
        </svg>

        {/* Map Control Buttons */}
        <div className={styles.mapControlsOverlay}>
          <button
            type="button"
            className={styles.mapControlButton}
            title="Center on Vehicle"
            onClick={() => setProgress(0.5)}
          >
            <LocateFixed size={16} />
          </button>
          <button
            type="button"
            className={styles.mapControlButton}
            title="Layer View"
          >
            <Layers size={16} />
          </button>
        </div>

        {/* Waypoint Legend */}
        <div className={styles.waypointLegend}>
          <div className={styles.legendItem}>
            <span className={styles.legendDotOrigin} />
            <span>{originName.split(',')[0]}</span>
          </div>
          {meetupName && (
            <div className={styles.legendItem}>
              <span className={styles.legendDotMeetup} />
              <span>{meetupName.split(',')[0]}</span>
            </div>
          )}
          <div className={styles.legendItem}>
            <span className={styles.legendDotDest} />
            <span>{destinationName.split(',')[0]}</span>
          </div>
        </div>
      </div>

      {/* Footer / Broadcast Controls */}
      <div className={styles.trackingFooter}>
        <div className={styles.broadcastSection}>
          <span className={styles.broadcastLabel}>
            {isProvider ? 'Driver Live Location Broadcast:' : 'Companion GPS Tracking:'}
          </span>
          {isBroadcasting ? (
            <span className={styles.broadcastActiveNotice}>
              <Sparkles size={14} />
              Streaming high-precision coordinates
            </span>
          ) : (
            <span style={{ fontSize: '0.75rem', color: '#64748B' }}>
              {isProvider ? 'Idle (Click to broadcast)' : 'Syncing via Socket.IO'}
            </span>
          )}
        </div>

        {isProvider && (
          <Button
            variant={isBroadcasting ? 'danger' : 'primary'}
            size="sm"
            leftIcon={<Radio size={14} />}
            onClick={handleToggleBroadcast}
          >
            {isBroadcasting ? 'Stop GPS Broadcast' : 'Broadcast My Live GPS'}
          </Button>
        )}
      </div>
    </div>
  );
};
