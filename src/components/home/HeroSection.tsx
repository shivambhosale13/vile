'use client';

import React from 'react';
import type { Villa } from '@/types';
import { MapPin, ShieldCheck, Tag, Headphones } from 'lucide-react';

interface HeroSectionProps {
  villas: Villa[];
  onExploreVillas: () => void;
  onCheckAvailability: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreVillas,
  onCheckAvailability,
}) => {
  return (
    <section id="home" className="relative pt-4 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Card Container */}
        <div className="relative rounded-[2.5rem] overflow-hidden min-h-[520px] sm:min-h-[580px] flex items-center shadow-2xl border border-[#1C4628]">
          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=90"
            alt="Green Valley Villa Surrounded by Mountains & Nature"
            className="absolute inset-0 w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
          />

          {/* Dark Overlay for Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#08140B]/90 via-[#08140B]/70 to-transparent" />

          {/* Hero Content */}
          <div className="relative z-10 p-8 sm:p-14 md:p-20 max-w-2xl text-white space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#122D1C]/80 border border-[#1A4526] text-xs font-semibold text-emerald-400 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Private Luxury Nature Sanctuary</span>
            </div>

            <h1 className="font-serif-heading text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.12] text-white tracking-tight">
              Relax. Refresh. Reconnect at Green Valley Villa
            </h1>

            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              Experience the beauty of nature with luxury and comfort.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreVillas}
                className="btn-[#1E5631] text-sm px-8 py-3.5 rounded-xl font-bold shadow-xl"
              >
                <span>Explore Villas</span>
              </button>

              <button
                onClick={onCheckAvailability}
                className="px-8 py-3.5 rounded-xl font-semibold text-sm border border-emerald-500/40 text-white hover:bg-emerald-950/40 transition-colors backdrop-blur-md"
              >
                <span>View Availability</span>
              </button>
            </div>
          </div>
        </div>

        {/* Four Small Feature Cards under Hero Image */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 -mt-10 relative z-20 px-4">
          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#1C4628] shadow-xl flex items-center gap-4 hover:border-[#1E5631] transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#1E5631]/30 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Beautiful Location</h4>
              <p className="text-xs text-slate-400">Surrounded by nature</p>
            </div>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#1C4628] shadow-xl flex items-center gap-4 hover:border-[#1E5631] transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#1E5631]/30 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Luxury & Comfort</h4>
              <p className="text-xs text-slate-400">Premium villas</p>
            </div>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#1C4628] shadow-xl flex items-center gap-4 hover:border-[#1E5631] transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#1E5631]/30 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Tag className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Best Price Guarantee</h4>
              <p className="text-xs text-slate-400">Affordable luxury</p>
            </div>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#1C4628] shadow-xl flex items-center gap-4 hover:border-[#1E5631] transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#1E5631]/30 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">24/7 Support</h4>
              <p className="text-xs text-slate-400">We are here to help</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
