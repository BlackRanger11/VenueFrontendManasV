// src/api/types.ts
// Centralized types for media functionality

/**
 * Represents a media file (image or video) for a venue
 * Matches the backend MediaResponseDto
 */
export interface MediaResponse {
  id: string;
  mediaUrl: string;
  mediaType: "IMAGE" | "VIDEO";
  position: number;
  isCover: boolean;
  fileSize: number;
  originalFileName: string;
  uploadedAt: string;
}

/**
 * Request body for updating media
 */
export interface UpdateMediaRequest {
  position: number;
  isCover: boolean;
}

/**
 * Extended media with useful computed properties
 */
export interface MediaWithComputed extends MediaResponse {
  sizeInMB: number;
  uploadedDate: Date;
  isImage: boolean;
  isVideo: boolean;
}

/**
 * Utility function to enrich media with computed properties
 */
export function enrichMedia(media: MediaResponse): MediaWithComputed {
  return {
    ...media,
    sizeInMB: Math.round((media.fileSize / (1024 * 1024)) * 100) / 100,
    uploadedDate: new Date(media.uploadedAt),
    isImage: media.mediaType === "IMAGE",
    isVideo: media.mediaType === "VIDEO",
  };
}

/**
 * Error handling
 */
export class MediaError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode?: number
  ) {
    super(message);
    this.name = "MediaError";
  }
}

/**
 * File upload constraints
 */
export const MEDIA_CONSTRAINTS = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5 MB
  MAX_MEDIA_PER_VENUE: 5,
  MAX_VIDEOS_PER_VENUE: 1,
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/jpg", "image/png", "image/webp"],
  ALLOWED_VIDEO_TYPES: [
    "video/mp4",
    "video/mpeg",
    "video/quicktime",
    "video/x-msvideo",
  ],
  POSITIONS: [1, 2, 3, 4, 5] as const,
} as const;

/**
 * Validation utilities
 */
export const MediaValidation = {
  /**
   * Validate file size
   */
  validateFileSize(
    file: File,
    mediaType?: "IMAGE" | "VIDEO"
  ): { valid: boolean; error?: string } {
    if (file.size > MEDIA_CONSTRAINTS.MAX_FILE_SIZE) {
      return {
        valid: false,
        error: `File size must be less than ${MEDIA_CONSTRAINTS.MAX_FILE_SIZE / (1024 * 1024)} MB`,
      };
    }
    return { valid: true };
  },

  /**
   * Validate file type
   */
  validateFileType(file: File): { valid: boolean; error?: string; type?: "IMAGE" | "VIDEO" } {
    if (MEDIA_CONSTRAINTS.ALLOWED_IMAGE_TYPES.includes(file.type)) {
      return { valid: true, type: "IMAGE" };
    }
    if (MEDIA_CONSTRAINTS.ALLOWED_VIDEO_TYPES.includes(file.type)) {
      return { valid: true, type: "VIDEO" };
    }
    return {
      valid: false,
      error: `Invalid file type. Allowed: JPEG, PNG, WEBP, MP4, MPEG, MOV, AVI`,
    };
  },

  /**
   * Validate cover requirement
   */
  validateCoverRequirement(
    isCover: boolean,
    mediaType: "IMAGE" | "VIDEO"
  ): { valid: boolean; error?: string } {
    if (isCover && mediaType !== "IMAGE") {
      return {
        valid: false,
        error: "Cover media must be an image",
      };
    }
    return { valid: true };
  },

  /**
   * Validate position
   */
  validatePosition(position: number): { valid: boolean; error?: string } {
    if (!MEDIA_CONSTRAINTS.POSITIONS.includes(position as any)) {
      return {
        valid: false,
        error: `Position must be between 1 and 5`,
      };
    }
    return { valid: true };
  },
};
