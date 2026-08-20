import React, { useState } from 'react';
import type { Villa } from '../../types';
import { X, Users, Bed, Bath, CheckCircle2, ArrowRight } from 'lucide-react';

interface VillaDetailModalProps {
  villa: Villa | null;
  onClose: () => void;
  onProceedToBooking: (villa: Villa, checkIn: string, checkOut: string) => void;
  isInlineView?: boolean;
}

export const VillaDetailModal: React.FC<VillaDetailModalProps> = ({
  villa,
  onClose,
  onProceedToBooking,
  isInlineView = false,
}) => {
  if (!villa) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const imagesList = villa.images.length > 0 ? villa.images.map((i) => i.url) : [villa.featuredImage];

  const content = (
    <div className="bg-white rounded-3xl overflow-hidden border border-[#E2E8E4] shadow-xl text-[#1C2E24]">
      {/* Top Header Badge matching reference mockup */}
      <div className="bg-[#1E5631] px-6 py-3 text-white flex items-center justify-between">
        <span className="font-bold text-xs uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">
          VILLA DETAIL PAGE
        </span>
        {!isInlineView && (
          <button onClick={onClose} className="text-white hover:text-emerald-200">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="p-6 space-y-6">
        {/* Top Header & Price */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8E4] pb-4">
          <div>
            <h2 className="font-serif-heading text-2xl sm:text-3xl font-extrabold text-[#1C2E24]">
              {villa.name}
            </h2>
          </div>
          <div className="text-left sm:text-right">
            <span className="text-2xl font-extrabold text-[#1E5631]">
              ₹{villa.pricePerNight.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-[#5A6E62]"> / night</span>
          </div>
        </div>

        {/* Specs Bar */}
        <div className="flex flex-wrap items-center gap-6 text-xs text-[#5A6E62] font-semibold bg-[#F8FAF8] p-3.5 rounded-xl border border-[#E2E8E4]">
          <span className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#1E5631]" /> {villa.maxGuests} Guests
          </span>
          <span className="flex items-center gap-2">
            <Bed className="w-4 h-4 text-[#1E5631]" /> {villa.bedrooms} Bedrooms
          </span>
          <span className="flex items-center gap-2">
            <Bath className="w-4 h-4 text-[#1E5631]" /> {villa.bathrooms} Bathrooms
          </span>
        </div>

        {/* Large Main Photograph + Thumbnails */}
        <div className="space-y-3">
          <div className="h-72 sm:h-80 rounded-2xl overflow-hidden border border-[#E2E8E4]">
            <img
              src={imagesList[activeImageIndex]}
              alt={villa.name}
              className="w-full h-full object-cover"
            />
          </div>
          {/* Thumbnails Row */}
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            {imagesList.map((url, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-20 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                  activeImageIndex === idx ? 'border-[#1E5631] scale-105' : 'border-transparent opacity-60'
                }`}
              >
                <img src={url} alt="Thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <p className="text-xs sm:text-sm text-[#5A6E62] leading-relaxed">
            {villa.description}
          </p>
        </div>

        {/* Amenities List Grid */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#1C2E24]">Amenities</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-[#5A6E62]">
            {villa.facilities.map((fac, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1E5631] shrink-0" />
                <span>{fac}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Check Availability Action Button */}
        <div className="pt-2">
          <button
            onClick={() => onProceedToBooking(villa, '2026-06-15', '2026-06-18')}
            className="btn-green w-full justify-center py-3.5 text-sm font-bold rounded-xl"
          >
            <span>Check Availability</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  if (isInlineView) return content;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">{content}</div>
    </div>
  );
};
