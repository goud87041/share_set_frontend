'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Search as SearchIcon,
  MapPin,
  Navigation,
  Users,
  PlusCircle,
  Car,
} from 'lucide-react';
import { searchOffers, ScoredOffer } from '@/lib/api/offers.api';
import { createBooking } from '@/lib/api/bookings.api';
import { PlaceSuggestion } from '@/lib/api/places.api';
import { OfferCard } from '@/components/search/OfferCard';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { LocationAutocomplete } from '@/components/ui/LocationAutocomplete';
import styles from './search.module.css';

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const initialFrom = searchParams.get('from') || '';
  const initialTo = searchParams.get('to') || '';
  const initialFromLat = searchParams.get('fromLat') ? Number(searchParams.get('fromLat')) : undefined;
  const initialFromLng = searchParams.get('fromLng') ? Number(searchParams.get('fromLng')) : undefined;
  const initialToLat = searchParams.get('toLat') ? Number(searchParams.get('toLat')) : undefined;
  const initialToLng = searchParams.get('toLng') ? Number(searchParams.get('toLng')) : undefined;

  const [originText, setOriginText] = useState(initialFrom);
  const [destText, setDestText] = useState(initialTo);
  const [originPoint, setOriginPoint] = useState<{ lat?: number; lng?: number }>({
    lat: initialFromLat,
    lng: initialFromLng,
  });
  const [destPoint, setDestPoint] = useState<{ lat?: number; lng?: number }>({
    lat: initialToLat,
    lng: initialToLng,
  });

  const [seatsNeeded, setSeatsNeeded] = useState(1);
  const [sortBy, setSortBy] = useState<'match' | 'price' | 'time' | 'rating'>('match');

  const [offers, setOffers] = useState<ScoredOffer[]>([]);
  const [loading, setLoading] = useState(true);

  // Booking modal state
  const [bookingOffer, setBookingOffer] = useState<ScoredOffer | null>(null);
  const [reservedSeats, setReservedSeats] = useState(1);
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    handleSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSearch(
    originCoords = originPoint,
    destCoords = destPoint
  ) {
    setLoading(true);
    try {
      const data = await searchOffers({
        capacity: seatsNeeded,
        origin_lat: originCoords.lat,
        origin_lng: originCoords.lng,
        dest_lat: destCoords.lat,
        dest_lng: destCoords.lng,
      });

      if (data && data.length > 0) {
        const scored: ScoredOffer[] = data.map((d, index) => ({
          ...d,
          match_score: d.status === 'active' ? Math.max(70, 96 - index * 6) : 60,
        }));
        setOffers(scored);
      } else {
        // No dummy data — only real matching offers from database
        setOffers([]);
      }
    } catch {
      setOffers([]);
    } finally {
      setLoading(false);
    }
  }

  // Sorted list
  const sortedOffers = [...offers].sort((a, b) => {
    if (sortBy === 'price') return a.price_per_unit - b.price_per_unit;
    if (sortBy === 'time') return new Date(a.departure_time).getTime() - new Date(b.departure_time).getTime();
    if (sortBy === 'rating') return (b.provider?.rating_avg || 0) - (a.provider?.rating_avg || 0);
    return (b.match_score || 0) - (a.match_score || 0);
  });

  const handleOpenBooking = (offerId: string) => {
    const selected = offers.find((o) => o.id === offerId);
    if (selected) {
      setBookingOffer(selected);
      setReservedSeats(1);
    }
  };

  const handleConfirmBooking = async () => {
    if (!bookingOffer) return;
    setIsBooking(true);
    try {
      await createBooking(bookingOffer.id, reservedSeats);
      showToast({
        type: 'success',
        title: 'Booking Request Sent!',
        message: `Your request for ${reservedSeats} seat(s) has been sent to ${bookingOffer.provider?.name || 'the driver'}.`,
      });
      setBookingOffer(null);
      router.push('/bookings');
    } catch (err: any) {
      showToast({
        type: 'error',
        title: 'Booking Failed',
        message: err?.response?.data?.message || 'Unable to complete booking. Please try again.',
      });
    } finally {
      setIsBooking(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* ─── Search Bar Panel ─── */}
      <div className={styles.searchDock}>
        <div className={styles.dockHeader}>
          <h1>Smart Travel Search</h1>
          <p>Find co-travelers heading your way with verified driver profiles and transparent pricing.</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className={styles.searchInputsGrid}
        >
          <div className={styles.inputBox}>
            <label>
              <MapPin size={13} color="#10B981" />
              From / Pickup
            </label>
            <LocationAutocomplete
              value={originText}
              onChange={(val) => {
                setOriginText(val);
                setOriginPoint({});
              }}
              onSelect={(place: PlaceSuggestion) => {
                setOriginText(place.name);
                const coords = { lat: place.lat, lng: place.lng };
                setOriginPoint(coords);
              }}
              placeholder="Leaving from..."
              icon="pin"
            />
          </div>

          <div className={styles.inputBox}>
            <label>
              <Navigation size={13} color="#3B82F6" />
              To / Destination
            </label>
            <LocationAutocomplete
              value={destText}
              onChange={(val) => {
                setDestText(val);
                setDestPoint({});
              }}
              onSelect={(place: PlaceSuggestion) => {
                setDestText(place.name);
                const coords = { lat: place.lat, lng: place.lng };
                setDestPoint(coords);
              }}
              placeholder="Going to..."
              icon="navigation"
            />
          </div>

          <div className={styles.inputBox}>
            <label>
              <Users size={13} color="#8B5CF6" />
              Seats
            </label>
            <select
              className={styles.selectBox}
              value={seatsNeeded}
              onChange={(e) => setSeatsNeeded(Number(e.target.value))}
            >
              <option value={1}>1 Seat</option>
              <option value={2}>2 Seats</option>
              <option value={3}>3 Seats</option>
              <option value={4}>4+ Seats</option>
            </select>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            leftIcon={<SearchIcon size={16} />}
            style={{ height: '48px' }}
          >
            Find Rides
          </Button>
        </form>
      </div>

      {/* ─── Results Controls ─── */}
      <div className={styles.controlsBar}>
        <span className={styles.resultsCount}>
          {loading ? (
            'Searching available rides...'
          ) : (
            <>
              Found <strong>{sortedOffers.length} available ride{sortedOffers.length === 1 ? '' : 's'}</strong>
              {originText && destText ? ` along ${originText} ➔ ${destText}` : ''}
            </>
          )}
        </span>

        {sortedOffers.length > 0 && (
          <div className={styles.sortAndFilter}>
            <span style={{ fontSize: '0.85rem', color: '#94A3B8' }}>Sort By:</span>
            <select
              className={styles.sortSelect}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            >
              <option value="match">Smart Match Score</option>
              <option value="price">Lowest Price</option>
              <option value="time">Earliest Departure</option>
              <option value="rating">Highest Rated Provider</option>
            </select>
          </div>
        )}
      </div>

      {/* ─── Results View ─── */}
      {loading ? (
        <div className={styles.skeletonGrid}>
          {[1, 2, 3].map((i) => (
            <div key={i} className={styles.skeletonCard} />
          ))}
        </div>
      ) : sortedOffers.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'rgba(15, 23, 42, 0.5)', borderRadius: '16px', border: '1px dashed rgba(255, 255, 255, 0.1)' }}>
          <Car size={40} color="#3B82F6" style={{ margin: '0 auto 1rem' }} />
          <h2 style={{ color: '#F8FAFC', fontSize: '1.25rem', marginBottom: '0.5rem' }}>
            No Matching Rides Found
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '0.9rem', maxWidth: 460, margin: '0 auto 1.5rem', lineHeight: 1.5 }}>
            No travel offers currently match your selected corridor or criteria. You can post a traveler request and drivers heading your way can accept it!
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/requests/new">
              <Button variant="primary" size="md" leftIcon={<PlusCircle size={16} />}>
                Post a Traveler Request
              </Button>
            </Link>
            <Link href="/offers/new">
              <Button variant="secondary" size="md">
                Offer a Ride on this Route
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className={styles.resultsGrid}>
          {sortedOffers.map((offer) => (
            <OfferCard
              key={offer.id}
              offer={offer}
              onBook={(offerId) => handleOpenBooking(offerId)}
            />
          ))}
        </div>
      )}

      {/* ─── Booking Modal ─── */}
      <Modal
        isOpen={Boolean(bookingOffer)}
        onClose={() => setBookingOffer(null)}
        title="Reserve Seat"
        size="md"
      >
        {bookingOffer && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', color: '#CBD5E1' }}>
            <div style={{ padding: '1rem', background: 'rgba(30, 41, 59, 0.5)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontWeight: 700, color: '#F8FAFC', fontSize: '1.05rem', marginBottom: 4 }}>
                {bookingOffer.origin.name.split(',')[0]} ➔ {bookingOffer.destination.name.split(',')[0]}
              </div>
              <div style={{ fontSize: '0.85rem', color: '#94A3B8' }}>
                Driver: {bookingOffer.provider?.name || 'Verified Driver'} • {bookingOffer.space?.title}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#CBD5E1' }}>
                Number of Seats to Reserve:
              </label>
              <select
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  background: 'rgba(15, 23, 42, 0.8)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  borderRadius: '8px',
                  color: '#F8FAFC',
                }}
                value={reservedSeats}
                onChange={(e) => setReservedSeats(Number(e.target.value))}
              >
                {Array.from(
                  { length: Math.min(bookingOffer.available_capacity, 6) },
                  (_, i) => i + 1
                ).map((num) => (
                  <option key={num} value={num}>
                    {num} Seat{num > 1 ? 's' : ''} (₹{num * bookingOffer.price_per_unit})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <span>Total Amount:</span>
              <strong style={{ color: '#10B981', fontSize: '1.1rem' }}>
                ₹{reservedSeats * bookingOffer.price_per_unit}
              </strong>
            </div>

            <Button
              variant="primary"
              size="lg"
              onClick={handleConfirmBooking}
              isLoading={isBooking}
              style={{ width: '100%' }}
            >
              Confirm Seat Request
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8' }}>Loading search...</div>}>
      <SearchPageContent />
    </Suspense>
  );
}
