'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

export interface GeolocationState {
  lat: number | null;
  lng: number | null;
  speed: number | null; // meters per second
  heading: number | null;
  accuracy: number | null;
  error: string | null;
  isTracking: boolean;
}

export interface UseGeolocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
  autoStart?: boolean;
  onPositionChange?: (coords: {
    lat: number;
    lng: number;
    speed?: number;
    heading?: number;
  }) => void;
}

export function useGeolocation({
  enableHighAccuracy = true,
  timeout = 15000,
  maximumAge = 2000,
  autoStart = false,
  onPositionChange,
}: UseGeolocationOptions = {}) {
  const [state, setState] = useState<GeolocationState>({
    lat: null,
    lng: null,
    speed: null,
    heading: null,
    accuracy: null,
    error: null,
    isTracking: false,
  });

  const watchIdRef = useRef<number | null>(null);
  const onPositionChangeRef = useRef(onPositionChange);
  onPositionChangeRef.current = onPositionChange;

  const stopTracking = useCallback(() => {
    if (watchIdRef.current !== null && typeof navigator !== 'undefined') {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
    setState((prev) => ({ ...prev, isTracking: false }));
  }, []);

  const startTracking = useCallback(() => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      setState((prev) => ({
        ...prev,
        error: 'Geolocation is not supported by your browser',
        isTracking: false,
      }));
      return;
    }

    stopTracking();

    setState((prev) => ({ ...prev, isTracking: true, error: null }));

    const id = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, speed, heading, accuracy } = position.coords;
        setState({
          lat: latitude,
          lng: longitude,
          speed: speed ?? null,
          heading: heading ?? null,
          accuracy: accuracy ?? null,
          error: null,
          isTracking: true,
        });

        if (onPositionChangeRef.current) {
          onPositionChangeRef.current({
            lat: latitude,
            lng: longitude,
            speed: speed ?? undefined,
            heading: heading ?? undefined,
          });
        }
      },
      (err) => {
        setState((prev) => ({
          ...prev,
          error: err.message,
          isTracking: false,
        }));
      },
      {
        enableHighAccuracy,
        timeout,
        maximumAge,
      }
    );

    watchIdRef.current = id;
  }, [enableHighAccuracy, timeout, maximumAge, stopTracking]);

  useEffect(() => {
    if (autoStart) {
      startTracking();
    }
    return () => {
      stopTracking();
    };
  }, [autoStart, startTracking, stopTracking]);

  return {
    ...state,
    startTracking,
    stopTracking,
  };
}
