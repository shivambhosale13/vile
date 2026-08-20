'use client';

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

  // Days matrix for June 2026
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);

  const bookedDates = [16, 17];
  const selectedRange = [15, 18];

  return (
    <div className="bg-[#0C1E12] rounded-3xl overflow-hidden border border-[#1C4628] shadow-2xl text-white">
      {/* Top Header Badge */}
      <div className="bg-[#1E5631] px-6 py-3.5 text-white flex items-center justify-between">
        <span className="font-bold text-xs uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full text-white">
          AVAILABILITY CALENDAR
        </span>
      </div>

      <div className="p-6 space-y-6">
        {/* Title & Price Header */}
        <div className="flex items-center justify-between border-b border-[#1C4628] pb-4">
          <h3 className="font-serif-heading text-xl font-bold text-white">Valley View Villa</h3>
          <div className="text-right">
            <span className="text-xl font-extrabold text-emerald-400">₹6,000</span>
            <span className="text-xs text-slate-400"> / night</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Main Calendar View */}
          <div className="lg:col-span-2 space-y-4">
            {/* Month Nav & Legend */}
            <div className="flex items-center justify-between">
              <button className="p-1.5 rounded-lg border border-[#1C4628] bg-[#122D1C] text-slate-300 hover:text-white">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <h4 className="font-bold text-sm text-white">{currentMonth}</h4>
              <button className="p-1.5 rounded-lg border border-[#1C4628] bg-[#122D1C] text-slate-300 hover:text-white">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Weekdays */}
            <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-bold text-emerald-400 uppercase">
              <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
            </div>

            {/* Matrix */}
            <div className="grid grid-cols-7 gap-2 text-center text-xs">
              <div />
              {daysInMonth.map((day) => {
                const isBooked = bookedDates.includes(day);
                const isCheckInDay = day === 15;
                const isCheckOutDay = day === 18;

                let style = 'bg-[#122D1C] text-slate-200 hover:bg-[#1E5631] cursor-pointer border border-[#1C4628]';

                if (isBooked) {
                  style = 'bg-red-950/50 text-red-400 font-bold border border-red-800/60 cursor-not-allowed';
                } else if (isCheckInDay || isCheckOutDay) {
                  style = 'bg-[#1E5631] text-white font-bold shadow-md shadow-[#1E5631]/40 scale-105 border border-emerald-400';
                } else if (day > 15 && day < 18) {
                  style = 'bg-[#1E5631]/40 text-emerald-300 font-bold border-y border-[#1E5631]';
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
          <div className="space-y-4 bg-[#122D1C] p-5 rounded-2xl border border-[#1C4628]">
            {/* Color Legend */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-md bg-[#122D1C] border border-[#1C4628] inline-block" />
                <span className="text-slate-300">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-md bg-red-950/60 border border-red-800 inline-block" />
                <span className="text-red-400 font-medium">Booked</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded-md bg-[#1E5631] inline-block" />
                <span className="text-emerald-400 font-bold">Selected</span>
              </div>
            </div>

            <hr className="border-[#1C4628]" />

            {/* Selected Summary */}
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-400 block">Check-in</span>
                <strong className="text-white text-sm">15 Jun 2026</strong>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-400 block">Check-out</span>
                <strong className="text-white text-sm">18 Jun 2026</strong>
              </div>

              <div className="pt-2 border-t border-[#1C4628] flex justify-between items-center font-bold">
                <span className="text-slate-400">Total Nights:</span>
                <span className="text-emerald-400 text-sm">3 Nights</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
