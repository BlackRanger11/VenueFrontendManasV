import { useState } from "react";
import { Search, Users, RotateCcw, MapPin, ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import LocationDropdown from "./LocationDropdown";
import DateSelection from "./DateSelection";
import GuestsDropdown from "./GuestsDropdown";

const SearchBar = ({ onSearch, variant = 'default' }: { onSearch?: (params: any) => void; variant?: 'default' | 'home' }) => {
    const [location, setLocation] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [rooms, setRooms] = useState(1);
    const [adults, setAdults] = useState(2);
    const [children, setChildren] = useState(0);

    const handleSearch = () => {
        if (onSearch) {
            onSearch({ location, startDate, endDate, rooms, adults, children });
        }
    };

    const handleReset = () => {
        setLocation("");
        setStartDate("");
        setEndDate("");
        setRooms(1);
        setAdults(2);
        setChildren(0);
    };

    const handleGuestsChange = (r: number, a: number, c: number) => {
        setRooms(r);
        setAdults(a);
        setChildren(c);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col xl:flex-row items-stretch gap-3 w-full"
        >
            <div className={`flex-grow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2`}>
                {/* Destination */}
                <div className="bg-white border border-gray-100 rounded-xl px-4 py-2.5 flex flex-col gap-0.5 shadow-sm hover:border-brand-accent transition-colors cursor-pointer relative lg:col-span-1 min-h-[56px] justify-center">
                    <LocationDropdown selectedLocation={location} onSelect={setLocation} variant={variant} />
                </div>

                {/* Dates (Check-in & Check-out) */}
                <div className="lg:col-span-3 contents sm:flex gap-2">
                    <DateSelection
                        startDate={startDate}
                        endDate={endDate}
                        onDatesChange={(start, end) => {
                            setStartDate(start);
                            setEndDate(end);
                        }}
                        variant={variant}
                    />
                </div>

                {/* Guests */}
                <div className="bg-white border border-gray-100 rounded-xl px-4 py-2.5 flex flex-col gap-0.5 shadow-sm hover:border-brand-accent transition-colors cursor-pointer lg:col-span-1 min-h-[56px] justify-center">
                    <GuestsDropdown
                        rooms={rooms}
                        adults={adults}
                        children={children}
                        onChange={handleGuestsChange}
                        disabled={!location || !startDate || !endDate}
                        variant={variant}
                    />
                </div>

                {/* Search / Refresh Actions */}
                <div className="flex items-center gap-2 lg:col-span-1 min-h-[56px]">
                    <button
                        onClick={handleReset}
                        className="bg-brand-accent/5 text-brand-accent hover:bg-brand-accent/10 h-full aspect-square rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm border border-brand-accent/5"
                        title="Reset search"
                    >
                        <RotateCcw className="w-4 h-4" />
                    </button>
                    <button
                        onClick={handleSearch}
                        className="bg-brand-ink text-white hover:bg-brand-accent flex-grow h-full rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm font-bold text-[11px] uppercase tracking-widest"
                    >
                        Search
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default SearchBar;
