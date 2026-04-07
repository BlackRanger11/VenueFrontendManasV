import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface VenueDestination {
    id: number;
    name: string;
    distance: string;
    image: string;
    category: string;
}

const allDestinations: VenueDestination[] = [
    // Village venues
    { id: 1, name: "Green Valley Farm", distance: "12 km from Ahmedabad", image: "https://picsum.photos/seed/v1/600/800", category: "Village" },
    { id: 2, name: "Organic Escape", distance: "18 km from Surat", image: "https://picsum.photos/seed/v2/600/800", category: "Village" },
    { id: 3, name: "Countryside Manor", distance: "24 km from Vadodara", image: "https://picsum.photos/seed/v3/600/800", category: "Village" },
    { id: 4, name: "Village Heritage", distance: "8 km from Indore", image: "https://picsum.photos/seed/v4/600/800", category: "Village" },

    // City venues
    { id: 5, name: "Urban Heights", distance: "3 km from Ahmedabad", image: "https://picsum.photos/seed/c1/600/800", category: "City" },
    { id: 6, name: "Metropolitan Hub", distance: "5 km from Surat", image: "https://picsum.photos/seed/c2/600/800", category: "City" },
    { id: 7, name: "Downtown Royal", distance: "2 km from Vadodara", image: "https://picsum.photos/seed/c3/600/800", category: "City" },
    { id: 8, name: "City Plaza", distance: "4 km from Indore", image: "https://picsum.photos/seed/c4/600/800", category: "City" },

    // Beach venues
    { id: 9, name: "Sandy Shores Resort", distance: "15 km from Goa", image: "https://picsum.photos/seed/b1/600/800", category: "Beach" },
    { id: 10, name: "Coastal Paradise", distance: "22 km from Mangalore", image: "https://picsum.photos/seed/b2/600/800", category: "Beach" },
    { id: 11, name: "Beach Club Deluxe", distance: "10 km from Kochi", image: "https://picsum.photos/seed/b3/600/800", category: "Beach" },
    { id: 12, name: "Ocean View Pavilion", distance: "18 km from Visakhapatnam", image: "https://picsum.photos/seed/b4/600/800", category: "Beach" },

    // Scenery venues
    { id: 13, name: "Mountain Retreat", distance: "25 km from Shimla", image: "https://picsum.photos/seed/s1/600/800", category: "Scenery" },
    { id: 14, name: "Valley Vista", distance: "20 km from Manali", image: "https://picsum.photos/seed/s2/600/800", category: "Scenery" },
    { id: 15, name: "Scenic Highlands", distance: "16 km from Nainital", image: "https://picsum.photos/seed/s3/600/800", category: "Scenery" },
    { id: 16, name: "Nature's Haven", distance: "12 km from Darjeeling", image: "https://picsum.photos/seed/s4/600/800", category: "Scenery" },

    // Romance venues
    { id: 17, name: "Romantic Suites", distance: "7 km from Delhi", image: "https://picsum.photos/seed/r1/600/800", category: "Romance" },
    { id: 18, name: "Love Nest Palace", distance: "10 km from Bangalore", image: "https://picsum.photos/seed/r2/600/800", category: "Romance" },
    { id: 19, name: "Honeymoon Haven", distance: "14 km from Pune", image: "https://picsum.photos/seed/r3/600/800", category: "Romance" },
    { id: 20, name: "Romantic Escape", distance: "9 km from Mumbai", image: "https://picsum.photos/seed/r4/600/800", category: "Romance" },
];

const TripPlanner = () => {
    const [activeTab, setActiveTab] = useState('Village');
    const navigate = useNavigate();
    
    const tabs = [
        { id: 'Village', icon: '🏡' },
        { id: 'City', icon: '🏙️' },
        { id: 'Beach', icon: '🏖️' },
        { id: 'Scenery', icon: '🖼️' },
        { id: 'Romance', icon: '💝' },
    ];

    // Filter destinations based on active tab
    const getFilteredDestinations = () => {
        return allDestinations.filter(dest => dest.category === activeTab).slice(0, 4);
    };

    const filteredDestinations = getFilteredDestinations();

    return (
        <section className="bg-white py-24 border-t border-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-12">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-ink mb-4 tracking-tight">quick and easy venue finder</h2>
                    <p className="text-gray-500 text-lg">Pick or filter and pick from the best destination in India</p>
                </div>

                <div className="flex flex-wrap gap-4 mb-16">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-8 py-3 rounded-2xl text-xs font-bold transition-all duration-500 flex items-center gap-3 border ${activeTab === tab.id
                                ? 'bg-brand-ink border-brand-ink text-white shadow-xl scale-105'
                                : 'bg-gray-50 border-gray-100 text-gray-500 hover:border-gray-200 hover:text-brand-ink'
                                }`}
                        >
                            <span>{tab.icon}</span>
                            <span className="uppercase tracking-widest">{tab.id}</span>
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredDestinations.map((dest, i) => (
                        <motion.div
                            key={dest.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -10 }}
                            onClick={() => navigate(`/venue/${dest.id}`)}
                            className="group relative h-[400px] rounded-[2.5rem] overflow-hidden cursor-pointer border border-gray-100 shadow-sm"
                        >
                            <img
                                src={dest.image}
                                alt={dest.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000"
                                referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                            <div className="absolute bottom-8 left-8">
                                <h4 className="text-2xl font-bold text-white mb-2 tracking-tight transition-all duration-500 group-hover:text-brand-accent">{dest.name}</h4>
                                <p className="text-xs font-bold text-gray-300 uppercase tracking-[0.2em]">{dest.distance}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TripPlanner;
