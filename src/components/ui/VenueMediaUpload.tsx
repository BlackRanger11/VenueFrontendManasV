import { useState, useRef } from "react";
import { Upload, Loader, AlertCircle, CheckCircle2 } from "lucide-react";
import mediaApi from "@/api/media";

interface VenueMediaUploadProps {
  venueId: string;
  onUploadSuccess?: () => void;
}

const VenueMediaUpload = ({ venueId, onUploadSuccess }: VenueMediaUploadProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [position, setPosition] = useState<number>(1);
  const [isCover, setIsCover] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Validate file type
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
      "video/mp4",
      "video/mpeg",
      "video/quicktime",
      "video/x-msvideo",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError(
        "Invalid file type. Allowed types: JPEG, PNG, WEBP for images; MP4, MPEG, MOV, AVI for videos"
      );
      return;
    }

    // Validate file size
    const maxSize = 5 * 1024 * 1024; // 5 MB
    if (selectedFile.size > maxSize) {
      setError("File size must be less than 5 MB");
      return;
    }

    setFile(selectedFile);
    setError(null);
    setSuccess(false);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      setError("Please select a file");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await mediaApi.uploadMedia(venueId, file, position, isCover);
      setSuccess(true);
      setFile(null);
      setPosition(1);
      setIsCover(false);

      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      // Call callback after a brief delay
      setTimeout(() => {
        onUploadSuccess?.();
        setSuccess(false);
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload media");
      console.error("Error uploading media:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleUpload} className="space-y-4 rounded-lg border border-gray-200 p-6">
      <h3 className="font-semibold text-brand-ink">Upload Media</h3>

      {/* File Input */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="cursor-pointer rounded-lg border-2 border-dashed border-gray-300 p-8 text-center hover:border-brand-accent hover:bg-gray-50"
      >
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileSelect}
          accept="image/jpeg,image/jpg,image/png,image/webp,video/mp4,video/mpeg,video/quicktime,video/x-msvideo"
          className="hidden"
        />
        <Upload className="mx-auto h-8 w-8 text-gray-400" />
        <p className="mt-2 font-semibold text-gray-700">
          {file ? file.name : "Click to select a file"}
        </p>
        <p className="mt-1 text-xs text-gray-500">
          Supported: JPG, PNG, WEBP, MP4, MPEG, MOV, AVI (Max 5 MB)
        </p>
      </div>

      {/* Position Selection */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          Position <span className="text-red-500">*</span>
        </label>
        <select
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          disabled={loading}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent disabled:bg-gray-100"
        >
          <option value={1}>Position 1</option>
          <option value={2}>Position 2</option>
          <option value={3}>Position 3</option>
          <option value={4}>Position 4</option>
          <option value={5}>Position 5</option>
        </select>
      </div>

      {/* Cover Checkbox */}
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isCover}
          onChange={(e) => setIsCover(e.target.checked)}
          disabled={loading}
          className="h-4 w-4 rounded border-gray-300"
        />
        <span className="text-sm font-medium text-gray-700">
          Set as cover image
        </span>
      </label>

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
          <p className="text-sm text-green-700">Media uploaded successfully!</p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!file || loading}
        className="w-full rounded-lg bg-brand-accent px-4 py-2 font-semibold text-white hover:bg-brand-accent/90 disabled:opacity-50"
      >
        {loading ? (
          <div className="flex items-center justify-center gap-2">
            <Loader className="h-5 w-5 animate-spin" />
            Uploading...
          </div>
        ) : (
          "Upload Media"
        )}
      </button>
    </form>
  );
};

export default VenueMediaUpload;
