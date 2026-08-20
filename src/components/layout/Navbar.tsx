'use client';

import React from 'react';
import { Leaf, MessageCircle, Search, ShieldCheck } from 'lucide-react';
import { RESORT_CONFIG } from '@/data/seedData';
import { generateWhatsAppLink } from '@/lib/whatsapp';

interface NavbarProps {
  onOpenBookingLookup: () => void;
  onOpenAdminModal: () => void;
  onSelectVillaForBooking: () => void;
  isAdminLoggedIn: boolean;
  onOpenAdminPanel: () => void;
  activeView: 'home' | 'details' | 'calendar' | 'booking' | 'admin';
  setActiveView: (view: 'home' | 'details' | 'calendar' | 'booking' | 'admin') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBookingLookup,
  onOpenAdminModal,
  onSelectVillaForBooking,
  isAdminLoggedIn,
  onOpenAdminPanel,
  activeView,
  setActiveView,
}) => {
  const whatsappUrl = generateWhatsAppLink(
    RESORT_CONFIG.whatsappNumber,
    'Hello Green Valley Villa, I would like to inquire about villa booking availability.'
  );

  return (
    <header className="sticky top-0 z-40 bg-[#08140B]/90 backdrop-blur-xl border-b border-[#1A4526] shadow-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left: Brand Logo with Leaf Icon */}
        <button
          onClick={() => setActiveView('home')}
          className="flex items-center gap-2.5 text-left border-none bg-transparent cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1E5631] to-[#164E27] text-white flex items-center justify-center shadow-lg shadow-[#1E5631]/30 group-hover:scale-105 transition-transform">
            <Leaf className="w-5 h-5 fill-white/20" />
          </div>
          <div>
            <span className="font-serif-heading font-extrabold text-xl text-white block leading-none tracking-tight group-hover:text-emerald-400 transition-colors">
              Green Valley Villa
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 font-semibold block mt-1">
              Nature Resort & Private Stays
            </span>
          </div>
        </button>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold text-slate-300">
          <a
            href="#home"
            onClick={() => setActiveView('home')}
            className={`transition-colors hover:text-emerald-400 ${activeView === 'home' ? 'text-emerald-400 font-bold' : ''}`}
          >
            Home
          </a>
          <a href="#about" onClick={() => setActiveView('home')} className="hover:text-emerald-400 transition-colors">
            About
          </a>
          <a href="#villas" onClick={() => setActiveView('home')} className="hover:text-emerald-400 transition-colors">
            Villas
          </a>
          <a href="#gallery" onClick={() => setActiveView('home')} className="hover:text-emerald-400 transition-colors">
            Gallery
          </a>
          <a href="#location" onClick={() => setActiveView('home')} className="hover:text-emerald-400 transition-colors">
            Location
          </a>
          <a href="#contact" onClick={() => setActiveView('home')} className="hover:text-emerald-400 transition-colors">
            Contact
          </a>

          {/* View Mode Switches */}
          <div className="flex items-center gap-1.5 pl-4 border-l border-[#1A4526]">
            <button
              onClick={() => setActiveView('details')}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                activeView === 'details'
                  ? 'bg-[#1E5631] text-white shadow-md'
                  : 'bg-[#122D1C] text-emerald-300 hover:bg-[#1E5631] hover:text-white'
              }`}
            >
              Villa Detail
            </button>
            <button
              onClick={() => setActiveView('calendar')}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                activeView === 'calendar'
                  ? 'bg-[#1E5631] text-white shadow-md'
                  : 'bg-[#122D1C] text-emerald-300 hover:bg-[#1E5631] hover:text-white'
              }`}
            >
              Calendar
            </button>
            <button
              onClick={() => setActiveView('booking')}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                activeView === 'booking'
                  ? 'bg-[#1E5631] text-white shadow-md'
                  : 'bg-[#122D1C] text-emerald-300 hover:bg-[#1E5631] hover:text-white'
              }`}
            >
              Booking Form
            </button>
          </div>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenBookingLookup}
            className="p-2 rounded-xl text-emerald-300 hover:bg-[#122D1C] transition-colors text-xs flex items-center gap-1 font-semibold"
            title="Check Booking Status"
          >
            <Search className="w-4 h-4" />
            <span className="hidden md:inline">Check Booking</span>
          </button>

          <button onClick={onSelectVillaForBooking} className="btn-[#1E5631] text-xs font-bold py-2.5 px-5 rounded-xl">
            Book Now
          </button>

          {/* WhatsApp green icon */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-md shadow-[#25D366]/30 text-decoration-none"
            title="Chat on WhatsApp"
          >
            <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
          </a>

          {/* Admin Toggle */}
          <button
            onClick={() => {
              if (isAdminLoggedIn) onOpenAdminPanel();
              else onOpenAdminModal();
            }}
            className={`p-2 rounded-xl border transition-colors ${
              isAdminLoggedIn
                ? 'bg-[#1E5631] text-white border-[#1E5631]'
                : 'bg-[#122D1C] text-emerald-400 border-[#1A4526] hover:border-[#1E5631]'
            }`}
            title={isAdminLoggedIn ? 'Open Admin Control Panel' : 'Admin Login'}
          >
            <ShieldCheck className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
