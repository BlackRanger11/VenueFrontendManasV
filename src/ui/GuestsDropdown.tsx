import React, { useState, useRef, useEffect } from "react";
import { Users, Minus, Plus, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GuestsDropdownProps {
    rooms: number;
    adults: number;
    children: number;
    onChange: (rooms: number, adults: number, children: number) => void;
    disabled?: boolean;
    variant?: 'default' | 'home';
}

export default function GuestsDropdown({ rooms, adults, children, onChange, disabled, variant = 'default' }: GuestsDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const updateValue = (type: 'rooms' | 'adults' | 'children', delta: number) => {
        const newValue = {
            rooms,
            adults,
            children,
            [type]: Math.max(type === 'children' ? 0 : 1, (type === 'rooms' ? rooms : type === 'adults' ? adults : children) + delta)
        };
        onChange(newValue.rooms, newValue.adults, newValue.children);
    };

    const totalGuests = adults + children;
    const displayString = variant === 'home'
        ? `${totalGuests} guest${totalGuests !== 1 ? 's' : ''}`
        : `${rooms} room${rooms > 1 ? 's' : ''}, ${totalGuests} guest${totalGuests !== 1 ? 's' : ''}`;

    // Local input state to allow editing (including empty) without jumping values
    const [inputValue, setInputValue] = useState<string>(String(totalGuests));

    useEffect(() => {
        setInputValue(String(totalGuests));
    }, [totalGuests]);

    const commitInputValue = () => {
        let v = Number(inputValue);
        if (Number.isNaN(v)) v = 0;
        v = Math.max(0, Math.floor(v));
        onChange(rooms, v, 0);
        setInputValue(String(v));
    };

    // helper updates total guests when using +/- inside open dropdown
    const updateTotalGuests = (delta: number) => {
        const newTotal = Math.max(1, totalGuests + delta);
        onChange(rooms, newTotal, 0);
    };

    useEffect(() => {
        if (disabled) setIsOpen(false);
    }, [disabled]);

    return (
        <div className="relative w-full" ref={dropdownRef}>
            {variant === 'home' ? (
                <div className={`transition-all duration-300 ${disabled ? 'opacity-40' : ''}`} title={disabled ? "Please select destination and dates first" : ""}>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400 opacity-70">Guests</span>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                            <div className="flex items-center gap-2">
                            <Users className={`w-3.5 h-3.5 ${disabled ? 'text-gray-300' : 'text-brand-accent'}`} />
                            <input
                                type="number"
                                min={0}
                                value={inputValue}
                                disabled={disabled}
                                onChange={(e) => setInputValue(e.target.value)}
                                onBlur={commitInputValue}
                                onKeyDown={(e) => { if (e.key === 'Enter') { commitInputValue(); (e.target as HTMLInputElement).blur(); } }}
                                className={`text-sm font-bold ${disabled ? 'text-gray-400' : 'text-brand-ink'} w-20 bg-transparent outline-none`}
                            />
                        </div>
                    </div>
                </div>
            ) : (
                <div
                    className={`transition-all duration-300 ${disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer group'}`}
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    title={disabled ? "Please select destination and dates first" : ""}
                >
                    <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400 opacity-70">Rooms & Guests</span>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                        <div className="flex items-center gap-2">
                            <Users className={`w-3.5 h-3.5 ${disabled ? 'text-gray-300' : 'text-brand-accent'}`} />
                            <span className={`text-xs font-bold ${disabled ? 'text-gray-400' : 'text-brand-ink'}`}>{displayString}</span>
                        </div>
                        <ChevronDown className={`w-3.5 h-3.5 text-gray-300 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-ink' : (!disabled && 'group-hover:text-brand-ink')}`} />
                    </div>
                </div>
            )}

            <AnimatePresence>
                {!disabled && isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: variant === 'home' ? -10 : 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: variant === 'home' ? -10 : 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className={`absolute ${variant === 'home' ? 'bottom-[calc(100%+16px)]' : 'top-[calc(100%+16px)]'} right-0 md:left-0 w-[280px] bg-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden z-50 p-6 space-y-6`}
                    >
                        {variant === 'home' ? (
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-brand-ink">Guests</p>
                                    <p className="text-[11px] text-gray-400">Total guests</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => updateTotalGuests(-1)}
                                        disabled={totalGuests <= 1}
                                        className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <Minus className="w-3.5 h-3.5 text-brand-ink" />
                                    </button>
                                    <span className="text-sm font-bold w-6 text-center">{totalGuests}</span>
                                    <button
                                        onClick={() => updateTotalGuests(1)}
                                        className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                    >
                                        <Plus className="w-3.5 h-3.5 text-brand-ink" />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                {/* Rooms */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-bold text-brand-ink">Rooms</p>
                                        <p className="text-[11px] text-gray-400">Minimum 1 room</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => updateValue('rooms', -1)}
                                            disabled={rooms <= 1}
                                            className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                        >
                                            <Minus className="w-3.5 h-3.5 text-brand-ink" />
                                        </button>
                                        <span className="text-sm font-bold w-4 text-center">{rooms}</span>
                                        <button
                                            onClick={() => updateValue('rooms', 1)}
                                            className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                        >
                                            <Plus className="w-3.5 h-3.5 text-brand-ink" />
                                        </button>
                                    </div>
                                </div>

                                {/* Adults */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-bold text-brand-ink">Adults</p>
                                        <p className="text-[11px] text-gray-400">Ages 13 or above</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => updateValue('adults', -1)}
                                            disabled={adults <= 1}
                                            className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                        >
                                            <Minus className="w-3.5 h-3.5 text-brand-ink" />
                                        </button>
                                        <span className="text-sm font-bold w-4 text-center">{adults}</span>
                                        <button
                                            onClick={() => updateValue('adults', 1)}
                                            className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                        >
                                            <Plus className="w-3.5 h-3.5 text-brand-ink" />
                                        </button>
                                    </div>
                                </div>

                                {/* Children */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-bold text-brand-ink">Children</p>
                                        <p className="text-[11px] text-gray-400">Ages 2–12</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <button
                                            onClick={() => updateValue('children', -1)}
                                            disabled={children <= 0}
                                            className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                                        >
                                            <Minus className="w-3.5 h-3.5 text-brand-ink" />
                                        </button>
                                        <span className="text-sm font-bold w-4 text-center">{children}</span>
                                        <button
                                            onClick={() => updateValue('children', 1)}
                                            className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                        >
                                            <Plus className="w-3.5 h-3.5 text-brand-ink" />
                                        </button>
                                    </div>
                                </div>
                            </>
                        )}

                        <button
                            onClick={() => setIsOpen(false)}
                            className="w-full py-3 bg-brand-ink text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-brand-accent transition-colors mt-2"
                        >
                            Done
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
