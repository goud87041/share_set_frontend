import apiClient from './client';

/* ─── Types ─────────────────────────────────────────── */

export type SpaceType =
  | 'car'
  | 'van'
  | 'suv'
  | 'bike'
  | 'boat'
  | 'storage'
  | 'delivery';

export type CapacityUnit =
  | 'seats'
  | 'kg'
  | 'liters'
  | 'packages'
  | 'sqft'
  | 'units';

export interface Space {
  id: string;
  user_id: string;
  type: SpaceType;
  title: string;
  make?: string;
  model?: string;
  year?: number;
  plate_number?: string;
  capacity: number;
  capacity_unit: CapacityUnit;
  description?: string;
  is_verified?: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateSpacePayload {
  type: SpaceType;
  title: string;
  make?: string;
  model?: string;
  year?: number;
  plate_number?: string;
  capacity: number;
  capacity_unit: CapacityUnit;
  description?: string;
}

export interface UpdateSpacePayload {
  title?: string;
  make?: string;
  model?: string;
  year?: number;
  plate_number?: string;
  capacity?: number;
  capacity_unit?: CapacityUnit;
  description?: string;
}

/* ─── Spaces API Functions ──────────────────────────── */

/**
 * Get all spaces/vehicles registered by the current user.
 */
export async function getMySpaces(): Promise<Space[]> {
  const { data } = await apiClient.get<Space[]>('/spaces');
  return data;
}

/**
 * Get a specific space by ID.
 */
export async function getSpace(id: string): Promise<Space> {
  const { data } = await apiClient.get<Space>(`/spaces/${id}`);
  return data;
}

/**
 * Register a new space or vehicle.
 */
export async function createSpace(payload: CreateSpacePayload): Promise<Space> {
  const { data } = await apiClient.post<Space>('/spaces', payload);
  return data;
}

/**
 * Update an existing space/vehicle.
 */
export async function updateSpace(id: string, payload: UpdateSpacePayload): Promise<Space> {
  const { data } = await apiClient.patch<Space>(`/spaces/${id}`, payload);
  return data;
}

/**
 * Delete a registered space/vehicle.
 */
export async function deleteSpace(id: string): Promise<void> {
  await apiClient.delete(`/spaces/${id}`);
}
