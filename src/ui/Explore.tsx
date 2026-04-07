import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlidersHorizontal, ChevronDown, Heart, Search, Map, Filter, Star, Check } from "lucide-react";
import SearchBar from "./SearchBar";
import VenueCard from "./VenueCard";
import Navbar from "./navbar";
import venuesApi from "@/api/venues";

const Explore = () => {
    // venues that back the UI; start with dummy list but replace once the
    // server responds
    const [initialVenues, setInitialVenues] = useState<any[]>([]);

    // fetch backend list on mount (published venues for all users)
    useEffect(() => {
        venuesApi.listPublishedVenues()
            .then((list) => {
                console.log("Explore: received published venues from backend", list);
                if (list.length) {
                    setInitialVenues(
                        list.map((v, idx) => ({
                            id: v.id,
                            title: v.name,
                            location: `${v.address}, ${v.city}`,
                            price: v.base_price ?? v.basePrice ?? 0,
                            rating: 0,
                            image: "https://picsum.photos/seed/venue" + idx + "/1200/800",
                            stars: 0,
                            amenities: v.amenities || [],
                            meals: v.cateringOptions || [],
                            payments: v.paymentOptions || [],
                            venueTypes: v.venueTypes || [],
                            accommodationType: (v.venueTypes && v.venueTypes[0]) || "",
                            region: "",
                            network: "",
                        })),
                    );
                } else {
                    console.log("Explore: no published venues from backend, using defaults");
                    // if server returned empty, keep some defaults so page isn't
                    // completely blank
                    setInitialVenues([
                        { id: 1, title: "Golden Apartments Warsaw", location: "Złota 65, Wola, 00-800 Warsaw, PL", price: 748, rating: 4.9, image: "https://picsum.photos/seed/v1/1200/800", stars: 5, amenities: ["Wi-Fi", "Parking"], meals: ["Lunch Plate included"], payments: ["Free cancellation"], accommodationType: "Apartment", region: "Wola", network: "Independent" },
                        { id: 2, title: "Sofitel Warsaw Victoria", location: "ul. Królewska 11, 00-065, Warsaw, PL", price: 786, rating: 5.0, image: "https://picsum.photos/seed/v2/1200/800", stars: 5, amenities: ["Pool", "Wi-Fi"], meals: ["Premium Catering"], payments: ["No prepayment"], accommodationType: "Hotel", region: "Warsaw City Center", network: "Sofitel" },
                        { id: 3, title: "Budget Stay Warsaw", location: "Wola, Warsaw, PL", price: 350, rating: 4.2, image: "https://picsum.photos/seed/v3/1200/800", stars: 3, amenities: ["Coffee machine"], meals: ["Self-catering"], payments: ["Pay at hotel"], accommodationType: "Hostel", region: "Wola", network: "Independent" },
                    ]);
                }
            })
            .catch((err) => {
                console.error("failed to load published venues", err);
                console.log("Explore: API error, using defaults");
                // Provide defaults on error
                setInitialVenues([
                    { id: 1, title: "Golden Apartments Warsaw", location: "Złota 65, Wola, 00-800 Warsaw, PL", price: 748, rating: 4.9, image: "https://picsum.photos/seed/v1/1200/800", stars: 5, amenities: ["Wi-Fi", "Parking"], meals: ["Lunch Plate included"], payments: ["Free cancellation"], accommodationType: "Apartment", region: "Wola", network: "Independent" },
                    { id: 2, title: "Sofitel Warsaw Victoria", location: "ul. Królewska 11, 00-065, Warsaw, PL", price: 786, rating: 5.0, image: "https://picsum.photos/seed/v2/1200/800", stars: 5, amenities: ["Pool", "Wi-Fi"], meals: ["Premium Catering"], payments: ["No prepayment"], accommodationType: "Hotel", region: "Warsaw City Center", network: "Sofitel" },
                    { id: 3, title: "Budget Stay Warsaw", location: "Wola, Warsaw, PL", price: 350, rating: 4.2, image: "https://picsum.photos/seed/v3/1200/800", stars: 3, amenities: ["Coffee machine"], meals: ["Self-catering"], payments: ["Pay at hotel"], accommodationType: "Hostel", region: "Wola", network: "Independent" },
                ]);
            });
    }, []);

    const [searchKeyword, setSearchKeyword] = useState("");
    const [priceMin, setPriceMin] = useState(0);
    const [priceMax, setPriceMax] = useState(10000);
    const [selectedStars, setSelectedStars] = useState<number[]>([]);
    const [selectedMeals, setSelectedMeals] = useState<string[]>([]);
    const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
    const [selectedPayments, setSelectedPayments] = useState<string[]>([]);
    const [selectedAccommodations, setSelectedAccommodations] = useState<string[]>([]);
    const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
    const [selectedNetworks, setSelectedNetworks] = useState<string[]>([]);
    const [expandedCategories, setExpandedCategories] = useState<string[]>(["Sort By", "Price", "Star rating"]);
    const [sortBy, setSortBy] = useState("Popularity");

    const sortOptions = ["Popularity", "Price: Low to High", "Price: High to Low", "Highest Rated"];

    const filterOptions = {
        stars: [5, 4, 3, 2, 1],
        meals: ["Lunch Plate included", "Premium Catering", "Full Event Catering", "Self-catering"],
        amenities: ["Wi-Fi", "Pool", "Parking", "Gym", "Air conditioning", "Pet friendly", "Coffee machine"],
        payments: ["Free cancellation", "No prepayment", "Pay at hotel", "Partial payment"],
        accommodations: ["Hotel", "Apartment", "Resort", "Guest House", "Hostel"],
        regions: ["Warsaw City Center", "Wola", "Praga", "Mokotów", "Wilanów"],
        networks: ["Marriott", "Hilton", "Accor", "Sofitel", "Independent"],
    };

    const toggleExpand = (title: string) => {
        setExpandedCategories(prev =>
            prev.includes(title) ? prev.filter(t => t !== title) : [...prev, title]
        );
    };

    const toggleSelection = (list: any[], item: any, setter: Function) => {
        setter(list.includes(item) ? list.filter(i => i !== item) : [...list, item]);
    };

    // Fully Reactive Filtered and Sorted Venues
    const venues = useMemo(() => {
        const filtered = initialVenues.filter(v => {
            const matchesPrice = v.price >= (priceMin || 0) && v.price <= (priceMax || 1000000);
            const matchesStars = selectedStars.length === 0 || selectedStars.includes(v.stars);
            const matchesKeyword = v.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                v.location.toLowerCase().includes(searchKeyword.toLowerCase());
            const matchesAmenities = selectedAmenities.length === 0 || (v.amenities && selectedAmenities.every(a => v.amenities.includes(a)));
            const matchesMeals = selectedMeals.length === 0 || (v.meals && selectedMeals.every(m => v.meals.includes(m)));
            const matchesPayments = selectedPayments.length === 0 || (v.payments && selectedPayments.every(p => v.payments.includes(p)));
            const matchesAccommodations = selectedAccommodations.length === 0 || (v.venueTypes && selectedAccommodations.some(t => v.venueTypes.includes(t)));
            const matchesRegions = selectedRegions.length === 0 || (v.region && selectedRegions.includes(v.region));
            const matchesNetworks = selectedNetworks.length === 0 || (v.network && selectedNetworks.includes(v.network));

            return matchesPrice && matchesStars && matchesKeyword && matchesAmenities && matchesMeals && matchesPayments && matchesAccommodations && matchesRegions && matchesNetworks;
        });

        return [...filtered].sort((a, b) => {
            if (sortBy === "Price: Low to High") return a.price - b.price;
            if (sortBy === "Price: High to Low") return b.price - a.price;
            if (sortBy === "Highest Rated") return b.rating - a.rating;
            return 0; // Default: Popularity (original order)
        });
    }, [initialVenues, searchKeyword, priceMin, priceMax, selectedStars, selectedMeals, selectedAmenities, selectedPayments, selectedAccommodations, selectedRegions, selectedNetworks, sortBy]);

    const handleClearFilters = () => {
        setPriceMin(0);
        setPriceMax(10000);
        setSelectedStars([]);
        setSelectedMeals([]);
        setSelectedAmenities([]);
        setSelectedPayments([]);
        setSelectedAccommodations([]);
        setSelectedRegions([]);
        setSelectedNetworks([]);
        setSearchKeyword("");
        setSortBy("Popularity");
    };

    const FilterCheckbox = ({ label, isSelected, onClick }: { label: any, isSelected: boolean, onClick: () => void, key?: any }) => (
        <label className="flex items-center gap-3 cursor-pointer group py-1.5" onClick={(e) => { e.preventDefault(); onClick(); }}>
            <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${isSelected ? 'bg-brand-ink border-brand-ink' : 'border-gray-200 group-hover:border-brand-accent'}`}>
                {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
            </div>
            <span className={`text-sm ${isSelected ? 'font-bold text-brand-ink' : 'text-gray-500 group-hover:text-brand-ink'} transition-colors`}>{label}</span>
        </label>
    );

    return (
        <div className="min-h-screen bg-[#F8F9FB] flex flex-col font-sans">
            <Navbar />

            <main className="flex-grow pt-24 pb-24">
                {/* Search Bar Section */}
                <section className="bg-white border-b border-gray-100 py-6 mb-8 mt-4">
                    <div className="max-w-[1440px] mx-auto px-6 md:px-12">
                        <SearchBar
                            variant="home"
                            onSearch={(params) => {
                                if (params.location) setSearchKeyword(params.location);
                            }}
                        />
                    </div>
                </section>

                <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col lg:grid lg:grid-cols-[1fr_340px] gap-12">
                    {/* Results Column */}
                    <div>
                        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <h2 className="text-2xl font-bold text-brand-ink">{venues.length} offers for you</h2>
                            {/* Top Sort removed as requested */}
                        </div>

                        {/* Secondary Search Bar */}
                        <div className="mb-8">
                            <div className="relative group w-full">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400 group-focus-within:text-brand-accent transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Searching for hotels..."
                                    value={searchKeyword}
                                    onChange={(e) => setSearchKeyword(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl text-sm font-medium focus:border-brand-accent focus:ring-4 focus:ring-brand-accent/5 outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-8">
                            <AnimatePresence mode="popLayout">
                                {venues.map((venue, index) => (
                                    <motion.div
                                        key={venue.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.4, delay: index * 0.05 }}
                                    >
                                        <VenueCard {...venue} index={index} />
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            {venues.length === 0 && (
                                <div className="text-center py-20 bg-white rounded-[2.5rem] border border-dashed border-gray-200">
                                    <p className="text-gray-400 font-medium">No venues match your current filters.</p>
                                    <button onClick={handleClearFilters} className="mt-4 text-brand-accent font-bold text-sm uppercase tracking-widest hover:underline">Clear all filters</button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar Filters */}
                    <aside className="hidden lg:flex flex-col gap-6">
                        <div className="bg-white border border-gray-100 rounded-[2.5rem] p-8 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] sticky top-32">
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-3">
                                    <SlidersHorizontal className="w-5 h-5 text-brand-ink" />
                                    <span className="font-bold text-lg text-brand-ink">Filters</span>
                                </div>
                                <button onClick={handleClearFilters} className="text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:text-brand-accent transition-colors">Clear all</button>
                            </div>

                            <div className="space-y-6 max-h-[calc(100vh-350px)] overflow-y-auto pr-2 custom-scrollbar">
                                {/* Sort By Filter Category */}
                                <div className="border-b border-gray-50 pb-5">
                                    <button onClick={() => toggleExpand("Sort By")} className="w-full flex items-center justify-between text-left group">
                                        <span className="text-sm font-bold text-brand-ink">Sort By</span>
                                        <ChevronDown className={`w-4 h-4 text-gray-300 transition-transform ${expandedCategories.includes("Sort By") ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence>
                                        {expandedCategories.includes("Sort By") && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden mt-4 space-y-2"
                                            >
                                                {sortOptions.map(option => (
                                                    <button
                                                        key={option}
                                                        onClick={() => setSortBy(option)}
                                                        className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${sortBy === option ? 'bg-brand-ink text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
                                                    >
                                                        {option}
                                                    </button>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Star Rating Filter */}
                                <div className="border-b border-gray-50 pb-5">
                                    <button onClick={() => toggleExpand("Star rating")} className="w-full flex items-center justify-between text-left group">
                                        <span className="text-sm font-bold text-brand-ink">Star rating</span>
                                        <ChevronDown className={`w-4 h-4 text-gray-300 transition-transform ${expandedCategories.includes("Star rating") ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence>
                                        {expandedCategories.includes("Star rating") && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden mt-4 space-y-1"
                                            >
                                                {filterOptions.stars.map(star => (
                                                    <FilterCheckbox
                                                        key={star}
                                                        label={<div className="flex items-center gap-1">{star} <Star className="w-3 h-3 fill-gold text-gold" /> Stars</div>}
                                                        isSelected={selectedStars.includes(star)}
                                                        onClick={() => toggleSelection(selectedStars, star, setSelectedStars)}
                                                    />
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Meal Type Filter */}
                                <div className="border-b border-gray-50 pb-5">
                                    <button onClick={() => toggleExpand("Meal type")} className="w-full flex items-center justify-between text-left group">
                                        <span className="text-sm font-bold text-brand-ink">Catering options</span>
                                        <ChevronDown className={`w-4 h-4 text-gray-300 transition-transform ${expandedCategories.includes("Meal type") ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence>
                                        {expandedCategories.includes("Meal type") && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden mt-4 space-y-1"
                                            >
                                                {filterOptions.meals.map(meal => (
                                                    <FilterCheckbox
                                                        key={meal}
                                                        label={meal}
                                                        isSelected={selectedMeals.includes(meal)}
                                                        onClick={() => toggleSelection(selectedMeals, meal, setSelectedMeals)}
                                                    />
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Payment and Booking Filter */}
                                <div className="border-b border-gray-50 pb-5">
                                    <button onClick={() => toggleExpand("Payment")} className="w-full flex items-center justify-between text-left group">
                                        <span className="text-sm font-bold text-brand-ink">Payment and booking</span>
                                        <ChevronDown className={`w-4 h-4 text-gray-300 transition-transform ${expandedCategories.includes("Payment") ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence>
                                        {expandedCategories.includes("Payment") && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden mt-4 space-y-1"
                                            >
                                                {filterOptions.payments.map(item => (
                                                    <FilterCheckbox
                                                        key={item}
                                                        label={item}
                                                        isSelected={selectedPayments.includes(item)}
                                                        onClick={() => toggleSelection(selectedPayments, item, setSelectedPayments)}
                                                    />
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Amenities Filter */}
                                <div className="border-b border-gray-50 pb-5">
                                    <button onClick={() => toggleExpand("Amenities")} className="w-full flex items-center justify-between text-left group">
                                        <span className="text-sm font-bold text-brand-ink">Amenities</span>
                                        <ChevronDown className={`w-4 h-4 text-gray-300 transition-transform ${expandedCategories.includes("Amenities") ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence>
                                        {expandedCategories.includes("Amenities") && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden mt-4 space-y-1"
                                            >
                                                {filterOptions.amenities.map(amenity => (
                                                    <FilterCheckbox
                                                        key={amenity}
                                                        label={amenity}
                                                        isSelected={selectedAmenities.includes(amenity)}
                                                        onClick={() => toggleSelection(selectedAmenities, amenity, setSelectedAmenities)}
                                                    />
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Accommodation Type Filter */}
                                <div className="border-b border-gray-50 pb-5">
                                    <button onClick={() => toggleExpand("Accommodation")} className="w-full flex items-center justify-between text-left group">
                                        <span className="text-sm font-bold text-brand-ink">Venue type</span>
                                        <ChevronDown className={`w-4 h-4 text-gray-300 transition-transform ${expandedCategories.includes("Accommodation") ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence>
                                        {expandedCategories.includes("Accommodation") && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden mt-4 space-y-1"
                                            >
                                                {filterOptions.accommodations.map(item => (
                                                    <FilterCheckbox
                                                        key={item}
                                                        label={item}
                                                        isSelected={selectedAccommodations.includes(item)}
                                                        onClick={() => toggleSelection(selectedAccommodations, item, setSelectedAccommodations)}
                                                    />
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>

                            <button
                                onClick={handleClearFilters}
                                className="w-full mt-10 py-4 bg-gray-50 text-gray-400 rounded-2xl text-[11px] font-extrabold uppercase tracking-[0.2em] hover:bg-gray-100 hover:text-brand-ink transition-all duration-500 active:scale-[0.98]"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default Explore;
