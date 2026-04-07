import { useState, useEffect, useRef, type FormEvent } from "react";
import { motion } from "motion/react";
import { Star, MapPin, Users, DoorOpen, Bath, Wifi, ParkingCircle, UtensilsCrossed, Waves, Dumbbell, ChevronRight, Send, Heart, Share2, Info, Check, Loader } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "./navbar";
import venuesApi, { Venue as ApiVenue } from "@/api/venues";
import reviewsApi, { ReviewResponse } from "@/api/reviews";
import { useVenueLikes } from "@/hooks/useVenueLikes";
import VenueMediaGallery from "@/components/ui/VenueMediaGallery";
import ReviewForm from "@/components/ui/ReviewForm";

const VenueDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [showFullDescription, setShowFullDescription] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [venue, setVenue] = useState<any>(null);
    const [reviews, setReviews] = useState<ReviewResponse[]>([]);
    const [reviewsLoading, setReviewsLoading] = useState(false);
    const [showInquiryForm, setShowInquiryForm] = useState(false);
    const [isSubmittingInquiry, setIsSubmittingInquiry] = useState(false);
    const [inquiryMessage, setInquiryMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
    const [inquiryErrors, setInquiryErrors] = useState<Record<string, string>>({});
    const [inquiryForm, setInquiryForm] = useState({
        customerName: "",
        startDate: "",
        numberOfDays: "1",
        peopleCount: "1",
        phoneNumber: "",
        email: "",
    });
    const { isLiked, toggleLike } = useVenueLikes();
    const inquirySectionRef = useRef<HTMLDivElement | null>(null);
    const inquiryNameRef = useRef<HTMLInputElement | null>(null);

    const amenityIconMap: Record<string, any> = {
        "Wi-Fi": Wifi,
        "Wifi": Wifi,
        "Parking": ParkingCircle,
        "Free parking": ParkingCircle,
        "Air conditioning": Waves,
        "Pool": Waves,
        "Gym": Dumbbell,
        "Coffee machine": Bath,
        "Kitchen": UtensilsCrossed,
    };

    const mapAmenity = (name: string) => ({
        name,
        icon: amenityIconMap[name] || Info,
    });

    // Default fallback data
    const defaultVenue = {
        id: id || "1",
        name: "Mirror House Sud",
        title: "Mirror House Sud",
        address: "Bolzano, Trentino-Alto Adige",
        city: "South Tyrol, Italy",
        location: "Bolzano, Trentino-Alto Adige/South Tyrol, Italy",
        price: 1600,
        base_price: 1600,
        rating: 4.82,
        reviewCount: 55,
        guests: 4,
        capacity: 100,
        min_capacity: 100,
        max_capacity: 100,
        rooms: 5,
        lunchPrice: 450,
        description: "Mirror Houses are two small houses immersed in a beautiful scenery of apple orchards just outside, in the wonderful surroundings of the South Tyrolean Dolomites. The Mirror Houses offer a unique opportunity to spend a wonderful holiday surrounded by contemporary architecture of the highest standards in close contact with one of the most evocative landscapes that nature can offer.",
        cateringOptions: ["Premium Catering", "Full Event Catering"],
        paymentOptions: ["No prepayment", "Free cancellation"],
        images: [
            "https://picsum.photos/seed/detail1/1200/1500",
            "https://picsum.photos/seed/detail2/800/600",
            "https://picsum.photos/seed/detail3/800/600",
            "https://picsum.photos/seed/detail4/1200/800",
        ],
        amenities: [
            { name: "Kitchen", icon: UtensilsCrossed },
            { name: "Free parking", icon: ParkingCircle },
            { name: "TV", icon: Info },
            { name: "Air conditioning", icon: Waves },
            { name: "Wi-Fi", icon: Wifi },
            { name: "Pool", icon: Waves },
            { name: "Washer", icon: Info },
            { name: "Hair dryer", icon: Info },
        ],
        venueTypes: ["Banquet Hall"],
        reviews: [
            {
                id: 1,
                user: "Kaveh",
                date: "April 2023",
                avatar: "https://i.pravatar.cc/150?u=kaveh",
                rating: 5,
                comment: "Everything was great. Sabina was very kind and responsive. She always answered us very quick. Check in was very smooth. The building itself is a masterpiece."
            }
        ]
    };

    // Fetch venue by ID on mount
    useEffect(() => {
        if (!id) {
            setVenue(defaultVenue);
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);

        venuesApi
            .getPublishedVenueById(id)
            .then((apiVenue) => {
                console.log("Fetched venue:", apiVenue);
                // Transform API response to match component expectations
                const transformedVenue = {
                    ...apiVenue,
                    title: apiVenue.name,
                    location: `${apiVenue.address}, ${apiVenue.city}`,
                    price: apiVenue.base_price || 0,
                    capacity: apiVenue.max_capacity || 100,
                    cateringOptions: apiVenue.cateringOptions || [],
                    paymentOptions: apiVenue.paymentOptions || [],
                    publishStatus: apiVenue.publishStatus || 'DRAFT',
                    images: [
                        `https://picsum.photos/seed/venue-${id}-1/1200/1500`,
                        `https://picsum.photos/seed/venue-${id}-2/800/600`,
                        `https://picsum.photos/seed/venue-${id}-3/800/600`,
                        `https://picsum.photos/seed/venue-${id}-4/1200/800`,
                    ],
                    amenities: (apiVenue.amenities || []).map(mapAmenity),
                    venueTypes: apiVenue.venueTypes || [],
                    reviews: [
                        {
                            id: 1,
                            user: "Guest",
                            date: "Recently",
                            avatar: "https://i.pravatar.cc/150?u=" + id,
                            rating: 5,
                            comment: "Great venue!"
                        }
                    ]
                };
                setVenue(transformedVenue);
                setLoading(false);

                // Fetch reviews for this venue
                if (id) {
                    loadReviews(id);
                }
            })
            .catch((err) => {
                console.error("Failed to fetch venue:", err);
                setError("Failed to load venue details");
                // Fallback to default data
                setVenue(defaultVenue);
                setLoading(false);
            });
    }, [id]);

    // Function to load reviews
    const loadReviews = async (venueId: string) => {
        setReviewsLoading(true);
        try {
            const reviewsData = await reviewsApi.getVenueReviews(venueId);
            setReviews(reviewsData);
        } catch (err) {
            console.error("Failed to load reviews:", err);
            setReviews([]);
        } finally {
            setReviewsLoading(false);
        }
    };

    const displayVenue = venue || defaultVenue;
    const liked = isLiked(displayVenue.id);

    const scrollToInquiry = () => {
        setShowInquiryForm(true);
        setTimeout(() => {
            inquirySectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
            inquiryNameRef.current?.focus();
        }, 120);
    };

    const handleInquiryFieldChange = (field: keyof typeof inquiryForm, value: string) => {
        setInquiryForm((current) => ({
            ...current,
            [field]: value,
        }));
        setInquiryErrors((current) => {
            if (!current[field]) return current;
            const next = { ...current };
            delete next[field];
            return next;
        });
    };

    const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setInquiryMessage(null);
        setInquiryErrors({});

        const nextErrors: Record<string, string> = {};
        if (!inquiryForm.customerName.trim()) nextErrors.customerName = "Please enter your name.";
        if (!inquiryForm.phoneNumber.trim()) nextErrors.phoneNumber = "Please enter your phone number.";
        if (!inquiryForm.email.trim()) {
            nextErrors.email = "Please enter your email.";
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(inquiryForm.email)) {
                nextErrors.email = "Please enter a valid email address.";
            }
        }
        if (!inquiryForm.startDate) nextErrors.startDate = "Please select a booking start date.";
        if (!inquiryForm.peopleCount || parseInt(inquiryForm.peopleCount, 10) <= 0) {
            nextErrors.peopleCount = "Please enter a valid people count.";
        }
        if (!inquiryForm.numberOfDays || parseInt(inquiryForm.numberOfDays, 10) <= 0) {
            nextErrors.numberOfDays = "Please enter a valid number of days.";
        }

        if (Object.keys(nextErrors).length > 0) {
            setInquiryErrors(nextErrors);
            return;
        }

        setIsSubmittingInquiry(true);

        const emailBody = `Dear Venue.in Booking Team,

I would like to inquire about booking the following venue:

--- VENUE DETAILS ---
Venue Name     : ${displayVenue.title}
Venue ID       : ${id || displayVenue.id}

--- MY DETAILS ---
Full Name      : ${inquiryForm.customerName}
Phone Number   : ${inquiryForm.phoneNumber}
Email Address  : ${inquiryForm.email}

--- BOOKING DETAILS ---
Booking Start Date : ${inquiryForm.startDate}
Number of People   : ${inquiryForm.peopleCount}
Duration (Days)    : ${inquiryForm.numberOfDays}

---

Please get in touch with me at the contact details above.

Warm regards,
${inquiryForm.customerName}
${inquiryForm.email}
${inquiryForm.phoneNumber}`;

        const subject = `Inquiry for ${displayVenue.title}`;
        const encodedTo = encodeURIComponent("bookings@venue.in");
        const encodedSubject = encodeURIComponent(subject);
        const encodedBody = encodeURIComponent(emailBody);

        const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        if (isMobile) {
            const mailtoLink = `mailto:${encodedTo}?subject=${encodedSubject}&body=${encodedBody}`;
            window.location.href = mailtoLink;
        } else {
            const gmailLink = `https://mail.google.com/mail/?view=cm&to=${encodedTo}&su=${encodedSubject}&body=${encodedBody}`;
            window.open(gmailLink, "_blank", "noopener,noreferrer");
        }

        setInquiryMessage({
            type: "success",
            text: "Your email draft is opening with your inquiry details. Please review and send when ready.",
        });

        setInquiryForm((current) => ({
            ...current,
            startDate: "",
            numberOfDays: "1",
            peopleCount: "1",
        }));

        setTimeout(() => {
            setShowInquiryForm(false);
            setIsSubmittingInquiry(false);
        }, 800);
    };

    return (
        <div className="min-h-screen bg-white font-sans text-brand-ink">
            <Navbar />

            {loading && (
                <main className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-24 flex items-center justify-center min-h-screen">
                    <div className="flex flex-col items-center gap-4">
                        <Loader className="w-8 h-8 animate-spin text-brand-accent" />
                        <p className="text-gray-500">Loading venue details...</p>
                    </div>
                </main>
            )}

            {error && (
                <main className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-24">
                    <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
                        <p className="text-red-800 font-bold mb-4">{error}</p>
                        <button
                            onClick={() => navigate('/explore')}
                            className="text-sm font-bold text-brand-accent hover:underline"
                        >
                            Back to Explore
                        </button>
                    </div>
                </main>
            )}

            {!loading && displayVenue && (
            <main className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-24">
                <div className="grid lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24 items-start">

                    {/* Left Column: Content */}
                    <div className="flex flex-col">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 mb-8">
                                <span className="hover:text-brand-accent cursor-pointer transition-colors" onClick={() => navigate('/explore')}>Explore</span>
                                <ChevronRight className="w-3 h-3" />
                                <span className="text-brand-ink">Venue Details</span>
                            </nav>

                            <h1 className="text-5xl md:text-6xl font-display leading-[0.9] tracking-tighter mb-4">
                                {displayVenue.title}
                            </h1>
                            <div className="flex items-center gap-2 mb-4">
                                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                                    displayVenue.publishStatus === 'PUBLISHED' ? 'bg-green-100 text-green-800' :
                                    displayVenue.publishStatus === 'DRAFT' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-gray-100 text-gray-800'
                                }`}>
                                    {displayVenue.publishStatus}
                                </span>
                            </div>
                            <p className="text-sm text-gray-400 mb-8 flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {displayVenue.location}
                            </p>

                            <div className="mb-10">
                                <span className="text-3xl font-bold">₹{(displayVenue.price || displayVenue.base_price || 0).toLocaleString('en-IN')}</span>
                                <span className="text-gray-400 font-medium ml-2">/ person</span>
                            </div>

                            <div className="flex flex-col gap-8 mb-12">
                                {/* Booking Box */}
                                <div className="flex items-center gap-2 p-2 bg-[#F8F4EE] border border-[#E9DCCB] rounded-full w-fit shadow-[0_16px_40px_-28px_rgba(17,24,39,0.45)]">
                                    <div className="px-8 py-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-ink/70">Send Inquiry</div>
                                    <button
                                        type="button"
                                        onClick={scrollToInquiry}
                                        className="w-12 h-12 bg-brand-ink text-white rounded-full flex items-center justify-center hover:bg-brand-accent transition-all duration-300 shadow-lg shadow-brand-ink/10"
                                        aria-expanded={showInquiryForm}
                                        aria-controls="venue-inquiry-form"
                                    >
                                        <Send className="w-4.5 h-4.5" />
                                    </button>
                                </div>

                                {showInquiryForm && (
                                    <motion.div
                                        id="venue-inquiry-form"
                                        ref={inquirySectionRef}
                                        initial={{ opacity: 0, y: 18 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.35 }}
                                        className="rounded-[2rem] border border-[#E7D7C2] bg-[linear-gradient(180deg,#FFFDF9_0%,#F7F1E8_100%)] p-6 sm:p-8 shadow-[0_30px_80px_-48px_rgba(17,24,39,0.45)]"
                                    >
                                        <div className="flex items-start justify-between gap-6 mb-6">
                                            <div>
                                                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-brand-accent mb-3">Booking Inquiry</p>
                                                <h2 className="text-2xl sm:text-3xl font-display leading-tight">Tell us about your venue booking plan</h2>
                                                <p className="text-sm text-gray-500 mt-3 max-w-xl">
                                                    Share your preferred date, booking duration, and contact details. We will send your inquiry to the admin team with the venue information.
                                                </p>
                                            </div>
                                            <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-brand-ink text-white items-center justify-center shadow-lg shadow-brand-ink/10">
                                                <Check className="w-6 h-6" />
                                            </div>
                                        </div>

                                        <form onSubmit={handleInquirySubmit} className="space-y-5">
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <label className="flex flex-col gap-2">
                                                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gray-500">Your Name</span>
                                                    <input
                                                        type="text"
                                                        ref={inquiryNameRef}
                                                        value={inquiryForm.customerName}
                                                        onChange={(event) => handleInquiryFieldChange("customerName", event.target.value)}
                                                        placeholder="Enter your full name"
                                                        required
                                                        className="rounded-2xl border border-[#E5D8C8] bg-white/90 px-4 py-3.5 text-sm outline-none transition-all focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/10"
                                                    />
                                                    {inquiryErrors.customerName && (
                                                        <span className="text-xs text-red-600">{inquiryErrors.customerName}</span>
                                                    )}
                                                </label>
                                                <label className="flex flex-col gap-2">
                                                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gray-500">Phone Number</span>
                                                    <input
                                                        type="tel"
                                                        value={inquiryForm.phoneNumber}
                                                        onChange={(event) => handleInquiryFieldChange("phoneNumber", event.target.value)}
                                                        placeholder="Enter your mobile number"
                                                        required
                                                        className="rounded-2xl border border-[#E5D8C8] bg-white/90 px-4 py-3.5 text-sm outline-none transition-all focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/10"
                                                    />
                                                    {inquiryErrors.phoneNumber && (
                                                        <span className="text-xs text-red-600">{inquiryErrors.phoneNumber}</span>
                                                    )}
                                                </label>
                                            </div>

                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <label className="flex flex-col gap-2">
                                                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gray-500">Email Address</span>
                                                    <input
                                                        type="email"
                                                        value={inquiryForm.email}
                                                        onChange={(event) => handleInquiryFieldChange("email", event.target.value)}
                                                        placeholder="Enter your email address"
                                                        required
                                                        className="rounded-2xl border border-[#E5D8C8] bg-white/90 px-4 py-3.5 text-sm outline-none transition-all focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/10"
                                                    />
                                                    {inquiryErrors.email && (
                                                        <span className="text-xs text-red-600">{inquiryErrors.email}</span>
                                                    )}
                                                </label>
                                                <label className="flex flex-col gap-2">
                                                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gray-500">Booking Start Date</span>
                                                    <input
                                                        type="date"
                                                        value={inquiryForm.startDate}
                                                        onChange={(event) => handleInquiryFieldChange("startDate", event.target.value)}
                                                        min={new Date().toISOString().split("T")[0]}
                                                        required
                                                        className="rounded-2xl border border-[#E5D8C8] bg-white/90 px-4 py-3.5 text-sm outline-none transition-all focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/10"
                                                    />
                                                    {inquiryErrors.startDate && (
                                                        <span className="text-xs text-red-600">{inquiryErrors.startDate}</span>
                                                    )}
                                                </label>
                                            </div>

                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <label className="flex flex-col gap-2">
                                                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gray-500">People Count</span>
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        value={inquiryForm.peopleCount}
                                                        onChange={(event) => handleInquiryFieldChange("peopleCount", event.target.value)}
                                                        placeholder="How many guests"
                                                        required
                                                        className="rounded-2xl border border-[#E5D8C8] bg-white/90 px-4 py-3.5 text-sm outline-none transition-all focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/10"
                                                    />
                                                    {inquiryErrors.peopleCount && (
                                                        <span className="text-xs text-red-600">{inquiryErrors.peopleCount}</span>
                                                    )}
                                                </label>
                                                <label className="flex flex-col gap-2">
                                                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gray-500">How Many Days</span>
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        value={inquiryForm.numberOfDays}
                                                        onChange={(event) => handleInquiryFieldChange("numberOfDays", event.target.value)}
                                                        required
                                                        className="rounded-2xl border border-[#E5D8C8] bg-white/90 px-4 py-3.5 text-sm outline-none transition-all focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/10"
                                                    />
                                                    {inquiryErrors.numberOfDays && (
                                                        <span className="text-xs text-red-600">{inquiryErrors.numberOfDays}</span>
                                                    )}
                                                </label>
                                            </div>

                                            <div className="grid sm:grid-cols-[1fr_auto] gap-4 items-end">
                                                <label className="flex flex-col gap-2">
                                                    <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gray-500">Venue</span>
                                                    <div className="rounded-2xl border border-[#E5D8C8] bg-white/70 px-4 py-3.5 text-sm text-brand-ink">
                                                        {displayVenue.title}
                                                    </div>
                                                </label>
                                                <button
                                                    type="submit"
                                                    disabled={isSubmittingInquiry}
                                                    className="h-[54px] px-8 rounded-2xl bg-brand-ink text-white text-xs font-bold uppercase tracking-[0.22em] hover:bg-brand-accent transition-all duration-300 shadow-lg shadow-brand-ink/15 disabled:opacity-60 disabled:cursor-not-allowed"
                                                >
                                                    {isSubmittingInquiry ? "Sending..." : "Submit Inquiry"}
                                                </button>
                                            </div>

                                            {inquiryMessage && (
                                                <div className={`rounded-2xl px-4 py-3 text-sm ${inquiryMessage.type === "success"
                                                    ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                                                    : "bg-red-50 text-red-700 border border-red-100"
                                                    }`}>
                                                    {inquiryMessage.text}
                                                </div>
                                            )}
                                        </form>
                                    </motion.div>
                                )}

                                {/* Specs */}
                                <div className="flex gap-10">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">
                                            <Users className="w-5 h-5 text-gray-400" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Capacity</p>
                                            <p className="text-sm font-bold">{displayVenue.capacity || displayVenue.max_capacity} People</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">
                                            <DoorOpen className="w-5 h-5 text-gray-400" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Rooms</p>
                                            <p className="text-sm font-bold">{displayVenue.rooms || 'N/A'} Rooms</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center">
                                            <UtensilsCrossed className="w-5 h-5 text-gray-400" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Base Price</p>
                                            <p className="text-sm font-bold">₹{(displayVenue.lunchPrice || displayVenue.base_price || 0).toLocaleString('en-IN')} / person</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Catering and Payment Options */}
                            {(displayVenue.cateringOptions?.length > 0 || displayVenue.paymentOptions?.length > 0) && (
                                <div className="grid grid-cols-2 gap-8 mb-12 py-8 border-y border-gray-100">
                                    {displayVenue.cateringOptions && displayVenue.cateringOptions.length > 0 && (
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Catering options</p>
                                            <div className="space-y-2">
                                                {displayVenue.cateringOptions.map((option: string, idx: number) => (
                                                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Check className="w-4 h-4 text-brand-accent" />
                                                        {option}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    {displayVenue.paymentOptions && displayVenue.paymentOptions.length > 0 && (
                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Payment and booking</p>
                                            <div className="space-y-2">
                                                {displayVenue.paymentOptions.map((option: string, idx: number) => (
                                                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Check className="w-4 h-4 text-brand-accent" />
                                                        {option}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Description */}
                            <div className="mb-12">
                                <p className={`text-base leading-relaxed text-gray-600 ${showFullDescription ? "" : "line-clamp-4"}`}>
                                    {displayVenue.description}
                                </p>
                                <button
                                    onClick={() => setShowFullDescription(!showFullDescription)}
                                    className="mt-4 text-xs font-bold uppercase tracking-widest text-brand-ink border-b border-brand-ink pb-0.5 hover:text-brand-accent hover:border-brand-accent transition-all"
                                >
                                    {showFullDescription ? "Show less" : "Show more"}
                                </button>
                            </div>

                            {/* Venue Types */}
                            {displayVenue.venueTypes && displayVenue.venueTypes.length > 0 && (
                                <div className="mb-10">
                                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Venue type</p>
                                    <div className="flex flex-wrap gap-3">
                                        {displayVenue.venueTypes.map((type: string) => (
                                            <span
                                                key={type}
                                                className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest bg-brand-accent/10 text-brand-accent"
                                            >
                                                {type}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Amenities List */}
                            <div className="mb-16">
                                <div className="grid grid-cols-2 gap-y-4 gap-x-12">
                                    {displayVenue.amenities && displayVenue.amenities.map((item: any, idx: number) => {
                                        const name = typeof item === "string" ? item : item.name;
                                        const Icon = (typeof item === "string" ? Info : item.icon) as any;
                                        return (
                                            <div key={idx} className="flex items-center gap-8 group cursor-default">
                                                <div className="flex items-center gap-1">
                                                    <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-brand-accent transition-colors" />
                                                    <span className="text-sm text-gray-500 group-hover:text-brand-ink transition-colors">
                                                        {name}
                                                    </span>
                                                </div>
                                                {Icon && (
                                                    <Icon className="w-4 h-4 text-gray-300 group-hover:text-brand-accent transition-colors" />
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Media Gallery Section */}
                            {id && (
                                <div className="mb-16">
                                    <h2 className="text-2xl font-bold mb-8">Gallery</h2>
                                    <VenueMediaGallery venueId={id} isOwner={false} />
                                </div>
                            )}

                            {/* Review Summary */}
                            <div className="pt-12 border-t border-gray-100">
                                <div className="flex items-center gap-3 mb-8">
                                    <Star className="w-6 h-6 fill-brand-accent text-brand-accent" />
                                    <span className="text-3xl font-bold">
                                        {reviews.length > 0
                                            ? reviewsApi.calculateAverageRating(reviews)
                                            : displayVenue.rating || 0}
                                    </span>
                                    <span className="text-gray-300 text-3xl">·</span>
                                    <span className="text-xl font-bold">
                                        {reviews.length > 0 ? reviews.length : displayVenue.reviewCount || 0} reviews
                                    </span>
                                </div>

                                {reviewsLoading && (
                                    <div className="flex items-center justify-center py-8">
                                        <Loader className="h-8 w-8 animate-spin text-brand-accent" />
                                    </div>
                                )}

                                {reviews.length > 0 ? (
                                    <div className="space-y-4">
                                        {reviews.map((review) => (
                                            <div key={review.id} className="bg-gray-50/50 rounded-[2rem] p-8">
                                                <div className="flex justify-between items-start mb-6">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center">
                                                            <span className="text-sm font-bold text-brand-accent">
                                                                {review.userName.charAt(0).toUpperCase()}
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-brand-ink">{review.userName}</p>
                                                            <p className="text-xs text-gray-400">
                                                                {reviewsApi.formatReviewDate(review.createdAt)}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-0.5">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className={`w-3 h-3 ${
                                                                    i < review.rating
                                                                        ? "fill-brand-accent text-brand-accent"
                                                                        : "text-gray-200"
                                                                }`}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                                <p className="text-sm text-gray-600 leading-relaxed italic">
                                                    "{review.comment}"
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center">
                                        <p className="text-gray-500 mb-2">No reviews yet</p>
                                        <p className="text-xs text-gray-400">Be the first to share your experience</p>
                                    </div>
                                )}

                                {/* Review Form */}
                                {id && (
                                    <div className="mt-8">
                                        <ReviewForm
                                            venueId={id}
                                            onReviewSubmitted={() => id && loadReviews(id)}
                                        />
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Gallery */}
                    <div className="flex flex-col gap-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="relative group h-[500px] overflow-hidden rounded-[3rem]"
                        >
                            <img
                                src={displayVenue.images && displayVenue.images[0]}
                                alt={displayVenue.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-all duration-500" />

                            <div className="absolute top-8 left-8 flex gap-3">
                                <button
                                    type="button"
                                    className="w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white transition-all shadow-xl"
                                    onClick={() => toggleLike(displayVenue.id)}
                                    aria-label={liked ? "Unlike venue" : "Like venue"}
                                >
                                    <Heart className={`w-5 h-5 ${liked ? "fill-red-500 text-red-500" : "text-brand-ink"}`} />
                                </button>
                                <button className="w-12 h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white transition-all shadow-xl">
                                    <Share2 className="w-5 h-5 text-brand-ink" />
                                </button>
                            </div>
                        </motion.div>

                        <div className="grid grid-cols-2 gap-6">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="aspect-[4/3] rounded-[2rem] overflow-hidden group relative"
                            >
                                <img src={displayVenue.images && displayVenue.images[1]} alt="Interior" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-black/5" />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3 }}
                                className="aspect-[4/3] rounded-[2rem] overflow-hidden group relative"
                            >
                                <img src={displayVenue.images && displayVenue.images[2]} alt="Exterior" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-black/5" />
                            </motion.div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="aspect-[16/9] rounded-[3rem] overflow-hidden group relative"
                        >
                            <img src={displayVenue.images && displayVenue.images[3]} alt="Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <button
                                    onClick={() => navigate(`/venue/${id}/gallery`)}
                                    className="px-8 py-4 bg-white rounded-2xl text-xs font-bold uppercase tracking-widest shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-500"
                                >
                                    View all photos
                                </button>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </main>
            )}
        </div>
    );
};

export default VenueDetail;
