import { motion } from "motion/react";
import { Star, Heart, Users, Calendar, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import venuesApi, { Venue as ApiVenue } from "@/api/venues";
import { useVenueLikes } from "@/hooks/useVenueLikes";

interface Venue {
    id: string | number;
    title: string;
    location: string;
    price: number;
    rating: number;
    image: string;
    guests: string;
    dates: string;
    tags: string[];
}

// if the API returns a list we will store that here; otherwise fall back to
// the hard‑coded examples below.
const defaultVenues: Venue[] = [
    {
        id: 1,
        title: "The Grand Ballroom",
        location: "Pune, Maharashtra",
        price: 35000,
        rating: 4.9,
        image: "https://picsum.photos/seed/v1/800/1000",
        guests: "500 - 1000 guests",
        dates: "12 - 18 Sept",
        tags: ["WEDDING", "ENGAGEMENT", "BANQUET"]
    },
    {
        id: 2,
        title: "Crystal Plaza",
        location: "New Delhi",
        price: 45000,
        rating: 4.9,
        image: "https://picsum.photos/seed/v2/800/1000",
        guests: "300 - 800 guests",
        dates: "Oct - Jan",
        tags: ["ENGAGEMENT", "WEDDING", "BANQUET"]
    }
];

const LightVenueCard = ({ venue, index }: { venue: Venue, index: number }) => {
    const navigate = useNavigate();
    const { isLiked, toggleLike } = useVenueLikes();
    const liked = isLiked(venue.id);

    return (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className="bg-white rounded-[2.5rem] p-6 border border-gray-100 hover:border-brand-accent transition-all duration-500 group shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)] relative cursor-pointer"
        onClick={() => navigate(`/venue/${venue.id}`)}
    >
        <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-8 border border-gray-50">
            <img
                src={venue.image}
                alt={venue.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
            />
            {/* Top Badges */}
            <div className="absolute top-4 left-4 flex gap-2">
                <div className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full flex items-center gap-2 border border-white shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-brand-accent text-brand-accent" />
                    <span className="text-[10px] font-bold text-brand-ink uppercase tracking-widest">TOP RATED</span>
                </div>
            </div>
            <button
                type="button"
                className={`absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border border-white flex items-center justify-center transition-all group/heart shadow-sm ${liked ? "text-red-500" : "hover:bg-brand-ink hover:text-white"}`}
                onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(venue.id);
                }}
                aria-label={liked ? "Unlike venue" : "Like venue"}
            >
                <Heart className={`w-4.5 h-4.5 transition-all ${liked ? "fill-red-500 text-red-500" : "text-brand-ink group-hover/heart:text-red-500 group-hover/heart:fill-red-500"}`} />
            </button>
        </div>

        <div className="space-y-6">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-2xl font-bold text-brand-ink mb-2 tracking-tight group-hover:text-brand-accent transition-colors">{venue.title}</h3>
                    <div className="flex items-center gap-2 text-gray-400">
                        <div className="w-4 h-4 rounded-full bg-gray-200" />
                        <span className="text-sm font-medium">{venue.location}</span>
                    </div>
                </div>
                <div className="bg-brand-accent/10 border border-brand-accent/20 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                    <span className="text-sm font-bold text-brand-accent">{venue.rating}</span>
                    <Star className="w-3.5 h-3.5 fill-brand-accent text-brand-accent" />
                </div>
            </div>

            <div className="flex items-center gap-8 py-4 border-y border-gray-50">
                <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-brand-accent" />
                    <span className="text-xs font-medium text-gray-500">{venue.guests}</span>
                </div>
                <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-brand-accent" />
                    <span className="text-xs font-medium text-gray-500">{venue.dates}</span>
                </div>
            </div>

            <div className="flex flex-wrap gap-2">
                {venue.tags.map(tag => (
                    <span key={tag} className="text-[9px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-lg bg-gray-50 text-gray-500 border border-gray-100 group-hover:bg-brand-ink group-hover:text-white transition-all">
                        {tag}
                    </span>
                ))}
            </div>

            <div className="flex items-end justify-between pt-4">
                <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">PRICING</span>
                    <p className="text-3xl font-bold text-brand-ink">₹{venue.price.toLocaleString()}<span className="text-[10px] text-gray-400 ml-1">/ per guest</span></p>
                </div>
                <button
                    className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest group/btn bg-gray-50 hover:bg-brand-ink hover:text-white px-6 py-3 rounded-2xl transition-all duration-300 border border-gray-100"
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/venue/${venue.id}`);
                    }}
                >
                    check now
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
            </div>
        </div>
    </motion.div>
    );
};

const PopularVenues = () => {
    const [venues, setVenues] = useState<Venue[]>(defaultVenues);

    useEffect(() => {
        venuesApi
            .listPublishedVenues()
            .then((list) => {
                console.log("PopularVenues: received published venues", list);
                if (list.length) {
                    const transformed: Venue[] = list.map((v, idx) => ({
                        id: v.id,
                        title: v.name,
                        location: `${v.address}, ${v.city}`,
                        price: v.base_price ?? 0,
                        rating: 0,
                        image: "https://picsum.photos/seed/venue" + idx + "/800/1000",
                        guests: `${v.min_capacity || 0} - ${v.max_capacity || 0} guests`,
                        dates: "", // not provided by backend
                        tags: [],
                    }));
                    setVenues(transformed);
                } else {
                    console.log("PopularVenues: no published venues returned, using defaults");
                    setVenues(defaultVenues);
                }
            })
            .catch((err) => {
                console.error("failed to load published venues", err);
                setVenues(defaultVenues);
            });
    }, []);

    return (
        <section className="bg-white py-24 border-t border-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-ink mb-4 tracking-tight">Popular Engagement Venues</h2>
                    <p className="text-gray-500 text-lg">Explore our range of engagement venues filtered for you</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {venues.map((venue, i) => (
                        <LightVenueCard key={venue.id} venue={venue} index={i} />
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <button className="text-sm font-bold uppercase tracking-[0.3em] text-gray-400 hover:text-brand-accent transition-all duration-500 border-b border-gray-100 hover:border-brand-accent pb-2">
                        View All Venues
                    </button>
                </div>
            </div>
        </section>
    );
};

export default PopularVenues;
