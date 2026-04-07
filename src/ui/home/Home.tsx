import Navbar from "../navbar";
import HeroSection from "./HeroSection";
import CategorySelector from "./CategorySelector";
import DiscoverSection from "./DiscoverSection";
import PopularVenues from "./PopularVenues";
import HandpickedCollections from "./HandpickedCollections";
import TripPlanner from "./TripPlanner";
import TestimonialsSection from "./TestimonialsSection";
import Footer from "../Footer";

const Home = () => {
    return (
        <div className="min-h-screen bg-white text-brand-ink font-sans selection:bg-brand-accent selection:text-white">
            <Navbar />

            <main>
                <HeroSection />
                <CategorySelector />
                <DiscoverSection />
                <PopularVenues />
                <HandpickedCollections />
                <TripPlanner />
                <TestimonialsSection />
            </main>

            <Footer variant="default" />
        </div>
    );
};

export default Home;
