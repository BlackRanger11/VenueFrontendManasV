import { useEffect, useState } from "react";
import { Trash2, ImageIcon, Video, Upload, Loader, AlertCircle } from "lucide-react";
import mediaApi, { MediaResponse } from "@/api/media";

interface VenueMediaGalleryProps {
  venueId: string;
  isOwner?: boolean;
  onMediaDeleted?: () => void;
}

const VenueMediaGallery = ({
  venueId,
  isOwner = false,
  onMediaDeleted,
}: VenueMediaGalleryProps) => {
  const [media, setMedia] = useState<MediaResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Fetch media on mount
  useEffect(() => {
    loadMedia();
  }, [venueId]);

  const loadMedia = async () => {
    setLoading(true);
    setError(null);
    try {
      const mediaList = await mediaApi.getVenueMedia(venueId);
      setMedia(mediaList);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load media");
      console.error("Error fetching media:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMedia = async (mediaId: string) => {
    if (!isOwner) return;

    setDeletingId(mediaId);
    try {
      await mediaApi.deleteMedia(mediaId);
      setMedia(media.filter((m) => m.id !== mediaId));
      onMediaDeleted?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete media");
      console.error("Error deleting media:", err);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="h-8 w-8 animate-spin text-brand-accent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4">
        <div className="flex items-center gap-2 text-red-700">
          <AlertCircle className="h-5 w-5" />
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  const coverMedia = media.find((m) => m.isCover);
  const otherMedia = media.filter((m) => !m.isCover);

  if (media.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 p-12 text-center">
        <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
        <p className="mt-3 text-gray-600">No media uploaded yet</p>
        {isOwner && (
          <p className="mt-1 text-sm text-gray-500">
            Upload images and videos to showcase your venue
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cover Image */}
      {coverMedia && (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-brand-ink">Cover Image</h3>
            {coverMedia.mediaType === "VIDEO" && (
              <Video className="h-4 w-4 text-gray-500" />
            )}
          </div>
          <div className="relative overflow-hidden rounded-lg bg-gray-100">
            {coverMedia.mediaType === "IMAGE" ? (
              <img
                src={coverMedia.mediaUrl}
                alt="Cover"
                className="h-96 w-full object-cover"
              />
            ) : (
              <video
                src={coverMedia.mediaUrl}
                className="h-96 w-full object-cover"
                controls
              />
            )}
            {isOwner && (
              <button
                onClick={() => handleDeleteMedia(coverMedia.id)}
                disabled={deletingId === coverMedia.id}
                className="absolute right-2 top-2 rounded-lg bg-red-500 p-2 text-white hover:bg-red-600 disabled:opacity-50"
              >
                {deletingId === coverMedia.id ? (
                  <Loader className="h-5 w-5 animate-spin" />
                ) : (
                  <Trash2 className="h-5 w-5" />
                )}
              </button>
            )}
          </div>
          <div className="text-xs text-gray-500">
            {coverMedia.originalFileName} • {(coverMedia.fileSize / (1024 * 1024)).toFixed(2)} MB
          </div>
        </div>
      )}

      {/* Other Media */}
      {otherMedia.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-semibold text-brand-ink">
            Additional Media ({otherMedia.length})
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherMedia.map((med) => (
              <div
                key={med.id}
                className="group relative overflow-hidden rounded-lg bg-gray-100"
              >
                {med.mediaType === "IMAGE" ? (
                  <img
                    src={med.mediaUrl}
                    alt={`Media ${med.position}`}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <video
                    src={med.mediaUrl}
                    className="h-48 w-full object-cover"
                  />
                )}

                {/* Position Badge */}
                <div className="absolute left-2 top-2 rounded bg-black/60 px-2 py-1 text-xs font-semibold text-white">
                  Position {med.position}
                </div>

                {/* Hover Delete Button */}
                {isOwner && (
                  <button
                    onClick={() => handleDeleteMedia(med.id)}
                    disabled={deletingId === med.id}
                    className="absolute right-2 top-2 rounded-lg bg-red-500 p-2 text-white opacity-0 transition-opacity hover:bg-red-600 group-hover:opacity-100 disabled:opacity-50"
                  >
                    {deletingId === med.id ? (
                      <Loader className="h-5 w-5 animate-spin" />
                    ) : (
                      <Trash2 className="h-5 w-5" />
                    )}
                  </button>
                )}

                {/* Media Type Icon */}
                <div className="absolute bottom-2 right-2 rounded-full bg-black/60 p-1.5">
                  {med.mediaType === "VIDEO" ? (
                    <Video className="h-4 w-4 text-white" />
                  ) : (
                    <ImageIcon className="h-4 w-4 text-white" />
                  )}
                </div>

                {/* File Info */}
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/40 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="text-xs text-white">
                    <p className="truncate font-semibold">
                      {med.originalFileName}
                    </p>
                    <p>{(med.fileSize / (1024 * 1024)).toFixed(2)} MB</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default VenueMediaGallery;
