'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, parseISO } from 'date-fns';

interface AvailabilityCalendarProps {
  villaId: string;
  selectedCheckIn?: string;
  selectedCheckOut?: string;
  onSelectDates: (checkIn: string, checkOut: string) => void;
  isInlineView?: boolean;
}

export const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({
  selectedCheckIn = '2026-08-25',
  selectedCheckOut = '2026-08-28',
  onSelectDates,
}) => {
  const [currentMonth, setCurrentMonth] = useState('August 2026');
  const [startDay, setStartDay] = useState<number>(25);
  const [endDay, setEndDay] = useState<number>(28);

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);
  const bookedDates = [10, 11, 12];

  const handleDateClick = (day: number) => {
    if (bookedDates.includes(day)) return;

    if (!startDay || (startDay && endDay)) {
      setStartDay(day);
      setEndDay(day + 3 <= 31 ? day + 3 : 31);
      const inStr = `2026-08-${String(day).padStart(2, '0')}`;
      const outStr = `2026-08-${String(Math.min(31, day + 3)).padStart(2, '0')}`;
      onSelectDates(inStr, outStr);
    } else if (day > startDay) {
      setEndDay(day);
      const inStr = `2026-08-${String(startDay).padStart(2, '0')}`;
      const outStr = `2026-08-${String(day).padStart(2, '0')}`;
      onSelectDates(inStr, outStr);
    }
  };

  const formatDateDisplay = (dateStr: string) => {
    try {
      return format(parseISO(dateStr), 'dd MMM yyyy');
    } catch {
      return dateStr;
    }
  };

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
          <h3 className="font-serif-heading text-xl font-bold text-white">Le Villa Supreme</h3>
          <div className="text-right">
            <span className="text-xl font-extrabold text-emerald-400">₹6,000</span>
            <span className="text-xs text-slate-400"> / night</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Main Calendar View */}
          <div className="lg:col-span-2 space-y-4">
            {/* Month Nav */}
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
                const isCheckInDay = day === startDay;
                const isCheckOutDay = day === endDay;
                const isInRange = day > startDay && day < endDay;

                let style = 'bg-[#122D1C] text-slate-200 hover:bg-[#1E5631] cursor-pointer border border-[#1C4628]';

                if (isBooked) {
                  style = 'bg-red-950/50 text-red-400 font-bold border border-red-800/60 cursor-not-allowed';
                } else if (isCheckInDay || isCheckOutDay) {
                  style = 'bg-[#1E5631] text-white font-bold shadow-md shadow-[#1E5631]/40 scale-105 border border-emerald-400';
                } else if (isInRange) {
                  style = 'bg-[#1E5631]/40 text-emerald-300 font-bold border-y border-[#1E5631]';
                }

                return (
                  <div
                    key={day}
                    onClick={() => handleDateClick(day)}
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
                <span className="text-emerald-400 font-bold">Selected Range</span>
              </div>
            </div>

            <hr className="border-[#1C4628]" />

            {/* Selected Summary */}
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-400 block">Selected Check-in</span>
                <strong className="text-white text-sm">{formatDateDisplay(selectedCheckIn)}</strong>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-400 block">Selected Check-out</span>
                <strong className="text-white text-sm">{formatDateDisplay(selectedCheckOut)}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
