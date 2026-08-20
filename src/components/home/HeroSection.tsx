import React, { useState } from 'react';
import { Calendar as CalendarIcon, Users, ArrowRight, ShieldCheck, MapPin, Sparkles, Star } from 'lucide-react';
import type { Villa } from '../../types';
import { format, addDays } from 'date-fns';

interface HeroSectionProps {
  villas: Villa[];
  onSearchAvailability: (villaId: string, checkIn: string, checkOut: string, guests: number) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ villas, onSearchAvailability }) => {
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const tomorrowStr = format(addDays(new Date(), 2), 'yyyy-MM-dd');

  const [selectedVillaId, setSelectedVillaId] = useState<string>(villas[0]?.id || '');
  const [checkInDate, setCheckInDate] = useState<string>(todayStr);
  const [checkOutDate, setCheckOutDate] = useState<string>(tomorrowStr);
  const [guestsCount, setGuestsCount] = useState<number>(4);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchAvailability(selectedVillaId, checkInDate, checkOutDate, guestsCount);
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Media Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=2000&q=85"
          alt="Le Villa Luxury Resort Background"
          className="w-full h-full object-cover scale-105 filter brightness-[0.4] contrast-[1.1] transition-transform duration-10000 ease-out animate-pulse-glow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1320] via-[#0B1320]/60 to-black/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-12">
        {/* Rating Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-md shadow-lg shadow-amber-500/10">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>5-Star Luxury Private Pool Villas</span>
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
        </div>

        {/* Hero Headlines */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 max-w-5xl mx-auto leading-[1.1]">
          Where Serene Nature Meets{' '}
          <span className="text-gradient-gold">Opulent Luxury</span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
          Unwind in exclusive cliffside private pool villas, temperature-controlled hydro spas, and bespoke personal butler service in the Western Ghats.
        </p>

        {/* Quick Search Availability Widget */}
        <div className="max-w-4xl mx-auto glass-panel rounded-3xl p-4 sm:p-6 shadow-2xl border border-slate-700/60 relative z-20">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-4 px-2">
            <Sparkles className="w-4 h-4" />
            <span>Instant Availability Check & Booking Request</span>
          </div>

          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Villa Selection */}
            <div className="flex flex-col text-left bg-slate-900/90 rounded-2xl p-3 border border-slate-800 focus-within:border-emerald-500/60 transition-colors">
              <label className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1">Select Villa</label>
              <select
                value={selectedVillaId}
                onChange={(e) => setSelectedVillaId(e.target.value)}
                className="bg-transparent text-white text-sm font-semibold focus:outline-none cursor-pointer"
              >
                {villas.map((v) => (
                  <option key={v.id} value={v.id} className="bg-slate-900 text-white">
                    {v.name} (₹{v.pricePerNight.toLocaleString()}/n)
                  </option>
                ))}
              </select>
            </div>

            {/* Check-In Date */}
            <div className="flex flex-col text-left bg-slate-900/90 rounded-2xl p-3 border border-slate-800 focus-within:border-emerald-500/60 transition-colors">
              <label className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                <CalendarIcon className="w-3 h-3 text-emerald-400" /> Check-in
              </label>
              <input
                type="date"
                value={checkInDate}
                min={todayStr}
                onChange={(e) => setCheckInDate(e.target.value)}
                className="bg-transparent text-white text-sm font-semibold focus:outline-none cursor-pointer"
              />
            </div>

            {/* Check-Out Date */}
            <div className="flex flex-col text-left bg-slate-900/90 rounded-2xl p-3 border border-slate-800 focus-within:border-emerald-500/60 transition-colors">
              <label className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                <CalendarIcon className="w-3 h-3 text-amber-400" /> Check-out
              </label>
              <input
                type="date"
                value={checkOutDate}
                min={checkInDate || todayStr}
                onChange={(e) => setCheckOutDate(e.target.value)}
                className="bg-transparent text-white text-sm font-semibold focus:outline-none cursor-pointer"
              />
            </div>

            {/* Guests Count & Submit */}
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex-1 flex flex-col text-left bg-slate-900/90 rounded-2xl p-3 border border-slate-800">
                <label className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Users className="w-3 h-3 text-emerald-400" /> Guests
                </label>
                <select
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value))}
                  className="bg-transparent text-white text-sm font-semibold focus:outline-none cursor-pointer"
                >
                  {[1, 2, 4, 6, 8, 10, 12, 14, 16].map((num) => (
                    <option key={num} value={num} className="bg-slate-900 text-white">
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="btn-emerald rounded-2xl px-6 py-3 justify-center text-sm w-full sm:w-auto font-bold shadow-xl shadow-emerald-500/20"
              >
                <span>Check</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>

        {/* Feature Highlights Grid */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div className="glass-card p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              🌊
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Private Infinity Pools</h4>
              <p className="text-[11px] text-slate-400">Heated temperature control</p>
            </div>
          </div>

          <div className="glass-card p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              👨‍🍳
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Bespoke Dining</h4>
              <p className="text-[11px] text-slate-400">Personal chef on call</p>
            </div>
          </div>

          <div className="glass-card p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              💬
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Instant WhatsApp Confirmation</h4>
              <p className="text-[11px] text-slate-400">Direct owner confirmation</p>
            </div>
          </div>

          <div className="glass-card p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              ⛰️
            </div>
            <div>
              <h4 className="text-xs font-bold text-white">Cliffside Panoramas</h4>
              <p className="text-[11px] text-slate-400">Lonavala Western Ghats</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
