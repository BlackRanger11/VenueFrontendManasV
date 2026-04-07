import React, { useState, useRef, useEffect } from "react";
import { MapPin, ChevronRight, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Hardcoded data for Indian States and Cities
const INDIA_LOCATIONS: Record<string, string[]> = {
  "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik"],
  "Karnataka": ["Bangalore", "Mysore", "Hubli", "Mangalore"],
  "Delhi": ["New Delhi", "Dwarka", "Rohini"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
  "West Bengal": ["Kolkata", "Darjeeling", "Howrah"],
  "Rajasthan": ["Jaipur", "Udaipur", "Jodhpur"],
  "Telangana": ["Hyderabad", "Warangal"],
  "Kerala": ["Kochi", "Thiruvananthapuram", "Kozhikode"],
  "Uttar Pradesh": ["Lucknow", "Noida", "Agra", "Kanpur"]
};

interface LocationDropdownProps {
  selectedLocation: string;
  onSelect: (location: string) => void;
  variant?: 'default' | 'home';
}

export default function LocationDropdown({ selectedLocation, onSelect, variant = 'default' }: LocationDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        // Reset view to states if closed without picking a city
        setTimeout(() => setSelectedState(null), 200);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleStateClick = (state: string) => {
    setSelectedState(state);
  };

  const handleCityClick = (city: string) => {
    onSelect(`${city}, ${selectedState}`);
    setIsOpen(false);
    setTimeout(() => setSelectedState(null), 200); // Reset for next open
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect("");
    setSelectedState(null);
  };

  return (
    <div className="relative w-full" ref={dropdownRef} onClick={() => setIsOpen(true)}>
      <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400 opacity-70">Destination</span>
      <div className="flex items-center gap-2 relative mt-0.5">
        <MapPin className="w-3.5 h-3.5 text-brand-accent shrink-0" />
        <input
          type="text"
          placeholder="Where to?"
          value={selectedLocation}
          readOnly
          className="text-xs font-bold outline-none w-full bg-transparent cursor-pointer truncate pr-5 text-brand-ink"
        />
        {selectedLocation && (
          <button
            onClick={handleClear}
            className="absolute right-0 text-gray-300 hover:text-gray-500 transition-colors p-0.5"
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          </button>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: variant === 'home' ? -10 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: variant === 'home' ? -10 : 10 }}
            transition={{ duration: 0.2 }}
            className={`absolute ${variant === 'home' ? 'bottom-[calc(100%+16px)]' : 'top-[calc(100%+16px)]'} left-0 w-[240px] bg-white rounded-2xl shadow-[0_15px_40px_-15px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden z-50 p-1`}
          >
            {/* Header / Back button */}
            <div className="flex items-center gap-2 p-1.5 mb-1 border-b border-gray-50">
              {selectedState && (
                <button
                  onClick={(e) => { e.stopPropagation(); setSelectedState(null); }}
                  className="p-1 hover:bg-gray-100 rounded-lg text-gray-500 transition-colors"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                </button>
              )}
              <span className="text-[9px] font-bold text-gray-400 opacity-60 uppercase tracking-widest">
                {selectedState ? selectedState : 'Select state'}
              </span>
            </div>

            <div className="max-h-[200px] overflow-y-auto pr-1 select-none custom-scrollbar">
              {!selectedState ? (
                // State List
                <div className="flex flex-col gap-0.5">
                  {Object.keys(INDIA_LOCATIONS).map((state) => (
                    <div
                      key={state}
                      onClick={(e) => { e.stopPropagation(); handleStateClick(state); }}
                      className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group"
                    >
                      <span className="text-xs font-medium text-brand-ink">{state}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-brand-accent transition-colors" />
                    </div>
                  ))}
                </div>
              ) : (
                // City List
                <div className="flex flex-col gap-0.5">
                  {INDIA_LOCATIONS[selectedState].map((city) => {
                    const fullLocation = `${city}, ${selectedState}`;
                    const isSelected = selectedLocation === fullLocation;
                    return (
                      <div
                        key={city}
                        onClick={(e) => { e.stopPropagation(); handleCityClick(city); }}
                        className={"flex items-center justify-between p-2 rounded-xl cursor-pointer transition-colors " + (isSelected ? 'bg-brand-accent/5' : 'hover:bg-gray-50')}
                      >
                        <span className={"text-xs " + (isSelected ? 'font-medium text-brand-accent' : 'text-brand-ink')}>{city}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-brand-accent" />}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <style>{`
              .custom-scrollbar::-webkit-scrollbar {
                width: 4px;
              }
              .custom-scrollbar::-webkit-scrollbar-track {
                background: transparent;
              }
              .custom-scrollbar::-webkit-scrollbar-thumb {
                background-color: #E5E7EB;
                border-radius: 20px;
              }
            `}</style>
          </motion.div>
        )}
      </AnimatePresence>
    </div >
  );
}
