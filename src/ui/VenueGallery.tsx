import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Grid, Layout, Maximize2, X } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "./navbar";

const VenueGallery = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    // ensure page starts at top when component mounts
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    // Mock data for the specific venue (normally would fetch by id)
    const venue = {
        id: id || "1",
        title: "Mirror House Sud",
        images: [
            "https://picsum.photos/seed/detail1/1200/1500",
            "https://picsum.photos/seed/detail2/800/600",
            "https://picsum.photos/seed/detail3/800/600",
            "https://picsum.photos/seed/detail4/1200/800",
            "https://picsum.photos/seed/g1/800/800",
            "https://picsum.photos/seed/g2/800/1000",
            "https://picsum.photos/seed/g3/1000/800",
            "https://picsum.photos/seed/g4/800/600",
            "https://picsum.photos/seed/g5/1200/1200",
            "https://picsum.photos/seed/g6/900/1100",
            "https://picsum.photos/seed/g7/1100/900",
            "https://picsum.photos/seed/g8/800/1200",
        ]
    };

    return (
        <div className="min-h-screen bg-white font-sans text-brand-ink">
            <Navbar />

            <main className="max-w-[1440px] mx-auto px-6 md:px-12 pt-32 pb-24">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <button
                            onClick={() => navigate(`/venue/${id}`)}
                            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-brand-accent transition-colors mb-4 group"
                        >
                            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            Back to Venue
                        </button>
                        <h1 className="text-5xl font-display tracking-tighter leading-none">
                            Photo Gallery
                        </h1>
                        <p className="text-sm text-gray-400 mt-2 font-medium">{venue.title}</p>
                    </div>
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {venue.images.map((image, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            className={`relative group overflow-hidden rounded-[2rem] cursor-zoom-in ${index === 0 ? "sm:col-span-2 sm:row-span-2 aspect-square" : "aspect-square"
                                }`}
                            onClick={() => setSelectedImage(image)}
                        >
                            <img
                                src={image}
                                alt={`Gallery ${index}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                    <Maximize2 className="w-5 h-5 text-brand-ink" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-300">End of Gallery</p>
                </div>
            </main>

            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
                    >
                        <motion.button
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-8 right-8 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors z-[110]"
                        >
                            <X className="w-6 h-6" />
                        </motion.button>

                        <motion.img
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            src={selectedImage}
                            alt="Zoomed View"
                            className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default VenueGallery;
