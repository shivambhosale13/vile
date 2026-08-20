'use client';

import React from 'react';
import { Wifi, Utensils, Flame, Coffee, ConciergeBell, Waves } from 'lucide-react';

export const FacilitiesSection: React.FC = () => {
  const facilities = [
    { icon: Waves, title: 'Private Swimming Pool', desc: 'Temperature-controlled plunge pools with mountain sunset deck.' },
    { icon: Utensils, title: 'Personal Chef Service', desc: 'Fresh organic garden-to-table cuisine prepared on demand.' },
    { icon: Flame, title: 'Bonfire & Sunken Lounge', desc: 'Starry evening outdoor seating under peaceful skies.' },
    { icon: Wifi, title: 'High-Speed Wi-Fi', desc: 'Seamless connectivity for workation and entertainment.' },
    { icon: Coffee, title: 'Espresso Bar', desc: 'Premium coffee machine and morning breakfast service.' },
    { icon: ConciergeBell, title: '24/7 Butler Support', desc: 'Dedicated staff for housekeeping and guest assistance.' },
  ];

  return (
    <section id="facilities" className="py-20 bg-[#0A1A0F] border-t border-[#1C4628]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
            RESORT COMFORT
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-4xl font-extrabold text-white">
            Facilities & Amenities
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Everything you need for an unforgettable private vacation in nature.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facilities.map((fac, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#122D1C]/80 border border-[#1C4628] space-y-3 hover:border-emerald-500/50 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-[#1E5631]/40 text-emerald-400 flex items-center justify-center">
                <fac.icon className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-base text-white">{fac.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed">{fac.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
