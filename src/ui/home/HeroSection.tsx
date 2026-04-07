import { motion } from "motion/react";
import SearchBar from "../SearchBar";

const images = [
    "https://picsum.photos/seed/h1/800/1000",
    "https://picsum.photos/seed/h2/800/1000",
    "https://picsum.photos/seed/h3/800/1000",
    "https://picsum.photos/seed/h4/800/1000",
    "https://picsum.photos/seed/h5/800/1000",
];

const HeroSection = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden bg-white">
            {/* Background images gallery */}
            <div className="flex gap-4 px-6 overflow-hidden mask-fade-edges">
                <motion.div
                    animate={{ x: [0, -1200] }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="flex gap-4"
                >
                    {[...images, ...images].map((src, i) => (
                        <div key={i} className="w-[300px] h-[400px] rounded-[2rem] overflow-hidden flex-shrink-0 border border-gray-100 group shadow-sm">
                            <img
                                src={src}
                                alt="Venue"
                                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Content Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none pt-24 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2 }}
                    className="bg-white/80 backdrop-blur-md px-12 py-8 rounded-[3rem] border border-white shadow-2xl"
                >
                    <h1 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-brand-ink mb-2">choose your</h1>
                    <h1 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-brand-ink">next place <span className="text-brand-accent italic font-bold">-- in India</span></h1>
                </motion.div>
            </div>

            {/* Floating Search Bar */}
            <div className="max-w-5xl mx-auto px-6 mt-12 relative z-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="bg-white/90 backdrop-blur-3xl rounded-[2.5rem] p-3 border border-gray-100 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.1)]"
                >
                    <SearchBar variant="home" onSearch={(p) => console.log(p)} />
                </motion.div>
            </div>

            <style>{`
                .mask-fade-edges {
                    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                }
            `}</style>
        </section>
    );
};

export default HeroSection;
