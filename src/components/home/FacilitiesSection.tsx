import React from 'react';
import { Sparkles, Utensils, Waves, Flame, Wifi, Shield, Coffee, Tv } from 'lucide-react';

export const FacilitiesSection: React.FC = () => {
  const facilitiesList = [
    {
      icon: Waves,
      title: 'Private Infinity Pools',
      description: 'Temperature-controlled heated hydro pools for day & night leisure.',
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    },
    {
      icon: Utensils,
      title: 'Personal Chef Service',
      description: 'Custom organic dining, authentic regional cuisine & BBQ spreads prepared on site.',
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    },
    {
      icon: Flame,
      title: 'Bonfire & Sunken Lounge',
      description: 'Cozy outdoor seating around private fire pits under starry mountain skies.',
      color: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
    },
    {
      icon: Wifi,
      title: 'High-Speed Wi-Fi (500 Mbps)',
      description: 'Seamless fiber internet coverage across all villas, gardens, and decks.',
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    },
    {
      icon: Coffee,
      title: 'Espresso Bar & Breakfast',
      description: 'Complimentary artisan coffee machine and daily continental breakfast spread.',
      color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
    },
    {
      icon: Shield,
      title: '24/7 Security & Butler',
      description: 'Round-the-clock estate security, dedicated concierge, and daily housekeeping.',
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
    },
  ];

  return (
    <section id="facilities" className="py-24 relative bg-slate-950/80 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>World-Class Experience</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Resort Facilities & <span className="text-gradient-emerald">Opulent Comforts</span>
          </h2>
          <p className="text-slate-400 text-base mt-4 font-light">
            Every feature at Le Villa has been curated to deliver an uncompromised level of comfort, luxury, and tranquility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilitiesList.map((fac, idx) => {
            const IconComp = fac.icon;
            return (
              <div
                key={idx}
                className="glass-card p-6 rounded-3xl border border-slate-800 hover:border-emerald-500/40 group transition-all"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${fac.color} mb-5 group-hover:scale-110 transition-transform`}
                >
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  {fac.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">{fac.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
