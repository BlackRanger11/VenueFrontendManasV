import { motion } from "motion/react";
import { X, Star } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface VenueItem {
    id: number;
    name: string;
    location: string;
    image: string;
    category: string;
    rating: number;
}

// Mock venue data with categories
const allVenues: VenueItem[] = [
    // City venues
    { id: 1, name: "Urban Oasis", location: "Mumbai", image: "https://picsum.photos/seed/city1/400/300", category: "City", rating: 4.8 },
    { id: 2, name: "Metropolitan Suites", location: "Delhi", image: "https://picsum.photos/seed/city2/400/300", category: "City", rating: 4.7 },
    { id: 3, name: "Bangalore Heights", location: "Bangalore", image: "https://picsum.photos/seed/city3/400/300", category: "City", rating: 4.9 },
    { id: 4, name: "Pune Plaza", location: "Pune", image: "https://picsum.photos/seed/city4/400/300", category: "City", rating: 4.6 },

    // PartyPlot venues
    { id: 5, name: "Sunset Party Grounds", location: "Goa", image: "https://picsum.photos/seed/party1/400/300", category: "PartyPlot", rating: 4.9 },
    { id: 6, name: "Electro Dance Hub", location: "Mumbai", image: "https://picsum.photos/seed/party2/400/300", category: "PartyPlot", rating: 4.5 },
    { id: 7, name: "Rave Warehouse", location: "Bangalore", image: "https://picsum.photos/seed/party3/400/300", category: "PartyPlot", rating: 4.7 },
    { id: 8, name: "Club Midnight", location: "Delhi", image: "https://picsum.photos/seed/party4/400/300", category: "PartyPlot", rating: 4.6 },

    // Resort venues
    { id: 9, name: "Luxe Paradise Resort", location: "Shimla", image: "https://picsum.photos/seed/resort1/400/300", category: "Resort", rating: 4.9 },
    { id: 10, name: "Royal Retreat", location: "Manali", image: "https://picsum.photos/seed/resort2/400/300", category: "Resort", rating: 4.8 },
    { id: 11, name: "Mountain View Resort", location: "Nainital", image: "https://picsum.photos/seed/resort3/400/300", category: "Resort", rating: 4.7 },
    { id: 12, name: "Heritage Resort", location: "Jaipur", image: "https://picsum.photos/seed/resort4/400/300", category: "Resort", rating: 4.6 },

    // Farmhouse venues
    { id: 13, name: "Green Valley Farmhouse", location: "Karjat", image: "https://picsum.photos/seed/farm1/400/300", category: "farmhouse", rating: 4.8 },
    { id: 14, name: "Organic Haven Farm", location: "Lonavala", image: "https://picsum.photos/seed/farm2/400/300", category: "farmhouse", rating: 4.9 },
    { id: 15, name: "Countryside Escape", location: "Alibaug", image: "https://picsum.photos/seed/farm3/400/300", category: "farmhouse", rating: 4.7 },
    { id: 16, name: "Village Manor", location: "Pune", image: "https://picsum.photos/seed/farm4/400/300", category: "farmhouse", rating: 4.5 },

    // Beach venues
    { id: 17, name: "Sandy Paradise", location: "Goa", image: "https://picsum.photos/seed/beach1/400/300", category: "Beach", rating: 4.9 },
    { id: 18, name: "Coastal Elegance", location: "Kovalam", image: "https://picsum.photos/seed/beach2/400/300", category: "Beach", rating: 4.8 },
    { id: 19, name: "Sunset Beach Club", location: "Kochi", image: "https://picsum.photos/seed/beach3/400/300", category: "Beach", rating: 4.7 },
    { id: 20, name: "Seashore Venue", location: "Mumbai", image: "https://picsum.photos/seed/beach4/400/300", category: "Beach", rating: 4.6 },
];

const HandpickedCollections = () => {
    const [activeTab, setActiveTab] = useState('City');
    const navigate = useNavigate();
    const tabs = ['City', 'PartyPlot', 'Resort', 'farmhouse', 'Beach', 'Places of interest'];

    // Filter venues based on active tab
    const getFilteredVenues = () => {
        if (activeTab === 'Places of interest') {
            // Sort by rating and get top venues
            return [...allVenues].sort((a, b) => b.rating - a.rating).slice(0, 4);
        }
        return allVenues.filter(venue => venue.category === activeTab).slice(0, 4);
    };

    const filteredVenues = getFilteredVenues();

    return (
        <section className="bg-white py-24 border-t border-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-12">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-brand-ink mb-4 tracking-tight">Handpicked Collections for You</h2>
                    <p className="text-gray-500 text-lg">Filter and unlock lesser-know wonders of India</p>
                </div>

                <div className="flex flex-wrap gap-3 mb-12">
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center gap-2 border ${activeTab === tab
                                    ? 'bg-brand-ink border-brand-ink text-white shadow-[0_10px_30px_rgba(0,0,0,0.1)]'
                                    : 'bg-transparent border-gray-100 text-gray-400 hover:border-gray-200 hover:text-brand-ink'
                                }`}
                        >
                            {tab}
                            {activeTab === tab && <X className="w-3 h-3" />}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredVenues.map((venue, i) => (
                        <motion.div
                            key={venue.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            onClick={() => navigate(`/venue/${venue.id}`)}
                            className="bg-white rounded-[2rem] overflow-hidden border border-gray-50 cursor-pointer group hover:border-brand-accent transition-all duration-500 shadow-sm"
                        >
                            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[2rem] border border-gray-100">
                                <img
                                    src={venue.image}
                                    alt={venue.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    referrerPolicy="no-referrer"
                                />
                            </div>
                            <div className="p-4">
                                <h4 className="text-lg font-bold text-brand-ink mb-1 group-hover:text-brand-accent transition-colors line-clamp-1">{venue.name}</h4>
                                <p className="text-sm text-gray-400 mb-3">{venue.location}</p>
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-3.5 h-3.5 ${i < Math.floor(venue.rating) ? 'fill-brand-accent text-brand-accent' : 'text-gray-200'}`}
                                        />
                                    ))}
                                    <span className="text-xs font-bold text-gray-400 ml-2">{venue.rating}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HandpickedCollections;
