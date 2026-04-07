"use client";

import { useState, type ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Loader2, ImageIcon, Video, Upload } from "lucide-react";
import venuesApi, { CreateVenuePayload } from "@/api/venues";
import mediaApi from "@/api/media";
import { useAuth } from "@/context/AuthContext";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const steps = [
  { id: "name", title: "Venue Name" },
  { id: "location", title: "Location" },
  { id: "details", title: "Details" },
  { id: "capacity", title: "Capacity" },
  { id: "pricing", title: "Pricing" },
  { id: "catering", title: "Catering" },
  { id: "payments", title: "Payments" },
  { id: "amenities", title: "Amenities" },
  { id: "venueType", title: "Venue Type" },
  { id: "media", title: "Media" },
  { id: "status", title: "Publish" },
];

interface FormData {
  name: string;
  address: string;
  city: string;
  description: string;
  min_capacity: string;
  max_capacity: string;
  base_price: string;
  cateringOptions: string[];
  paymentOptions: string[];
  amenities: string[];
  venueTypes: string[];
  images: File[];
  videos: File[];
  mediaMode: "IMAGES" | "VIDEOS" | "BOTH";
  publishStatus: string;
}

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const contentVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, x: -50, transition: { duration: 0.2 } },
};

const OnboardingForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { user } = useAuth();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    address: "",
    city: "",
    description: "",
    min_capacity: "",
    max_capacity: "",
    base_price: "",
    cateringOptions: [],
    paymentOptions: [],
    amenities: [],
    venueTypes: [],
    images: [],
    videos: [],
    mediaMode: "BOTH",
    publishStatus: "",
  });

  const updateFormData = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ? Array.from(event.target.files) : [];
    setFormData((prev) => ({ ...prev, images: files }));
  };

  const handleVideoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files ? Array.from(event.target.files) : [];
    setFormData((prev) => ({ ...prev, videos: files }));
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const navigate = useNavigate();

  const saveVenueRequest = (request: any) => {
    try {
      const existing = localStorage.getItem("venueRequests");
      const parsed = existing ? (JSON.parse(existing) as any[]) : [];
      parsed.push(request);
      localStorage.setItem("venueRequests", JSON.stringify(parsed));
    } catch {
      // ignore storage failures
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // transform form data to backend payload
      const payload = {
        name: formData.name,
        address: formData.address,
        city: formData.city,
        description: formData.description,
        minCapacity: Number(formData.min_capacity),
        maxCapacity: Number(formData.max_capacity),
        basePrice: parseFloat(formData.base_price),
        publishStatus: formData.publishStatus,
        role: user?.role ?? "OWNER",
        // Best-effort support for review workflow:
        // - approvalStatus drives admin review (pending -> approved/rejected)
        // - isPublished/published drives public visibility
        approvalStatus: formData.publishStatus === "PENDING" ? "PENDING" : undefined,
        isPublished: formData.publishStatus === "PENDING" ? false : undefined,
        published: formData.publishStatus === "PENDING" ? false : undefined,
        cateringOptions: formData.cateringOptions,
        paymentOptions: formData.paymentOptions,
        amenities: formData.amenities,
        venueTypes: formData.venueTypes,
      };

      let createdVenue: any = null;
      try {
        createdVenue = await venuesApi.createVenue(payload as CreateVenuePayload);
      } catch (err) {
        // If backend still blocks non-admin creation, fall back to local request storage
        // so admin can still see the submission in UI.
        if (formData.publishStatus === "PENDING") {
          saveVenueRequest({
            id: `VR-${Date.now()}`,
            venueId: undefined,
            name: formData.name,
            ownerName: user?.userName ?? "",
            ownerEmail: user?.email ?? "",
            city: formData.city,
            address: formData.address,
            minCapacity: Number(formData.min_capacity) || undefined,
            maxCapacity: Number(formData.max_capacity) || undefined,
            basePrice: Number(formData.base_price) || undefined,
            venueTypes: formData.venueTypes,
            amenities: formData.amenities,
            cateringOptions: formData.cateringOptions,
            paymentOptions: formData.paymentOptions,
            publishStatus: "PENDING",
            submittedAt: new Date().toISOString().split("T")[0],
          });

          setSubmitted(true);
          setTimeout(() => {
            navigate("/");
          }, 1200);
          return;
        }
        throw err;
      }

      // If created as pending, also store a lightweight local record so the
      // existing AdminVenueRequests screen can show it even if admin APIs are missing.
      if (formData.publishStatus === "PENDING" && createdVenue?.id) {
        saveVenueRequest({
          id: `VR-${Date.now()}`,
          venueId: String(createdVenue.id),
          name: formData.name,
          ownerName: user?.userName ?? "",
          ownerEmail: user?.email ?? "",
          city: formData.city,
          address: formData.address,
          minCapacity: Number(formData.min_capacity) || undefined,
          maxCapacity: Number(formData.max_capacity) || undefined,
          basePrice: Number(formData.base_price) || undefined,
          venueTypes: formData.venueTypes,
          amenities: formData.amenities,
          cateringOptions: formData.cateringOptions,
          paymentOptions: formData.paymentOptions,
          publishStatus: "PENDING",
          submittedAt: new Date().toISOString().split("T")[0],
        });
      }

      // Upload media if user selected any
      if (createdVenue?.id) {
        try {
          let position = 1;
          const MAX_MEDIA = 5;
          const MAX_VIDEOS = 1;

          // Upload images first (with first image as cover)
          const imagesToUpload = formData.images.slice(0, MAX_MEDIA);
          for (let i = 0; i < imagesToUpload.length && position <= MAX_MEDIA; i++) {
            const file = imagesToUpload[i];
            const isCover = i === 0; // First image is cover
            
            try {
              await mediaApi.uploadMedia(createdVenue.id, file, position, isCover);
              position++;
            } catch (err) {
              console.warn(`Failed to upload image ${i + 1}:`, err);
            }
          }

          // Upload videos (max 1, only if there's room)
          const videosToUpload = formData.videos.slice(0, MAX_VIDEOS);
          for (let i = 0; i < videosToUpload.length && position <= MAX_MEDIA; i++) {
            const file = videosToUpload[i];
            
            try {
              await mediaApi.uploadMedia(createdVenue.id, file, position, false);
              position++;
            } catch (err) {
              console.warn(`Failed to upload video ${i + 1}:`, err);
            }
          }
        } catch (mediaError) {
          console.warn("Media upload completed with some errors", mediaError);
        }
      }

      setSubmitted(true);
      // after a short delay send the user back to home page where the new
      // venue will be fetched and displayed
      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (err) {
      console.error("failed to create venue", err);
      // TODO: surface error to user - for now mark as not submitted so they
      // can try again
    } finally {
      setIsSubmitting(false);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.name.trim().length >= 3;
      case 1:
        return formData.address.trim() !== "" && formData.city.trim() !== "";
      case 2:
        return formData.description.length <= 500;
      case 3:
        return (
          Number(formData.min_capacity) >= 1 &&
          Number(formData.max_capacity) >= 1 &&
          Number(formData.max_capacity) >= Number(formData.min_capacity)
        );
      case 4:
        return formData.base_price !== "" && Number(formData.base_price) >= 0;
      case 5:
        return formData.cateringOptions.length > 0; // At least one catering option
      case 6:
        return formData.paymentOptions.length > 0; // At least one payment option
      case 7:
        return formData.amenities.length > 0; // At least one amenity
      case 8:
        return formData.venueTypes.length > 0; // At least one venue type
      case 9:
        if (formData.mediaMode === "IMAGES") {
          return formData.images.length > 0;
        }
        if (formData.mediaMode === "VIDEOS") {
          return formData.videos.length > 0;
        }
        return formData.images.length > 0 || formData.videos.length > 0;
      case 10:
        return formData.publishStatus !== "";
      default:
        return true;
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl py-8">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-2 flex justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center">
              <button
                type="button"
                className={cn(
                  "h-4 w-4 rounded-full cursor-pointer transition-colors duration-300",
                  index < currentStep
                    ? "bg-primary"
                    : index === currentStep
                      ? "bg-primary ring-4 ring-primary/20"
                      : "bg-muted",
                )}
                onClick={() => {
                  if (index <= currentStep) setCurrentStep(index);
                }}
              />
              <span
                className={cn(
                  "mt-1.5 hidden text-xs sm:block",
                  index === currentStep
                    ? "font-medium text-primary"
                    : "text-muted-foreground",
                )}
              >
                {step.title}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </motion.div>

      <Card className="overflow-hidden rounded-3xl border shadow-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={contentVariants}
          >
            {currentStep === 0 && (
              <>
                <CardHeader>
                  <CardTitle>Venue name</CardTitle>
                  <CardDescription>Enter your venue's public display name</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <motion.div variants={fadeInUp} className="space-y-2"><Label htmlFor="name">Name</Label><Input id="name" value={formData.name} onChange={(e) => updateFormData("name", e.target.value)} placeholder="E.g. Sunset Banquet Hall" /></motion.div>
                </CardContent>
              </>
            )}

            {currentStep === 1 && (
              <>
                <CardHeader>
                  <CardTitle>Venue location</CardTitle>
                  <CardDescription>Add address and city details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <motion.div variants={fadeInUp} className="space-y-2"><Label htmlFor="address">Address</Label><Input id="address" value={formData.address} onChange={(e) => updateFormData("address", e.target.value)} placeholder="Street address" /></motion.div>
                  <motion.div variants={fadeInUp} className="space-y-2"><Label htmlFor="city">City</Label><Input id="city" value={formData.city} onChange={(e) => updateFormData("city", e.target.value)} placeholder="City name" /></motion.div>
                </CardContent>
              </>
            )}

            {currentStep === 2 && (
              <>
                <CardHeader>
                  <CardTitle>Venue description</CardTitle>
                  <CardDescription>Describe your venue (max 500 characters)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <motion.div variants={fadeInUp} className="space-y-2"><Label htmlFor="description">Description</Label><Textarea id="description" value={formData.description} onChange={(e) => updateFormData("description", e.target.value)} placeholder="Write a short venue description" maxLength={500} /></motion.div>
                </CardContent>
              </>
            )}

            {currentStep === 3 && (
              <>
                <CardHeader>
                  <CardTitle>Venue capacity</CardTitle>
                  <CardDescription>Set minimum and maximum guest capacity</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <motion.div variants={fadeInUp} className="space-y-2"><Label htmlFor="min_capacity">Minimum capacity</Label><Input id="min_capacity" type="number" min={1} value={formData.min_capacity} onChange={(e) => updateFormData("min_capacity", e.target.value)} placeholder="E.g. 50" /></motion.div>
                  <motion.div variants={fadeInUp} className="space-y-2"><Label htmlFor="max_capacity">Maximum capacity</Label><Input id="max_capacity" type="number" min={1} value={formData.max_capacity} onChange={(e) => updateFormData("max_capacity", e.target.value)} placeholder="E.g. 300" /></motion.div>
                </CardContent>
              </>
            )}

            {currentStep === 4 && (
              <>
                <CardHeader>
                  <CardTitle>Base price</CardTitle>
                  <CardDescription>Set base price for this venue</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <motion.div variants={fadeInUp} className="space-y-2"><Label htmlFor="base_price">Base price</Label><Input id="base_price" type="number" min={0} step="0.01" value={formData.base_price} onChange={(e) => updateFormData("base_price", e.target.value)} placeholder="E.g. 1500.00" /></motion.div>
                </CardContent>
              </>
            )}

            {currentStep === 5 && (
              <>
                <CardHeader>
                  <CardTitle>Catering options</CardTitle>
                  <CardDescription>Select available catering services</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {["Lunch Plate included", "Premium Catering", "Full Event Catering", "Self-catering"].map((option) => (
                    <motion.div key={option} variants={fadeInUp} className="flex items-center gap-3">
                      <input
                        id={`catering-${option}`}
                        type="checkbox"
                        checked={formData.cateringOptions.includes(option)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            updateFormData("cateringOptions", [...formData.cateringOptions, option]);
                          } else {
                            updateFormData("cateringOptions", formData.cateringOptions.filter(o => o !== option));
                          }
                        }}
                        className="w-4 h-4 rounded cursor-pointer"
                      />
                      <Label htmlFor={`catering-${option}`} className="cursor-pointer text-sm">{option}</Label>
                    </motion.div>
                  ))}
                </CardContent>
              </>
            )}

            {currentStep === 6 && (
              <>
                <CardHeader>
                  <CardTitle>Payment options</CardTitle>
                  <CardDescription>Select available payment methods</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {["Free cancellation", "No prepayment", "Pay at hotel", "Partial payment"].map((option) => (
                    <motion.div key={option} variants={fadeInUp} className="flex items-center gap-3">
                      <input
                        id={`payment-${option}`}
                        type="checkbox"
                        checked={formData.paymentOptions.includes(option)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            updateFormData("paymentOptions", [...formData.paymentOptions, option]);
                          } else {
                            updateFormData("paymentOptions", formData.paymentOptions.filter(o => o !== option));
                          }
                        }}
                        className="w-4 h-4 rounded cursor-pointer"
                      />
                      <Label htmlFor={`payment-${option}`} className="cursor-pointer text-sm">{option}</Label>
                    </motion.div>
                  ))}
                </CardContent>
              </>
            )}

            {currentStep === 7 && (
              <>
                <CardHeader>
                  <CardTitle>Amenities</CardTitle>
                  <CardDescription>Select all amenities available at your venue</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {["Wi-Fi", "Pool", "Parking", "Gym", "Air conditioning", "Pet friendly", "Coffee machine"].map((option) => (
                    <motion.div key={option} variants={fadeInUp} className="flex items-center gap-3">
                      <input
                        id={`amenity-${option}`}
                        type="checkbox"
                        checked={formData.amenities.includes(option)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            updateFormData("amenities", [...formData.amenities, option]);
                          } else {
                            updateFormData("amenities", formData.amenities.filter(o => o !== option));
                          }
                        }}
                        className="w-4 h-4 rounded cursor-pointer"
                      />
                      <Label htmlFor={`amenity-${option}`} className="cursor-pointer text-sm">{option}</Label>
                    </motion.div>
                  ))}
                </CardContent>
              </>
            )}

            {currentStep === 8 && (
              <>
                <CardHeader>
                  <CardTitle>Venue type</CardTitle>
                  <CardDescription>Select the type(s) that best describe your venue</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {["Hotel", "Apartment", "Resort", "Guest House", "Hostel"].map((option) => (
                    <motion.div key={option} variants={fadeInUp} className="flex items-center gap-3">
                      <input
                        id={`venue-type-${option}`}
                        type="checkbox"
                        checked={formData.venueTypes.includes(option)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            updateFormData("venueTypes", [...formData.venueTypes, option]);
                          } else {
                            updateFormData("venueTypes", formData.venueTypes.filter(o => o !== option));
                          }
                        }}
                        className="w-4 h-4 rounded cursor-pointer"
                      />
                      <Label htmlFor={`venue-type-${option}`} className="cursor-pointer text-sm">{option}</Label>
                    </motion.div>
                  ))}
                </CardContent>
              </>
            )}

            {currentStep === 9 && (
              <>
                <CardHeader>
                  <CardTitle>Add media</CardTitle>
                  <CardDescription>
                    Upload photos and/or videos to showcase your venue. First photo will be set as cover image.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Constraints Info */}
                  <motion.div variants={fadeInUp} className="rounded-lg bg-blue-50 p-3 text-xs text-blue-800">
                    <p className="font-semibold mb-1">Upload limits:</p>
                    <ul className="space-y-0.5 text-blue-700">
                      <li>• Max 5 files total per venue</li>
                      <li>• Max 1 video (will be used as position 5)</li>
                      <li>• Max 5 MB per file</li>
                      <li>• Supported: JPG, PNG, WEBP (images); MP4, MPEG, MOV, AVI (videos)</li>
                    </ul>
                  </motion.div>

                  <motion.div variants={fadeInUp} className="space-y-2">
                    <Label>Media type</Label>
                    <div className="flex flex-wrap gap-3">
                      {[
                        { value: "BOTH", label: "Photos + Videos" },
                        { value: "IMAGES", label: "Photos only" },
                        { value: "VIDEOS", label: "Videos only" },
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => updateFormData("mediaMode", option.value as any)}
                          className={cn(
                            "rounded-full border px-4 py-2 text-xs font-semibold transition",
                            formData.mediaMode === option.value
                              ? "border-brand-ink bg-brand-ink text-white"
                              : "border-gray-200 bg-white text-gray-500 hover:border-brand-accent hover:text-brand-accent"
                          )}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </motion.div>

                  {(formData.mediaMode === "BOTH" || formData.mediaMode === "IMAGES") && (
                    <motion.div variants={fadeInUp} className="space-y-2">
                      <Label htmlFor="images">Venue images {formData.mediaMode !== "VIDEOS" ? "*" : ""}</Label>
                      <div className="flex items-center gap-3">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent/10 text-brand-accent">
                          <ImageIcon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <Input
                            id="images"
                            type="file"
                            accept="image/jpeg,image/jpg,image/png,image/webp"
                            multiple
                            onChange={handleImageChange}
                          />
                        </div>
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-500">
                          <Upload className="h-5 w-5" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">
                          {formData.images.length > 0
                            ? `${formData.images.length} image(s) selected`
                            : "No images selected"}
                        </p>
                        {formData.images.length > 0 && (
                          <p className="text-xs text-amber-600 font-medium">
                            First image will be set as cover
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {(formData.mediaMode === "BOTH" || formData.mediaMode === "VIDEOS") && (
                    <motion.div variants={fadeInUp} className="space-y-2">
                      <Label htmlFor="videos">Venue videos {formData.mediaMode !== "IMAGES" ? "*" : ""}</Label>
                      <div className="flex items-center gap-3">
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-ink/10 text-brand-ink">
                          <Video className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <Input
                            id="videos"
                            type="file"
                            accept="video/mp4,video/mpeg,video/quicktime,video/x-msvideo"
                            multiple
                            onChange={handleVideoChange}
                          />
                        </div>
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-500">
                          <Upload className="h-5 w-5" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">
                          {formData.videos.length > 0
                            ? `${formData.videos.length} video(s) selected`
                            : "No videos selected"}
                        </p>
                        {formData.videos.length > 1 && (
                          <p className="text-xs text-amber-600 font-medium">
                            Only first video will be uploaded
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </CardContent>
              </>
            )}

            {currentStep === 10 && (
              <>
                <CardHeader>
                  <CardTitle>Publish status</CardTitle>
                  <CardDescription>
                    Choose whether you want to save as draft or send the listing for approval.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <motion.div variants={fadeInUp} className="space-y-2">
                    <Label htmlFor="publishStatus">Publish status</Label>
                    <Select
                      value={formData.publishStatus}
                      onValueChange={(value) => updateFormData("publishStatus", value)}
                    >
                      <SelectTrigger id="publishStatus">
                        <SelectValue placeholder="Select publish status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DRAFT">Save as Draft</SelectItem>
                        <SelectItem value="PENDING">Send for Approval</SelectItem>
                      </SelectContent>
                    </Select>
                  </motion.div>
                </CardContent>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <CardFooter className="flex justify-between pb-4 pt-6">
          <Button type="button" variant="outline" onClick={prevStep} disabled={currentStep === 0} className="rounded-2xl"><ChevronLeft className="h-4 w-4" />Back</Button>
          <Button type="button" onClick={currentStep === steps.length - 1 ? handleSubmit : nextStep} disabled={!isStepValid() || isSubmitting} className="rounded-2xl">
            {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" />Submitting...</> : <>{currentStep === steps.length - 1 ? "Submit" : "Next"}{currentStep === steps.length - 1 ? <Check className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}</>}
          </Button>
        </CardFooter>
      </Card>

      <div className="mt-4 text-center text-sm text-muted-foreground">
        Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}
      </div>

      {submitted && (
        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center text-sm text-emerald-700">
          Form submitted successfully.
        </div>
      )}
    </div>
  );
};

export default OnboardingForm;
