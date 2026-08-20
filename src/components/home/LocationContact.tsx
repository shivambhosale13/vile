import React from 'react';
import { MapPin, Phone, Mail, MessageCircle, Clock, ShieldAlert, Navigation } from 'lucide-react';
import { RESORT_CONFIG } from '../../data/seedData';
import { generateWhatsAppLink } from '../../lib/whatsapp';

export const LocationContact: React.FC = () => {
  const whatsappUrl = generateWhatsAppLink(
    RESORT_CONFIG.whatsappNumber,
    "Hello Le Villa Concierge, I would like to get location directions and ask about my upcoming stay."
  );

  return (
    <section id="location" className="py-24 relative bg-slate-950/90 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact & Policy Details */}
          <div className="space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
                <MapPin className="w-3.5 h-3.5" />
                <span>Prime Sanctuary Location</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Location & <span className="text-gradient-emerald">Resort Contact</span>
              </h2>
              <p className="text-slate-400 text-base mt-2">
                Situated atop Lonavala's pristine cliffside, conveniently accessible from Mumbai & Pune Expressway.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              <div className="glass-card p-5 rounded-2xl flex items-start gap-4 border border-slate-800">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Resort Address</h4>
                  <p className="text-xs text-slate-300 mt-1">{RESORT_CONFIG.address}</p>
                  <a
                    href={RESORT_CONFIG.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300 font-semibold mt-2"
                  >
                    <span>Open in Google Maps</span>
                    <Navigation className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="glass-card p-5 rounded-2xl flex items-start gap-4 border border-slate-800">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Direct Desk Phone</h4>
                    <p className="text-xs text-slate-300 mt-1">{RESORT_CONFIG.phone}</p>
                    <span className="text-[10px] text-slate-500 block mt-1">Available 24/7</span>
                  </div>
                </div>

                <div className="glass-card p-5 rounded-2xl flex items-start gap-4 border border-slate-800">
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Email Reservations</h4>
                    <p className="text-xs text-slate-300 mt-1">{RESORT_CONFIG.email}</p>
                    <span className="text-[10px] text-slate-500 block mt-1">Response within 2 hrs</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Check-In Timings & Policy */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Check-In & Check-Out Policy</span>
              </h4>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">Standard Check-In</span>
                  <strong className="text-white text-sm">{RESORT_CONFIG.checkInTime}</strong>
                </div>
                <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                  <span className="text-slate-400 block text-[10px] uppercase">Standard Check-Out</span>
                  <strong className="text-white text-sm">{RESORT_CONFIG.checkOutTime}</strong>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                * Early check-in and late check-out subject to villa availability. Government-approved photo ID (Aadhaar / Passport / Driving License) is mandatory for all staying guests upon check-in.
              </p>
            </div>
          </div>

          {/* Map Visual & WhatsApp Trigger */}
          <div className="space-y-6">
            <div className="glass-panel p-2 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative group">
              <div className="h-96 w-full rounded-2xl overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1000&q=80"
                  alt="Lonavala Map Landmark"
                  className="w-full h-full object-cover filter contrast-125 brightness-75 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-slate-950/40 flex flex-col items-center justify-center p-6 text-center">
                  <div className="w-14 h-14 rounded-full bg-amber-500/90 text-slate-950 flex items-center justify-center font-bold shadow-2xl animate-bounce mb-3">
                    📍
                  </div>
                  <h3 className="text-xl font-extrabold text-white">Le Villa Luxury Sanctuary</h3>
                  <p className="text-xs text-slate-300 max-w-sm mt-1">{RESORT_CONFIG.address}</p>
                  <a
                    href={RESORT_CONFIG.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold text-xs mt-4 py-2 px-5"
                  >
                    Open Live GPS Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="glass-card p-6 rounded-3xl border border-emerald-500/30 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-base font-bold text-white">Have Custom Requirements?</h4>
                <p className="text-xs text-slate-400 mt-1">Speak directly with Villa Owner & Management on WhatsApp.</p>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-emerald text-xs py-3 px-5 shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Owner</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
