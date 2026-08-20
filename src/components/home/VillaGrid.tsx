import React, { useState } from 'react';
import type { Villa } from '../../types';
import { Users, Bed, Bath, Sparkles, CheckCircle2, ArrowRight, Calendar, Eye } from 'lucide-react';

interface VillaGridProps {
  villas: Villa[];
  onSelectVillaForDetails: (villa: Villa) => void;
  onSelectVillaForBooking: (villa: Villa) => void;
}

export const VillaGrid: React.FC<VillaGridProps> = ({
  villas,
  onSelectVillaForDetails,
  onSelectVillaForBooking,
}) => {
  const [filterPoolOnly, setFilterPoolOnly] = useState(false);

  const filteredVillas = filterPoolOnly
    ? villas.filter((v) => v.hasPrivatePool)
    : villas;

  return (
    <section id="villas" className="py-24 relative bg-slate-900/40 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Luxury Accommodation</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Our Signature <span className="text-gradient-gold">Villas & Suites</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
              Each villa is an independent luxury haven featuring private pools, high-speed Wi-Fi, premium linens, and breathtaking mountain views.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="mt-6 md:mt-0 flex items-center gap-3">
            <button
              onClick={() => setFilterPoolOnly(false)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                !filterPoolOnly
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              All Villas ({villas.length})
            </button>
            <button
              onClick={() => setFilterPoolOnly(true)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                filterPoolOnly
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-lg shadow-emerald-500/20'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              Private Pool Only 🌊
            </button>
          </div>
        </div>

        {/* Villa Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVillas.map((villa) => (
            <div
              key={villa.id}
              className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between group border border-slate-800 hover:border-amber-500/40"
            >
              {/* Image & Badges */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={villa.featuredImage}
                  alt={villa.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                {/* Price Tag */}
                <div className="absolute top-4 left-4 glass-panel px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-300 border border-amber-500/40">
                  ₹{villa.pricePerNight.toLocaleString('en-IN')} <span className="text-[10px] text-slate-400 font-normal">/ night</span>
                </div>

                {/* Pool Badge */}
                {villa.hasPrivatePool && (
                  <div className="absolute top-4 right-4 bg-emerald-600/90 text-white text-[10px] uppercase tracking-wider font-extrabold px-3 py-1 rounded-full shadow-lg">
                    Private Pool
                  </div>
                )}

                {/* Villa Name Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white leading-snug group-hover:text-amber-300 transition-colors">
                    {villa.name}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-1 font-light mt-0.5">
                    {villa.tagline}
                  </p>
                </div>
              </div>

              {/* Villa Stats & Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                {/* Capacity Row */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-800/80 text-center text-xs text-slate-300">
                  <div className="flex flex-col items-center gap-1">
                    <Users className="w-4 h-4 text-amber-400" />
                    <span>Up to {villa.maxGuests} Guests</span>
                  </div>
                  <div className="flex flex-col items-center gap-1 border-x border-slate-800">
                    <Bed className="w-4 h-4 text-emerald-400" />
                    <span>{villa.bedrooms} Bedrooms</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Bath className="w-4 h-4 text-cyan-400" />
                    <span>{villa.bathrooms} Baths</span>
                  </div>
                </div>

                {/* Top Facilities Preview */}
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                    Highlights:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {villa.facilities.slice(0, 4).map((fac, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800/80 text-slate-300 border border-slate-700/60"
                      >
                        {fac}
                      </span>
                    ))}
                    {villa.facilities.length > 4 && (
                      <span className="text-[11px] px-2 py-1 rounded-lg bg-slate-800 text-amber-400 font-medium">
                        +{villa.facilities.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => onSelectVillaForDetails(villa)}
                    className="btn-outline justify-center text-xs py-2.5 rounded-xl border-slate-700 hover:border-slate-500"
                  >
                    <Eye className="w-3.5 h-3.5 text-amber-400" />
                    <span>Details & Dates</span>
                  </button>

                  <button
                    onClick={() => onSelectVillaForBooking(villa)}
                    className="btn-emerald justify-center text-xs py-2.5 rounded-xl font-bold"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
