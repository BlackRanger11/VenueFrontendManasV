import { motion } from "motion/react";
import { MapPin, Presentation, CalendarCheck } from "lucide-react";

const ProcessSection = () => {
    const steps = [
        {
            id: 1,
            title: "Choose a destination that is close to you",
            icon: <MapPin className="w-12 h-12 text-blue-400" />,
            image: "https://illustrations.popsy.co/gray/location.svg", // Placeholder illustrative SVG
        },
        {
            id: 2,
            title: "Video presentations will help you choose the teacher",
            icon: <Presentation className="w-12 h-12 text-purple-400" />,
            image: "https://illustrations.popsy.co/gray/video-call.svg", // Placeholder illustrative SVG
        },
        {
            id: 3,
            title: "Schedule your classes that are convenient for you",
            icon: <CalendarCheck className="w-12 h-12 text-yellow-500" />,
            image: "https://illustrations.popsy.co/gray/calendar.svg", // Placeholder illustrative SVG
        },
    ];

    return (
        <section className="py-24 bg-[#F8F9FD] rounded-[60px] mx-6 mb-12 overflow-hidden px-12 md:px-24">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-5xl md:text-6xl font-display mb-20 max-w-2xl leading-tight"
                >
                    Everything <br />
                    is according to notes
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className="flex flex-col gap-8"
                        >
                            <div className="relative aspect-[4/3] flex items-center justify-center bg-white/50 rounded-3xl p-8 hover:transform hover:scale-105 transition-transform duration-500">
                                <img
                                    src={step.image}
                                    alt={step.title}
                                    className="w-full h-full object-contain"
                                />
                            </div>

                            <div className="flex flex-col gap-6">
                                <div className="w-12 h-12 bg-[#FF5C5C] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-red-200">
                                    {step.id}
                                </div>
                                <p className="text-xl md:text-2xl font-display leading-snug text-gray-800">
                                    {step.title}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;
