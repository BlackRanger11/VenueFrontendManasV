import { motion } from "motion/react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { useRef } from "react";

const propertyTypes = [
    { name: "Hotels", count: 224, image: "https://picsum.photos/seed/p1/800/600" },
    { name: "Apartments", count: 156, image: "https://picsum.photos/seed/p2/800/600" },
    { name: "Resorts", count: 89, image: "https://picsum.photos/seed/p3/800/600" },
    { name: "Villas", count: 112, image: "https://picsum.photos/seed/p4/800/600" },
    { name: "Guest Houses", count: 45, image: "https://picsum.photos/seed/p5/800/600" },
];

const DiscoverSection = () => {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    return (
        <section className="bg-white py-24">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-ink mb-4 tracking-tight">Discover your destination</h2>
                        <p className="text-gray-500 text-lg">Discover our range of property types for ever traveler's preference</p>
                    </div>
                    <div className="flex gap-4">
                        <button
                            onClick={() => scroll('left')}
                            className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all text-brand-ink"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all text-brand-ink"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto no-scrollbar pb-8 snap-x snap-mandatory"
                >
                    {propertyTypes.map((type, i) => (
                        <motion.div
                            key={type.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="min-w-[300px] md:min-w-[340px] group cursor-pointer snap-start"
                        >
                            <div className="flex justify-between items-center mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-brand-ink group-hover:text-brand-accent transition-colors">{type.name}</h3>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mt-1">{type.count} available</p>
                                </div>
                                <div className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-brand-ink group-hover:text-white transition-all">
                                    <ChevronRight className="w-4 h-4" />
                                </div>
                            </div>
                            <div className="relative h-[240px] rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm">
                                <img
                                    src={type.image}
                                    alt={type.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>
        </section>
    );
};

export default DiscoverSection;
