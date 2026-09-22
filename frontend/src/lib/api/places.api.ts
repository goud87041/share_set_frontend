/**
 * Places & Location Suggestions API Service
 *
 * Provides real-time debounced location suggestions with geocoded coordinates,
 * city extraction, and full address formatting using Photon (OpenStreetMap data),
 * with fallback to OpenStreetMap Nominatim and Google Places Autocomplete if available.
 */

export interface PlaceSuggestion {
  id: string;
  name: string;
  description: string;
  city: string;
  state?: string;
  country?: string;
  lat: number;
  lng: number;
  fullAddress: string;
}

const POPULAR_HUBS: PlaceSuggestion[] = [
  {
    id: 'hub_blr_kora',
    name: 'Koramangala',
    description: 'Bengaluru, Karnataka',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    lat: 12.9352,
    lng: 77.6245,
    fullAddress: 'Koramangala, Bengaluru, Karnataka, India',
  },
  {
    id: 'hub_blr_wf',
    name: 'Whitefield',
    description: 'Bengaluru, Karnataka',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    lat: 12.9698,
    lng: 77.75,
    fullAddress: 'Whitefield, Bengaluru, Karnataka, India',
  },
  {
    id: 'hub_blr_ecity',
    name: 'Electronic City',
    description: 'Bengaluru, Karnataka',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    lat: 12.8399,
    lng: 77.677,
    fullAddress: 'Electronic City, Bengaluru, Karnataka, India',
  },
  {
    id: 'hub_mum_bandra',
    name: 'Bandra West',
    description: 'Mumbai, Maharashtra',
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    lat: 19.0596,
    lng: 72.8295,
    fullAddress: 'Bandra West, Mumbai, Maharashtra, India',
  },
  {
    id: 'hub_pune_shiva',
    name: 'Shivaji Nagar',
    description: 'Pune, Maharashtra',
    city: 'Pune',
    state: 'Maharashtra',
    country: 'India',
    lat: 18.5308,
    lng: 73.8475,
    fullAddress: 'Shivaji Nagar, Pune, Maharashtra, India',
  },
  {
    id: 'hub_hyd_hitec',
    name: 'HITEC City',
    description: 'Hyderabad, Telangana',
    city: 'Hyderabad',
    state: 'Telangana',
    country: 'India',
    lat: 17.4435,
    lng: 78.3772,
    fullAddress: 'HITEC City, Hyderabad, Telangana, India',
  },
  {
    id: 'hub_del_cp',
    name: 'Connaught Place',
    description: 'New Delhi, Delhi',
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    lat: 28.6315,
    lng: 77.2167,
    fullAddress: 'Connaught Place, New Delhi, Delhi, India',
  },
  {
    id: 'hub_chn_tnagar',
    name: 'T. Nagar',
    description: 'Chennai, Tamil Nadu',
    city: 'Chennai',
    state: 'Tamil Nadu',
    country: 'India',
    lat: 13.0418,
    lng: 80.2341,
    fullAddress: 'T. Nagar, Chennai, Tamil Nadu, India',
  },
];

export function getPopularHubs(): PlaceSuggestion[] {
  return POPULAR_HUBS;
}

/**
 * Fetch suggestions from Photon API (OpenStreetMap geocoder).
 */
async function fetchFromPhoton(query: string): Promise<PlaceSuggestion[]> {
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=6&lang=en`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('Photon fetch failed');

  const data = await response.json();
  if (!data.features || !Array.isArray(data.features)) return [];

  return data.features.map((f: any, idx: number) => {
    const props = f.properties || {};
    const [lng, lat] = f.geometry?.coordinates || [0, 0];

    const name = props.name || props.street || props.locality || query;
    const city = props.city || props.county || props.district || '';
    const state = props.state || '';
    const country = props.country || '';

    const descParts = [props.street, props.locality, city, state, country].filter(
      (part) => part && part !== name
    );
    const description = descParts.slice(0, 3).join(', ');

    const fullParts = [name, props.street, props.locality, city, state, country].filter(Boolean);
    const fullAddress = Array.from(new Set(fullParts)).join(', ');

    return {
      id: `photon_${props.osm_id || idx}_${lat}_${lng}`,
      name,
      description: description || fullAddress,
      city: city || name,
      state,
      country,
      lat,
      lng,
      fullAddress,
    };
  });
}

/**
 * Fallback to OpenStreetMap Nominatim search.
 */
async function fetchFromNominatim(query: string): Promise<PlaceSuggestion[]> {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
    query
  )}&limit=5&addressdetails=1`;
  const response = await fetch(url, {
    headers: {
      Accept: 'application/json',
    },
  });
  if (!response.ok) throw new Error('Nominatim fetch failed');

  const data = await response.json();
  if (!Array.isArray(data)) return [];

  return data.map((item: any) => {
    const addr = item.address || {};
    const name = addr.road || addr.suburb || addr.neighbourhood || item.name || query;
    const city = addr.city || addr.town || addr.municipality || addr.state_district || '';
    const state = addr.state || '';
    const country = addr.country || '';

    return {
      id: `nom_${item.place_id || item.osm_id}`,
      name,
      description: item.display_name.split(',').slice(1, 4).join(',').trim(),
      city: city || name,
      state,
      country,
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
      fullAddress: item.display_name,
    };
  });
}

/**
 * Main place suggestions fetcher with caching and resilient fallback.
 */
export async function fetchPlaceSuggestions(query: string): Promise<PlaceSuggestion[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) {
    return [];
  }

  // 1. Try Photon first
  try {
    const photonResults = await fetchFromPhoton(trimmed);
    if (photonResults.length > 0) {
      return photonResults;
    }
  } catch {
    // Continue to fallback
  }

  // 2. Fallback to Nominatim
  try {
    const nomResults = await fetchFromNominatim(trimmed);
    if (nomResults.length > 0) {
      return nomResults;
    }
  } catch {
    // Fallback to matching popular hubs locally
  }

  // 3. Fallback to substring matching popular hubs
  const lower = trimmed.toLowerCase();
  return POPULAR_HUBS.filter(
    (h) =>
      h.name.toLowerCase().includes(lower) ||
      h.city.toLowerCase().includes(lower) ||
      h.fullAddress.toLowerCase().includes(lower)
  );
}
