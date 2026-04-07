import React, { useState, useEffect } from "react";
import { Calendar, X } from "lucide-react";

interface DateSelectionProps {
  startDate: string;
  endDate: string;
  onDatesChange: (start: string, end: string) => void;
  variant?: 'default' | 'home';
}

export default function DateSelection({ startDate, endDate, onDatesChange, variant = 'default' }: DateSelectionProps) {
  const [days, setDays] = useState<number | null>(null);

  // Calculate days difference when dates change
  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);

      // Reset if end date is before start date
      if (end < start) {
        onDatesChange(startDate, "");
        setDays(null);
        return;
      }

      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDays(diffDays);
    } else {
      setDays(null);
    }
  }, [startDate, endDate, onDatesChange]);

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDatesChange("", "");
  };

  // Get today's date in YYYY-MM-DD format for min attribute
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="flex flex-col md:flex-row gap-2 w-full">
      {/*  */}
      <div className="bg-white border border-gray-100 rounded-xl px-4 py-2.5 flex flex-col gap-0.5 shadow-sm hover:border-brand-accent transition-colors cursor-pointer relative group flex-1 min-h-[56px] justify-center">
        <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400 opacity-70">From</span>
        <div className="flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-brand-accent shrink-0" />
          <div className="relative w-full">
            <input
              type="date"
              value={startDate}
              min={today}
              onChange={(e) => onDatesChange(e.target.value, endDate)}
              className="text-xs font-bold outline-none w-full bg-transparent cursor-pointer text-brand-ink appearance-none min-h-[16px]"
            />
            {!startDate && (
              <div className="absolute inset-0 pointer-events-none flex items-center bg-white text-gray-400 text-xs font-medium">
                Add date
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Check-out */}
      <div className="bg-white border border-gray-100 rounded-xl px-4 py-2.5 flex flex-col gap-0.5 shadow-sm hover:border-brand-accent transition-colors cursor-pointer relative group flex-1 min-h-[56px] justify-center">
        <div className="flex justify-between items-center w-full">
          <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400 opacity-70">To</span>
          {days !== null && days > 0 && (
            <span className="text-[8px] font-bold text-brand-accent bg-brand-accent/5 px-1.5 py-0.5 rounded-full">
              {days} {days === 1 ? 'Night' : 'Nights'}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 relative pr-5">
          <Calendar className="w-3.5 h-3.5 text-brand-accent shrink-0" />
          <div className="relative w-full">
            <input
              type="date"
              value={endDate}
              min={startDate || today}
              disabled={!startDate}
              onChange={(e) => onDatesChange(startDate, e.target.value)}
              className={"text-xs font-bold outline-none w-full bg-transparent cursor-pointer appearance-none min-h-[16px] " + (!startDate ? 'opacity-50 cursor-not-allowed' : 'text-brand-ink')}
            />
            {!endDate && (
              <div className={"absolute inset-0 pointer-events-none flex items-center bg-white text-xs font-medium " + (!startDate ? 'text-gray-300' : 'text-gray-400')}>
                Add date
              </div>
            )}
          </div>

          {(startDate || endDate) && (
            <button
              onClick={handleClear}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500 transition-colors bg-white z-10 p-0.5"
              title="Clear dates"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      <style>{`
        /* Hide native date picker icon in Webkit browsers but keep functionality */
        input[type="date"]::-webkit-calendar-picker-indicator {
            background: transparent;
            bottom: 0;
            color: transparent;
            cursor: pointer;
            height: auto;
            left: 0;
            position: absolute;
            right: 0;
            top: 0;
            width: auto;
            z-index: 10;
        }
      `}</style>
    </div >
  );
}
