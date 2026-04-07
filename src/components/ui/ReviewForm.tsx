import { useState } from "react";
import { Send, Loader, AlertCircle, CheckCircle2 } from "lucide-react";
import reviewsApi from "@/api/reviews";

interface ReviewFormProps {
  venueId: string;
  onReviewSubmitted?: () => void;
  userName?: string;
}

const ReviewForm = ({ venueId, onReviewSubmitted, userName }: ReviewFormProps) => {
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (comment.trim().length < 3) {
      setError("Comment must be at least 3 characters");
      return;
    }

    if (comment.length > 500) {
      setError("Comment must not exceed 500 characters");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await reviewsApi.createReview(venueId, rating, comment);
      setSuccess(true);
      setComment("");
      setRating(5);

      setTimeout(() => {
        onReviewSubmitted?.();
        setSuccess(false);
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit review");
      console.error("Error submitting review:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl bg-gray-50 p-6 border border-gray-200">
      <div>
        <h3 className="font-semibold text-brand-ink mb-2">Share Your Experience</h3>
        <p className="text-xs text-gray-500">Your feedback helps other guests make informed decisions</p>
      </div>

      {/* Rating Selection */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Rating</label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className={`text-2xl transition-transform transform hover:scale-110 ${
                star <= rating ? "text-yellow-400" : "text-gray-300"
              }`}
              title={`${star} star${star !== 1 ? "s" : ""}`}
            >
              ★
            </button>
          ))}
          <span className="ml-2 text-sm font-semibold text-gray-700">{rating}/5</span>
        </div>
      </div>

      {/* Comment */}
      <div className="space-y-2">
        <label htmlFor="comment" className="block text-sm font-medium text-gray-700">
          Comment <span className="text-red-500">*</span>
        </label>
        <textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your experience... (3-500 characters)"
          maxLength={500}
          rows={4}
          disabled={loading}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent disabled:bg-gray-100"
        />
        <div className="flex justify-between">
          <p className="text-xs text-gray-500">{comment.length}/500 characters</p>
          {comment.length < 3 && comment.length > 0 && (
            <p className="text-xs text-red-500">At least 3 characters required</p>
          )}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex gap-2 rounded-lg border border-red-200 bg-red-50 p-3">
          <AlertCircle className="h-5 w-5 flex-shrink-0 text-red-600" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="flex gap-2 rounded-lg border border-green-200 bg-green-50 p-3">
          <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-green-600" />
          <p className="text-sm text-green-700">Review posted successfully!</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading || comment.length < 3}
        className="w-full rounded-lg bg-brand-accent px-4 py-2 font-semibold text-white hover:bg-brand-accent/90 disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader className="h-5 w-5 animate-spin" />
            Posting...
          </>
        ) : (
          <>
            <Send className="h-5 w-5" />
            Post Review
          </>
        )}
      </button>
    </form>
  );
};

export default ReviewForm;
