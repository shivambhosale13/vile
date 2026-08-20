import React, { useState } from 'react';
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  isBefore,
  isAfter,
  parseISO,
} from 'date-fns';
import { ChevronLeft, ChevronRight, Info, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { getVillaCalendarMap, isDateRangeAvailable } from '../../lib/storage';

interface AvailabilityCalendarProps {
  villaId: string;
  selectedCheckIn?: string;
  selectedCheckOut?: string;
  onSelectDates: (checkIn: string, checkOut: string) => void;
}

export const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({
  villaId,
  selectedCheckIn,
  selectedCheckOut,
  onSelectDates,
}) => {
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [hoverDate, setHoverDate] = useState<Date | null>(null);
  const [internalCheckIn, setInternalCheckIn] = useState<string | null>(selectedCheckIn || null);
  const [internalCheckOut, setInternalCheckOut] = useState<string | null>(selectedCheckOut || null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const calendarMap = getVillaCalendarMap(villaId);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const handleDateClick = (day: Date) => {
    setErrorMsg(null);
    const dayStr = format(day, 'yyyy-MM-dd');
    const dayStatus = calendarMap[dayStr]?.status;

    if (isBefore(day, today)) {
      setErrorMsg('Cannot select past dates.');
      return;
    }

    if (dayStatus === 'booked' || dayStatus === 'pending') {
      setErrorMsg('This date is unavailable (Booked/Pending). Please choose another date.');
      return;
    }

    // Step 1: If no check-in set OR both check-in & check-out set, start fresh
    if (!internalCheckIn || (internalCheckIn && internalCheckOut)) {
      setInternalCheckIn(dayStr);
      setInternalCheckOut(null);
    } else if (internalCheckIn && !internalCheckOut) {
      // Step 2: Selecting check-out
      const checkInDateObj = new Date(internalCheckIn);

      if (isBefore(day, checkInDateObj)) {
        // Reset check-in to this earlier day
        setInternalCheckIn(dayStr);
        setInternalCheckOut(null);
      } else if (isSameDay(day, checkInDateObj)) {
        setErrorMsg('Check-out must be at least 1 day after Check-in.');
      } else {
        // Verify no booked dates exist in between checkIn and selected checkOut
        const check = isDateRangeAvailable(villaId, internalCheckIn, dayStr);
        if (!check.available) {
          setErrorMsg('The selected range contains unavailable dates. Please choose continuous available dates.');
        } else {
          setInternalCheckOut(dayStr);
          onSelectDates(internalCheckIn, dayStr);
        }
      }
    }
  };

  // Render days array
  const rows = [];
  let days = [];
  let day = startDate;

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      const dayFormatted = format(day, 'yyyy-MM-dd');
      const isCurrentMonth = isSameMonth(day, monthStart);
      const isPast = isBefore(day, today);
      const bookedData = calendarMap[dayFormatted];

      const isCheckInDay = internalCheckIn === dayFormatted;
      const isCheckOutDay = internalCheckOut === dayFormatted;
      
      const isInRange =
        internalCheckIn &&
        internalCheckOut &&
        isAfter(day, new Date(internalCheckIn)) &&
        isBefore(day, new Date(internalCheckOut));

      let bgClass = 'bg-emerald-950/20 text-emerald-300 hover:bg-emerald-800/40 cursor-pointer border border-emerald-900/30';
      let statusDot = '🟢';

      if (isPast) {
        bgClass = 'bg-slate-900/40 text-slate-600 opacity-40 cursor-not-allowed border border-transparent';
        statusDot = '';
      } else if (bookedData?.status === 'booked') {
        bgClass = 'bg-red-950/40 text-red-400 font-semibold cursor-not-allowed border border-red-900/40';
        statusDot = '🔴';
      } else if (bookedData?.status === 'pending') {
        bgClass = 'bg-amber-950/40 text-amber-400 font-semibold cursor-not-allowed border border-amber-900/40';
        statusDot = '🟡';
      }

      if (isCheckInDay || isCheckOutDay) {
        bgClass = 'bg-amber-500 text-slate-950 font-bold border-2 border-amber-400 shadow-lg shadow-amber-500/30 scale-105 z-10';
      } else if (isInRange) {
        bgClass = 'bg-amber-500/20 text-amber-300 font-medium border-y border-amber-500/40';
      }

      const currentDayCopy = day;

      days.push(
        <div
          key={dayFormatted}
          onClick={() => handleDateClick(currentDayCopy)}
          className={`h-12 rounded-xl flex flex-col items-center justify-center relative transition-all text-xs font-semibold ${bgClass} ${
            !isCurrentMonth ? 'opacity-30' : ''
          }`}
          title={
            bookedData
              ? `Date: ${dayFormatted} (${bookedData.status.toUpperCase()})`
              : `Date: ${dayFormatted} (AVAILABLE)`
          }
        >
          <span>{format(day, 'd')}</span>
          {statusDot && !isCheckInDay && !isCheckOutDay && (
            <span className="text-[8px] absolute bottom-1">{statusDot}</span>
          )}
          {isCheckInDay && <span className="text-[9px] font-extrabold uppercase leading-none mt-0.5">In</span>}
          {isCheckOutDay && <span className="text-[9px] font-extrabold uppercase leading-none mt-0.5">Out</span>}
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(
      <div key={day.toString()} className="grid grid-cols-7 gap-2">
        {days}
      </div>
    );
    days = [];
  }

  return (
    <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-4">
      {/* Calendar Header & Legend */}
      <div className="flex items-center justify-between">
        <h4 className="text-base font-bold text-white flex items-center gap-2">
          <span>{format(currentMonth, 'MMMM yyyy')}</span>
        </h4>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevMonth}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={nextMonth}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Color Legend */}
      <div className="flex items-center justify-between text-[11px] bg-slate-900/90 p-2.5 rounded-xl border border-slate-800">
        <span className="flex items-center gap-1 text-emerald-400">🟢 Available</span>
        <span className="flex items-center gap-1 text-amber-400">🟡 Pending</span>
        <span className="flex items-center gap-1 text-red-400">🔴 Booked</span>
      </div>

      {/* Error / Alert Message */}
      {errorMsg && (
        <div className="p-3 rounded-xl bg-red-950/60 border border-red-800 text-red-300 text-xs flex items-center gap-2 animate-bounce">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-2 text-center text-[11px] font-bold text-slate-400 uppercase tracking-wider">
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
      </div>

      {/* Calendar Days Matrix */}
      <div className="space-y-2">{rows}</div>

      {/* Selection Summary */}
      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
        <div>
          <span className="text-slate-400 block text-[10px]">SELECTED DATES:</span>
          {internalCheckIn && internalCheckOut ? (
            <span className="text-amber-300 font-bold">
              {internalCheckIn} → {internalCheckOut}
            </span>
          ) : internalCheckIn ? (
            <span className="text-emerald-400 font-medium">Check-in: {internalCheckIn} (Select Check-out)</span>
          ) : (
            <span className="text-slate-500 italic">Click on calendar to pick Check-in date</span>
          )}
        </div>

        {internalCheckIn && (
          <button
            type="button"
            onClick={() => {
              setInternalCheckIn(null);
              setInternalCheckOut(null);
              setErrorMsg(null);
            }}
            className="text-[11px] text-slate-400 hover:text-white underline"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
};
