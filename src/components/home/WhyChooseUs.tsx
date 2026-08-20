'use client';

import React from 'react';
import { Mountain, ShieldCheck, Tv, CalendarCheck, PhoneCall } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-[#07130A] text-white relative overflow-hidden border-t border-[#1C4628]">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#1E5631_1px,transparent_1px)] [background-size:24px_24px] opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
            THE GREEN VALLEY DIFFERENCE
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-extrabold text-white">
            Why Choose Us?
          </h2>
          <div className="w-12 h-1 bg-[#1E5631] mx-auto rounded-full" />
        </div>

        {/* 5 Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          {/* Feature 1 */}
          <div className="space-y-3 p-5 rounded-2xl bg-[#122D1C]/60 border border-[#1C4628] hover:border-emerald-500/50 transition-all">
            <div className="w-14 h-14 rounded-2xl bg-[#1E5631]/30 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
              <Mountain className="w-7 h-7" />
            </div>
            <h4 className="font-bold text-sm text-white">Scenic Location</h4>
            <p className="text-xs text-slate-300">Beautiful village surroundings</p>
          </div>

          {/* Feature 2 */}
          <div className="space-y-3 p-5 rounded-2xl bg-[#122D1C]/60 border border-[#1C4628] hover:border-emerald-500/50 transition-all">
            <div className="w-14 h-14 rounded-2xl bg-[#1E5631]/30 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h4 className="font-bold text-sm text-white">Private & Safe</h4>
            <p className="text-xs text-slate-300">100% privacy and security</p>
          </div>

          {/* Feature 3 */}
          <div className="space-y-3 p-5 rounded-2xl bg-[#122D1C]/60 border border-[#1C4628] hover:border-emerald-500/50 transition-all">
            <div className="w-14 h-14 rounded-2xl bg-[#1E5631]/30 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
              <Tv className="w-7 h-7" />
            </div>
            <h4 className="font-bold text-sm text-white">Modern Amenities</h4>
            <p className="text-xs text-slate-300">All modern facilities available</p>
          </div>

          {/* Feature 4 */}
          <div className="space-y-3 p-5 rounded-2xl bg-[#122D1C]/60 border border-[#1C4628] hover:border-emerald-500/50 transition-all">
            <div className="w-14 h-14 rounded-2xl bg-[#1E5631]/30 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
              <CalendarCheck className="w-7 h-7" />
            </div>
            <h4 className="font-bold text-sm text-white">Easy Booking</h4>
            <p className="text-xs text-slate-300">Simple booking process</p>
          </div>

          {/* Feature 5 */}
          <div className="space-y-3 p-5 rounded-2xl bg-[#122D1C]/60 border border-[#1C4628] hover:border-emerald-500/50 transition-all col-span-2 md:col-span-1">
            <div className="w-14 h-14 rounded-2xl bg-[#1E5631]/30 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
              <PhoneCall className="w-7 h-7" />
            </div>
            <h4 className="font-bold text-sm text-white">Friendly Support</h4>
            <p className="text-xs text-slate-300">We are always available</p>
          </div>
        </div>
      </div>
    </section>
  );
};
