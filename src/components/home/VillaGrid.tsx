'use client';

import React from 'react';
import { LE_VILLA_SINGLE } from '@/data/seedData';
import { Users, Bed, ShieldCheck, Calendar, ArrowRight, CheckCircle2, Sparkles, MapPin } from 'lucide-react';

interface VillaGridProps {
  onCheckAvailability: () => void;
  onSelectVillaForBooking: () => void;
}

export const VillaGrid: React.FC<VillaGridProps> = ({
  onCheckAvailability,
  onSelectVillaForBooking,
}) => {
  return (
    <section id="villa" className="py-12 space-y-8">
      {/* Section Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[#1E5631] bg-[#EAF3EC] px-3.5 py-1 rounded-full">
          VACATION PROPERTY
        </span>
        <h2 className="font-serif-heading text-3xl sm:text-4xl font-extrabold text-[#1C2E24]">
          Welcome to Le Villa
        </h2>
        <p className="text-xs sm:text-sm text-[#5A6E62]">
          An exclusive private sanctuary designed for unforgettable group getaways and quiet nature retreats.
        </p>
      </div>

      {/* Main Single Villa Showcase Card */}
      <div className="bg-white rounded-[2.5rem] border border-[#E2E8E4] shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left Column: Large Villa Image Gallery */}
        <div className="lg:col-span-7 relative bg-[#0D1F13] min-h-[420px] overflow-hidden">
          <img
            src={LE_VILLA_SINGLE.featuredImage}
            alt={LE_VILLA_SINGLE.name}
            className="w-full h-full object-cover min-h-[420px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

          {/* Badge */}
          <div className="absolute top-6 left-6 bg-[#1E5631] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg border border-emerald-400/30 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PRIVATE ESTATE & POOL VILLA</span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
            <h3 className="font-serif-heading text-2xl font-bold">{LE_VILLA_SINGLE.name}</h3>
            <p className="text-xs text-emerald-200 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> Green Valley, Western Ghats
            </p>
          </div>
        </div>

        {/* Right Column: Villa Specifications & CTA */}
        <div className="lg:col-span-5 p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h3 className="font-serif-heading text-2xl font-bold text-[#1C2E24]">
              {LE_VILLA_SINGLE.tagline}
            </h3>

            <p className="text-xs text-[#5A6E62] leading-relaxed">
              {LE_VILLA_SINGLE.description}
            </p>

            {/* Property Key Metrics */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-[#F8FAF8] border border-[#E2E8E4] text-xs">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Capacity</span>
                <strong className="text-[#1C2E24] font-extrabold flex items-center gap-1 mt-0.5">
                  <Users className="w-3.5 h-3.5 text-[#1E5631]" /> Up to {LE_VILLA_SINGLE.maxGuests} Guests
                </strong>
              </div>

              <div className="p-3 rounded-2xl bg-[#F8FAF8] border border-[#E2E8E4] text-xs">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Bedrooms</span>
                <strong className="text-[#1C2E24] font-extrabold flex items-center gap-1 mt-0.5">
                  <Bed className="w-3.5 h-3.5 text-[#1E5631]" /> 4 Master Suites
                </strong>
              </div>
            </div>

            {/* Top Amenities List */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-[#1C2E24] uppercase tracking-wider block">Key Facilities</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1C2E24]">
                {LE_VILLA_SINGLE.facilities.slice(0, 6).map((fac) => (
                  <div key={fac} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5631] shrink-0" />
                    <span>{fac}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action CTAs - NO PRICING TAGS */}
          <div className="space-y-3 pt-4 border-t border-[#E2E8E4]">
            <button
              onClick={onSelectVillaForBooking}
              className="btn-green w-full justify-center py-3.5 text-xs font-bold rounded-xl shadow-lg shadow-[#1E5631]/20"
            >
              <Calendar className="w-4 h-4" />
              <span>Submit Booking Request</span>
            </button>

            <button
              onClick={onCheckAvailability}
              className="w-full text-center text-xs font-bold text-[#1E5631] hover:underline"
            >
              View Calendar Availability 📅
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
