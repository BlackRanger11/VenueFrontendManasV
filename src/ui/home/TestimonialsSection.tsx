import { motion } from "motion/react";

const testimonials = [
    {
        name: "Esther Howard",
        location: "Mumbai, Maharashtra",
        quote: '"We use LuxVenues on a daily basis for several internal processes, and I cannot rave enough about them. Incredible flexibility and features combined with super intuitive UI."',
        image: "https://i.pravatar.cc/150?u=esther"
    },
    {
        name: "Guy Hawkins",
        location: "Mumbai, Maharashtra",
        quote: '"We use LuxVenues on a daily basis for several internal processes, and I cannot rave enough about them. Incredible flexibility and features."',
        image: "https://i.pravatar.cc/150?u=guy"
    },
    {
        name: "Devon Lane",
        location: "Mumbai, Maharashtra",
        quote: '"We use LuxVenues on a daily basis for several internal processes. Combined with super intuitive UI."',
        image: "https://i.pravatar.cc/150?u=devon"
    }
];

const TestimonialsSection = () => {
    return (
        <section className="bg-white py-24 border-t border-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-ink mb-4 tracking-tight">Customer testimonials</h2>
                    <p className="text-gray-500 text-lg">Learn What Clients Think About us</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-gray-50 rounded-[2.5rem] p-8 border border-gray-100 hover:border-brand-accent transition-all duration-500 group shadow-sm"
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-16 h-16 rounded-2xl overflow-hidden border border-gray-200 transition-all duration-500">
                                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-brand-ink mb-1">{t.name}</h4>
                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{t.location}</p>
                                </div>
                            </div>
                            <p className="text-gray-600 text-lg leading-relaxed italic">
                                {t.quote}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
