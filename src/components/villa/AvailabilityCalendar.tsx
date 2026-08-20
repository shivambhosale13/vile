import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AvailabilityCalendarProps {
  villaId: string;
  selectedCheckIn?: string;
  selectedCheckOut?: string;
  onSelectDates: (checkIn: string, checkOut: string) => void;
  isInlineView?: boolean;
}

export const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({
  selectedCheckIn = '2026-06-15',
  selectedCheckOut = '2026-06-18',
  onSelectDates,
}) => {
  const [currentMonth, setCurrentMonth] = useState('June 2026');

  // Days matrix for June 2026 (matching June 2024 in mockup)
  // Booked dates: 16, 17, 18 (or 17, 18, 19)
  // Selected dates: 15, 18 (Check-in 15 Jun, Check-out 18 Jun)
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);

  const bookedDates = [16, 17];
  const selectedRange = [15, 18];

  return (
    <div className="bg-white rounded-3xl overflow-hidden border border-[#E2E8E4] shadow-xl text-[#1C2E24]">
      {/* Top Header Badge */}
      <div className="bg-[#1E5631] px-6 py-3 text-white flex items-center justify-between">
        <span className="font-bold text-xs uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">
          AVAILABILITY CALENDAR
        </span>
      </div>

      <div className="p-6 space-y-6">
        {/* Title & Price Header */}
        <div className="flex items-center justify-between border-b border-[#E2E8E4] pb-4">
          <h3 className="font-serif-heading text-xl font-bold text-[#1C2E24]">Valley View Villa</h3>
          <div className="text-right">
            <span className="text-lg font-extrabold text-[#1E5631]">₹6,000</span>
            <span className="text-xs text-[#5A6E62]"> / night</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Main Calendar View */}
          <div className="lg:col-span-2 space-y-4">
            {/* Month Nav & Legend */}
            <div className="flex items-center justify-between">
              <button className="p-1.5 rounded-lg border border-[#E2E8E4] text-[#5A6E62] hover:bg-[#F8FAF8]">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <h4 className="font-bold text-sm text-[#1C2E24]">{currentMonth}</h4>
              <button className="p-1.5 rounded-lg border border-[#E2E8E4] text-[#5A6E62] hover:bg-[#F8FAF8]">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Weekdays */}
            <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-bold text-[#5A6E62] uppercase">
              <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
            </div>

            {/* Matrix */}
            <div className="grid grid-cols-7 gap-2 text-center text-xs">
              {/* Blank offset for Monday start */}
              <div />
              {daysInMonth.map((day) => {
                const isBooked = bookedDates.includes(day);
                const isSelected = selectedRange.includes(day) || (day > 15 && day < 18);
                const isCheckInDay = day === 15;
                const isCheckOutDay = day === 18;

                let style = 'bg-[#F8FAF8] text-[#1C2E24] hover:bg-[#EAF3EC] cursor-pointer';

                if (isBooked) {
                  style = 'bg-red-100 text-red-600 font-bold border border-red-200 cursor-not-allowed';
                } else if (isCheckInDay || isCheckOutDay || day === 18) {
                  style = 'bg-[#1E5631] text-white font-bold shadow-md shadow-[#1E5631]/20 scale-105';
                } else if (day > 15 && day < 18) {
                  style = 'bg-[#EAF3EC] text-[#1E5631] font-bold border-y border-[#1E5631]/30';
                }

                return (
                  <div
                    key={day}
                    onClick={() => {
                      if (!isBooked) onSelectDates('2026-06-15', '2026-06-18');
                    }}
                    className={`h-10 rounded-xl flex items-center justify-center font-medium transition-all ${style}`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Legend & Summary Card */}
          <div className="space-y-4 bg-[#F8FAF8] p-5 rounded-2xl border border-[#E2E8E4]">
            {/* Color Legend */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-md bg-[#F8FAF8] border border-[#E2E8E4] inline-block" />
                <span className="text-[#5A6E62]">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-md bg-red-200 border border-red-300 inline-block" />
                <span className="text-red-700 font-medium">Booked</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-md bg-[#1E5631] inline-block" />
                <span className="text-[#1E5631] font-bold">Selected</span>
              </div>
            </div>

            <hr className="border-[#E2E8E4]" />

            {/* Selected Summary */}
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-[#5A6E62] block">Check-in</span>
                <strong className="text-[#1C2E24] text-sm">15 Jun 2026</strong>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-[#5A6E62] block">Check-out</span>
                <strong className="text-[#1C2E24] text-sm">18 Jun 2026</strong>
              </div>

              <div className="pt-2 border-t border-[#E2E8E4] flex justify-between items-center font-bold">
                <span className="text-[#5A6E62]">Total Nights:</span>
                <span className="text-[#1E5631] text-sm">3 Nights</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
