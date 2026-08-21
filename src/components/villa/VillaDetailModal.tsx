'use client';

import React from 'react';
import type { SingleVilla } from '@/types';
import { X, Users, Bed, ShieldCheck, CheckCircle2, Calendar, MapPin, Sparkles } from 'lucide-react';
import { LE_VILLA_SINGLE } from '@/data/seedData';

interface VillaDetailModalProps {
  villa?: SingleVilla;
  onClose: () => void;
  onProceedToBooking: () => void;
  isInlineView?: boolean;
}

export const VillaDetailModal: React.FC<VillaDetailModalProps> = ({
  villa = LE_VILLA_SINGLE,
  onClose,
  onProceedToBooking,
  isInlineView = false,
}) => {
  const content = (
    <div className="bg-white rounded-3xl overflow-hidden border border-[#E2E8E4] shadow-2xl text-[#1C2E24]">
      {/* Header Bar */}
      <div className="bg-[#1E5631] px-6 py-4 text-white flex items-center justify-between">
        <span className="font-bold text-xs uppercase tracking-widest bg-white/20 px-3.5 py-1 rounded-full flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>PROPERTY DETAILS — LE VILLA</span>
        </span>
        {!isInlineView && (
          <button onClick={onClose} className="text-white hover:text-emerald-200">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="p-6 space-y-6">
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8E4] pb-4">
          <div>
            <h2 className="font-serif-heading text-2xl sm:text-3xl font-extrabold text-[#1C2E24]">
              {villa.name}
            </h2>
            <p className="text-xs text-[#1E5631] font-bold flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5" /> {villa.tagline}
            </p>
          </div>

          <button
            onClick={onProceedToBooking}
            className="btn-green text-xs font-bold py-3 px-6 rounded-xl shadow-md"
          >
            Submit Booking Request
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl overflow-hidden">
          {villa.images.map((img) => (
            <div key={img.id} className="h-44 bg-[#0D1F13] overflow-hidden rounded-xl">
              <img src={img.url} alt={img.caption || villa.name} className="w-full h-full object-cover hover:scale-105 transition-transform" />
            </div>
          ))}
        </div>

        {/* Property Specs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#F8FAF8] border border-[#E2E8E4] text-xs">
            <span className="text-slate-400 block font-semibold text-[10px] uppercase">Max Guests</span>
            <strong className="text-[#1C2E24] font-extrabold text-sm flex items-center gap-1 mt-1">
              <Users className="w-4 h-4 text-[#1E5631]" /> Up to {villa.maxGuests}
            </strong>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8FAF8] border border-[#E2E8E4] text-xs">
            <span className="text-slate-400 block font-semibold text-[10px] uppercase">Bedrooms</span>
            <strong className="text-[#1C2E24] font-extrabold text-sm flex items-center gap-1 mt-1">
              <Bed className="w-4 h-4 text-[#1E5631]" /> {villa.bedrooms} Master Suites
            </strong>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8FAF8] border border-[#E2E8E4] text-xs">
            <span className="text-slate-400 block font-semibold text-[10px] uppercase">Private Pool</span>
            <strong className="text-[#1E5631] font-extrabold text-sm flex items-center gap-1 mt-1">
              ✓ Heated Swimming Pool
            </strong>
          </div>
          <div className="p-4 rounded-2xl bg-[#F8FAF8] border border-[#E2E8E4] text-xs">
            <span className="text-slate-400 block font-semibold text-[10px] uppercase">Estate Size</span>
            <strong className="text-[#1C2E24] font-extrabold text-sm flex items-center gap-1 mt-1">
              {villa.sizeSqFt} Sq. Ft. Private Grounds
            </strong>
          </div>
        </div>

        {/* Description & Rules */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-[#1C2E24] uppercase tracking-wider">About Le Villa Estate</h4>
            <p className="text-xs text-[#5A6E62] leading-relaxed">{villa.description}</p>
          </div>

          <div className="space-y-3 bg-[#F8FAF8] p-5 rounded-2xl border border-[#E2E8E4]">
            <h4 className="font-bold text-sm text-[#1C2E24] uppercase tracking-wider">Facilities & Amenities</h4>
            <div className="grid grid-cols-1 gap-2 text-xs text-[#1C2E24]">
              {villa.facilities.map((fac) => (
                <div key={fac} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1E5631] shrink-0" />
                  <span>{fac}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (isInlineView) return content;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">{content}</div>
    </div>
  );
};
