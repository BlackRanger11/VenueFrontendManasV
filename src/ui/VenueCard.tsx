import { motion } from "motion/react";
import { Star, Heart, ChevronRight, Wifi, Users, ParkingCircle, UtensilsCrossed, Waves, Dumbbell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useVenueLikes } from "@/hooks/useVenueLikes";

const VenueCard = ({ id, title, location, price, rating, image, index }: any) => {
    const navigate = useNavigate();
    const { isLiked, toggleLike } = useVenueLikes();
    const liked = isLiked(id);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => navigate(`/venue/${id}`)}
            className="bg-white rounded-[2rem] overflow-hidden border border-gray-100 hover:border-brand-accent transition-all duration-300 group shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] cursor-pointer flex flex-col md:flex-row gap-6 p-4"
        >
            {/* Image Section */}
            <div className="relative w-full md:w-[280px] aspect-[4/3] md:aspect-square flex-shrink-0 overflow-hidden rounded-2xl">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                />
                <button
                    type="button"
                    className={`absolute top-3 right-3 w-9 h-9 bg-white shadow-sm rounded-full flex items-center justify-center transition-colors group/heart ${liked ? "text-red-500" : "text-gray-400 hover:text-red-500 hover:bg-red-50"}`}
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(id);
                    }}
                    aria-label={liked ? "Unlike venue" : "Like venue"}
                >
                    <Heart className={`w-4.5 h-4.5 transition-colors ${liked ? "fill-red-500 text-red-500" : "text-gray-400 group-hover/heart:text-red-500"}`} />
                </button>
            </div>

            {/* Content Section */}
            <div className="flex-grow flex flex-col justify-between py-1">
                <div>
                    <div className="flex items-center gap-1 mb-2">
                        {[1, 2, 3, 4].map((s) => (
                            <Star key={s} className="w-3.5 h-3.5 fill-brand-accent text-brand-accent" />
                        ))}
                        <Star className="w-3.5 h-3.5 text-gray-200" />
                    </div>

                    <h3 className="text-xl font-bold text-brand-ink mb-1 group-hover:text-brand-accent transition-colors">{title}</h3>
                    <p className="text-sm text-gray-400 underline underline-offset-4 decoration-gray-200 mb-6">{location}</p>

                    <div className="space-y-2 mb-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span>Capacity: 100 People</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <UtensilsCrossed className="w-4 h-4 text-gray-400" />
                            <span>Lunch from ₹450 / Plate</span>
                        </div>
                        <div className="flex items-center gap-1 text-red-500 font-medium">
                            <span className="text-lg leading-none">×</span>
                            <span className="text-xs">Non-refundable rate</span>
                        </div>
                    </div>
                </div>

                {/* Footer Section */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-gray-50 pt-4 mt-auto">
                    <div className="flex items-center gap-4">
                        <span className="bg-brand-accent/10 text-brand-accent px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5">
                            <span className="text-xs">⚡</span> Exclusively
                        </span>
                        <div className="flex items-center gap-3 text-gray-400">
                            <Wifi className="w-4 h-4" />
                            <Waves className="w-4 h-4" />
                            <ParkingCircle className="w-4 h-4" />
                            <UtensilsCrossed className="w-4 h-4" />
                            <Dumbbell className="w-4 h-4" />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="text-right">
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">7 nights from</p>
                            <p className="text-2xl font-bold text-brand-ink">₹{price}</p>
                        </div>
                        <button className="px-6 py-3 border border-gray-200 text-brand-ink rounded-2xl text-sm font-bold hover:bg-brand-ink hover:text-white transition-all duration-300 flex items-center gap-2 group/btn whitespace-nowrap">
                            check now
                            <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default VenueCard;
