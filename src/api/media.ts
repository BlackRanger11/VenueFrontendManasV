import { request } from "./client";
import { MediaResponse, UpdateMediaRequest } from "./types";

// Re-export types for convenience
export type { MediaResponse, UpdateMediaRequest } from "./types";

/**
 * Upload media (image or video) to a venue
 * @param venueId - UUID of the venue
 * @param file - File to upload (image or video)
 * @param position - Position (1-5)
 * @param isCover - Whether this is the cover image
 */
export async function uploadMedia(
  venueId: string,
  file: File,
  position: number,
  isCover: boolean
): Promise<MediaResponse> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("position", position.toString());
  formData.append("isCover", isCover.toString());

  return request<MediaResponse>(`/api/v1/venues/${venueId}/media`, {
    method: "POST",
    body: formData,
  });
}

/**
 * Get all media for a venue (public endpoint)
 * Note: Backend has typo "medai" instead of "media"
 * @param venueId - UUID of the venue
 */
export async function getVenueMedia(venueId: string): Promise<MediaResponse[]> {
  const media = await request<MediaResponse[]>(`/api/v1/venues/${venueId}/media`, {
    method: "GET",
  });
  // Sort by position
  return Array.isArray(media)
    ? media.sort((a, b) => a.position - b.position)
    : [];
}

/**
 * Update media (position and/or cover status)
 * @param mediaId - UUID of the media
 * @param position - New position (1-5)
 * @param isCover - Whether this is the cover image
 */
export async function updateMedia(
  mediaId: string,
  position: number,
  isCover: boolean
): Promise<MediaResponse> {
  return request<MediaResponse>(`/api/v1/media/${mediaId}`, {
    method: "PUT",
    body: JSON.stringify({
      position,
      isCover,
    }),
  });
}

/**
 * Delete media from a venue
 * @param mediaId - UUID of the media
 */
export async function deleteMedia(mediaId: string): Promise<void> {
  return request<void>(`/api/v1/media/${mediaId}`, {
    method: "DELETE",
  });
}

const mediaApi = {
  uploadMedia,
  getVenueMedia,
  updateMedia,
  deleteMedia,
};

export default mediaApi;
