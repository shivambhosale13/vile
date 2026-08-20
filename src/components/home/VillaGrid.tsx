'use client';

import React from 'react';
import type { Villa } from '@/types';
import { Users, Bed } from 'lucide-react';

interface VillaGridProps {
  villas: Villa[];
  onSelectVillaForDetails: (villa: Villa) => void;
  onSelectVillaForBooking: (villa: Villa) => void;
}

export const VillaGrid: React.FC<VillaGridProps> = ({
  villas,
  onSelectVillaForDetails,
}) => {
  return (
    <section id="villas" className="py-20 bg-[#F8FAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs uppercase font-bold tracking-widest text-[#1E5631]">
            PRIVATE ACCOMMODATIONS
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-extrabold text-[#1C2E24]">
            Our Villas
          </h2>
          <div className="w-12 h-1 bg-[#1E5631] mx-auto rounded-full" />
        </div>

        {/* 3 Premium Villa Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {villas.map((villa) => (
            <div
              key={villa.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E2E8E4] shadow-md hover:shadow-xl hover:border-[#1E5631] transition-all duration-300 flex flex-col group"
            >
              {/* Villa Image */}
              <div className="h-60 overflow-hidden relative">
                <img
                  src={villa.featuredImage}
                  alt={villa.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Villa Info */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-serif-heading text-xl font-bold text-[#1C2E24] mb-3 group-hover:text-[#1E5631] transition-colors">
                    {villa.name}
                  </h3>

                  {/* Specs: Guests & Bedrooms */}
                  <div className="flex items-center gap-4 text-xs text-[#5A6E62] mb-4 font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-[#1E5631]" />
                      <span>{villa.maxGuests} Guests</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Bed className="w-4 h-4 text-[#1E5631]" />
                      <span>{villa.bedrooms} Bedrooms</span>
                    </span>
                  </div>
                </div>

                {/* Price & Action Row */}
                <div className="pt-4 border-t border-[#E2E8E4] flex items-center justify-between">
                  <div>
                    <span className="text-xl font-extrabold text-[#1E5631]">
                      ₹{villa.pricePerNight.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-[#5A6E62]"> / night</span>
                  </div>

                  <button
                    onClick={() => onSelectVillaForDetails(villa)}
                    className="btn-green text-xs font-bold py-2.5 px-4 rounded-xl"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Villas Button */}
        <div className="mt-12 text-center">
          <button
            onClick={() => onSelectVillaForDetails(villas[0])}
            className="btn-green text-xs font-bold py-3.5 px-8 rounded-xl"
          >
            View All Villas
          </button>
        </div>
      </div>
    </section>
  );
};
