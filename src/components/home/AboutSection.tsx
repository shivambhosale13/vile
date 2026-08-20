import React from 'react';
import { ShieldCheck, Award, HeartHandshake, Trees, MapPin } from 'lucide-react';
import { RESORT_CONFIG } from '../../data/seedData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-950/60 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Composite Grid */}
          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80"
                alt="Le Villa Luxury Experience"
                className="w-full h-[480px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Floating Stats Badge */}
            <div className="absolute -bottom-8 -right-4 sm:right-6 z-20 glass-panel rounded-2xl p-5 border border-amber-500/30 max-w-xs shadow-2xl animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold text-xl">
                  4.9★
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Guest Rating</h4>
                  <p className="text-xs text-slate-400">Over 1,200+ verified luxury stays</p>
                </div>
              </div>
            </div>

            {/* Background Decorative Blob */}
            <div className="absolute -top-10 -left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          </div>

          {/* About Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Trees className="w-3.5 h-3.5" />
              <span>Welcome to Le Villa Resort</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              An Oasis of Modern Elegance & <span className="text-gradient-gold">Bespoke Hospitality</span>
            </h2>

            <p className="text-slate-300 text-base leading-relaxed font-light">
              Nestled gracefully in the heart of the Western Ghats, <strong>Le Villa</strong> is a sanctuary crafted for those who seek absolute privacy, breathtaking mountain vistas, and world-class luxury accommodations.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed">
              Whether you are planning a romantic escape, a multi-generational family holiday, or a private celebration with friends, our architecturally designed villas provide temperature-controlled private pools, lush organic gardens, and personalized butler services tailored to your every wish.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="glass-card p-4 rounded-2xl">
                <Award className="w-6 h-6 text-amber-400 mb-2" />
                <h4 className="text-sm font-bold text-white">Award-Winning Architecture</h4>
                <p className="text-xs text-slate-400 mt-1">Integrated seamlessly into natural topography.</p>
              </div>

              <div className="glass-card p-4 rounded-2xl">
                <HeartHandshake className="w-6 h-6 text-emerald-400 mb-2" />
                <h4 className="text-sm font-bold text-white">Personalized Service</h4>
                <p className="text-xs text-slate-400 mt-1">Dedicated butler and chef support for every villa.</p>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{RESORT_CONFIG.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
