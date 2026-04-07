import { motion } from "motion/react";
import { Cake, Heart, Utensils, Music, Users, Briefcase, Home, Coffee, GlassWater } from "lucide-react";
import { ReactNode } from "react";

interface Category {
    id: string;
    name: string;
    icon: ReactNode;
}

const categories: Category[] = [
    { id: 'wedding', name: 'Wedding', icon: <Heart className="w-5 h-5" /> },
    { id: 'birthday', name: 'Birthday', icon: <Cake className="w-5 h-5" /> },
    { id: 'engagement', name: 'Engagement', icon: <div className="text-xl">💍</div> },
    { id: 'pool-party', name: 'Pool Party', icon: <div className="text-xl">⛱️</div> },
    { id: 'cocktail', name: 'Cocktail', icon: <GlassWater className="w-5 h-5" /> },
    { id: 'corporate', name: 'Corporate', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'banquet', name: 'Banquet', icon: <Utensils className="w-5 h-5" /> },
    { id: 'restaurants', name: 'Restaurants', icon: <Coffee className="w-5 h-5" /> },
    { id: 'farm-house', name: 'Farm House', icon: <Home className="w-5 h-5" /> },
];

const CategorySelector = () => {
    return (
        <section className="bg-white py-12 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 overflow-x-auto custom-scrollbar no-scrollbar">
                <div className="flex items-center justify-between gap-8 min-w-max pb-4">
                    {categories.map((cat) => (
                        <motion.button
                            key={cat.id}
                            className="flex flex-col items-center gap-3 group relative px-4"
                            whileHover={{ y: -5 }}
                        >
                            <div className="w-14 h-14 m-2 rounded-full flex items-center justify-center transition-all duration-500 border border-gray-100 group-hover:bg-brand-ink group-hover:border-brand-ink group-hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] group-hover:scale-110">
                                <div className="transition-colors duration-500 text-gray-400 group-hover:text-white">
                                    {cat.icon}
                                </div>
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 text-gray-400 group-hover:text-brand-ink">
                                {cat.name}
                            </span>
                        </motion.button>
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

export default CategorySelector;
