import { request } from "./client";

// Types matching backend ReviewResponseDto
export interface ReviewResponse {
  id: string;
  rating: number;
  comment: string;
  userName: string;
  createdAt: string;
}

// Request types
export interface CreateReviewRequest {
  rating: number;
  comment: string;
}

export interface UpdateReviewRequest {
  rating: number;
  comment: string;
}

/**
 * Get all reviews for a venue (public endpoint)
 * @param venueId - UUID of the venue
 */
export async function getVenueReviews(venueId: string): Promise<ReviewResponse[]> {
  const reviews = await request<ReviewResponse[]>(`/api/v1/venues/${venueId}/reviews`, {
    method: "GET",
  });
  
  // Sort by newest first
  return Array.isArray(reviews)
    ? reviews.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    : [];
}

/**
 * Create a new review for a venue (requires authentication)
 * @param venueId - UUID of the venue
 * @param rating - Rating from 1-5
 * @param comment - Review comment (3-500 characters)
 */
export async function createReview(
  venueId: string,
  rating: number,
  comment: string
): Promise<ReviewResponse> {
  if (rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5");
  }
  if (comment.length < 3 || comment.length > 500) {
    throw new Error("Comment must be between 3 and 500 characters");
  }

  return request<ReviewResponse>(`/api/v1/venues/${venueId}/reviews`, {
    method: "POST",
    body: JSON.stringify({
      rating,
      comment,
    }),
  });
}

/**
 * Update an existing review (owner only)
 * @param reviewId - UUID of the review
 * @param rating - New rating (1-5)
 * @param comment - New comment (3-500 characters)
 */
export async function updateReview(
  reviewId: string,
  rating: number,
  comment: string
): Promise<ReviewResponse> {
  if (rating < 1 || rating > 5) {
    throw new Error("Rating must be between 1 and 5");
  }
  if (comment.length < 3 || comment.length > 500) {
    throw new Error("Comment must be between 3 and 500 characters");
  }

  return request<ReviewResponse>(`/api/v1/reviews/${reviewId}`, {
    method: "PUT",
    body: JSON.stringify({
      rating,
      comment,
    }),
  });
}

/**
 * Delete a review (owner only)
 * @param reviewId - UUID of the review
 */
export async function deleteReview(reviewId: string): Promise<void> {
  return request<void>(`/api/v1/reviews/${reviewId}`, {
    method: "DELETE",
  });
}

/**
 * Helper function to calculate average rating from reviews
 */
export function calculateAverageRating(reviews: ReviewResponse[]): number {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  return Math.round((sum / reviews.length) * 100) / 100;
}

/**
 * Helper function to format review date
 */
export function formatReviewDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const reviewsApi = {
  getVenueReviews,
  createReview,
  updateReview,
  deleteReview,
  calculateAverageRating,
  formatReviewDate,
};

export default reviewsApi;
