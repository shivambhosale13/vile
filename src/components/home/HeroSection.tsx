'use client';

import React from 'react';
import { Calendar, ArrowRight, ShieldCheck, Sparkles, MapPin, Users } from 'lucide-react';
import { LE_VILLA_SINGLE } from '@/data/seedData';

interface HeroSectionProps {
  onCheckAvailability: () => void;
  onExploreVilla: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onCheckAvailability,
  onExploreVilla,
}) => {
  return (
    <section id="home" className="relative pt-4 pb-12 overflow-hidden">
      {/* Background Image Container */}
      <div className="relative rounded-[2.5rem] overflow-hidden border border-[#E2E8E4] shadow-2xl min-h-[560px] flex items-center justify-center text-white">
        <img
          src={LE_VILLA_SINGLE.featuredImage}
          alt="Le Villa Vacation Estate"
          className="absolute inset-0 w-full h-full object-cover transform scale-105 filter brightness-[0.82]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A0F]/90 via-[#0A1A0F]/50 to-transparent" />

        {/* Content Box */}
        <div className="relative z-10 text-center max-w-3xl mx-auto px-6 py-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-emerald-200 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>EXCLUSIVE PRIVATE VACATION VILLA</span>
          </div>

          <h1 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight drop-shadow-md">
            Le Villa
          </h1>

          <p className="text-sm sm:text-base text-slate-200 font-medium max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
            {LE_VILLA_SINGLE.description}
          </p>

          {/* Quick Property Specs */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-emerald-200 pt-2">
            <span className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
              <Users className="w-3.5 h-3.5" /> Up to {LE_VILLA_SINGLE.maxGuests} Guests
            </span>
            <span className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
              4 Luxury Suites
            </span>
            <span className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
              Private Pool & Lawn
            </span>
            <span className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
              <MapPin className="w-3.5 h-3.5" /> Green Valley
            </span>
          </div>

          {/* CTA Button Row */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onCheckAvailability}
              className="bg-[#1E5631] hover:bg-[#164E27] text-white font-extrabold text-xs py-4 px-8 rounded-2xl transition-all shadow-xl shadow-[#1E5631]/40 flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Check Available Dates</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreVilla}
              className="bg-white/15 hover:bg-white/25 text-white font-bold text-xs py-4 px-8 rounded-2xl backdrop-blur-md border border-white/30 transition-all"
            >
              Explore Property Features
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
