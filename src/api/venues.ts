import { request } from "./client";

// types returned by backend
export interface Venue {
  id: string;
  name: string;
  address: string;
  city: string;
  description?: string;
  minCapacity?: number;
  maxCapacity?: number;
  basePrice?: number;
  // keep snake_case for legacy UI usage
  min_capacity?: number;
  max_capacity?: number;
  base_price?: number;
  publishStatus?: string;
  cateringOptions?: string[];
  paymentOptions?: string[];
  amenities?: string[];
  venueTypes?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateVenuePayload {
  name: string;
  address: string;
  city: string;
  description?: string;
  minCapacity: number;
  maxCapacity: number;
  basePrice: number;
  publishStatus: string;
  role: string;
  /**
   * Optional fields supported by some backend versions.
   * These let us separate review/approval from public visibility.
   */
  approvalStatus?: string;
  isPublished?: boolean;
  published?: boolean;
  cateringOptions?: string[];
  paymentOptions?: string[];
  amenities?: string[];
  venueTypes?: string[];
}

type RawVenue = Record<string, any>;

const toNumber = (value: unknown): number | undefined => {
  if (value === null || value === undefined || value === "") return undefined;
  const num = Number(value);
  return Number.isFinite(num) ? num : undefined;
};

const normalizeVenue = (venue: RawVenue): Venue => {
  const minCapacity = toNumber(venue.minCapacity ?? venue.min_capacity);
  const maxCapacity = toNumber(venue.maxCapacity ?? venue.max_capacity);
  const basePrice = toNumber(venue.basePrice ?? venue.base_price);

  return {
    ...(venue as Venue),
    minCapacity,
    maxCapacity,
    basePrice,
    min_capacity: venue.min_capacity ?? minCapacity,
    max_capacity: venue.max_capacity ?? maxCapacity,
    base_price: venue.base_price ?? basePrice,
  };
};

// Create a new venue for the currently authenticated user
export async function createVenue(body: CreateVenuePayload): Promise<Venue> {
  const created = await request<RawVenue>("/api/v1/venues/create", {
    method: "POST",
    body: JSON.stringify(body),
  });
  return normalizeVenue(created);
}

// Update a venue (admin/owner depending on backend policy).
// Some backends expose PATCH /api/v1/venues/:id for status changes.
export async function updateVenue(
  venueId: string,
  body: Partial<CreateVenuePayload> & { publishStatus?: string; approvalStatus?: string }
): Promise<Venue> {
  const updated = await request<RawVenue>(`/api/v1/venues/${venueId}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });
  return normalizeVenue(updated);
}

// List venues with optional server-side status filter.
export async function listVenues(params?: { publishStatus?: string }): Promise<Venue[]> {
  const query = params?.publishStatus
    ? `?publishStatus=${encodeURIComponent(params.publishStatus)}`
    : "";

  const response = await request<any>(`/api/v1/venues${query}`, {
    method: "GET",
  });

  if (response && Array.isArray(response.content)) {
    return response.content.map(normalizeVenue);
  }

  if (Array.isArray(response)) {
    return response.map(normalizeVenue);
  }

  return [];
}

// List venues owned by the current user. Backend returns a Spring Data Page object.
// Extract the `content` array which contains the actual venue list.
export async function listMyVenues(): Promise<Venue[]> {
  try {
    const response = await request<any>("/api/v1/venues", {
      method: "GET",
    });
    console.log("listMyVenues response:", response);
    
    // Handle Spring Data Page response structure
    if (response && Array.isArray(response.content)) {
      return response.content.map(normalizeVenue);
    }
    
    // Fallback: if response is directly an array
    if (Array.isArray(response)) {
      return response.map(normalizeVenue);
    }
    
    return [];
  } catch (error) {
    console.error("Error fetching venues:", error);
    throw error;
  }
}

// Get a single venue by ID
export async function getVenueById(venueId: string): Promise<Venue> {
  const venue = await request<RawVenue>(`/api/v1/venues/${venueId}`, {
    method: "GET",
  });
  return normalizeVenue(venue);
}

// List all published venues (publicly accessible, no auth required)
export async function listPublishedVenues(): Promise<Venue[]> {
  try {
    const response = await request<any>("/api/v1/published-venues", {
      method: "GET",
    });
    console.log("listPublishedVenues response:", response);
    
    // Handle Spring Data Page response structure
    if (response && Array.isArray(response.content)) {
      return response.content.map(normalizeVenue);
    }
    
    // Fallback: if response is directly an array
    if (Array.isArray(response)) {
      return response.map(normalizeVenue);
    }
    
    return [];
  } catch (error) {
    console.error("Error fetching published venues:", error);
    throw error;
  }
}

// Get a single published venue by ID (publicly accessible)
export async function getPublishedVenueById(venueId: string): Promise<Venue> {
  const venue = await request<RawVenue>(`/api/v1/published-venues/${venueId}`, {
    method: "GET",
  });
  return normalizeVenue(venue);
}

// Upload images for a venue (call this after creating the venue)
export async function uploadVenueImages(
  venueId: string,
  files: File[]
): Promise<void> {
  const formData = new FormData();
  files.forEach((file) => formData.append("images", file));
  
  try {
    await request<void>(`/api/v1/venues/${venueId}/images`, {
      method: "POST",
      body: formData,
    });
  } catch (error) {
    console.warn("Image upload not yet supported by backend", error);
    // Don't throw - this is optional
  }
}

const venuesApi = {
  createVenue,
  updateVenue,
  listVenues,
  listMyVenues,
  listPublishedVenues,
  getVenueById,
  getPublishedVenueById,
  uploadVenueImages,
};

export default venuesApi;
