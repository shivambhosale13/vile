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
    'Hello Le Villa, I would like to inquire about villa booking availability.'
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8E4] shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Left: Brand Logo with Leaf Icon */}
        <button
          onClick={() => setActiveView('home')}
          className="flex items-center gap-2.5 text-left border-none bg-transparent cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full bg-[#1E5631] text-white flex items-center justify-center shadow-md shadow-[#1E5631]/20 group-hover:scale-105 transition-transform">
            <Leaf className="w-5 h-5 fill-white/20" />
          </div>
          <div>
            <span className="font-serif-heading font-extrabold text-2xl text-[#1C2E24] block leading-none tracking-tight group-hover:text-[#1E5631] transition-colors">
              Le Villa
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#1E5631] font-bold block mt-1">
              Luxury Nature Resort
            </span>
          </div>
        </button>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold text-[#5A6E62]">
          <a
            href="#home"
            onClick={() => setActiveView('home')}
            className={`transition-colors hover:text-[#1E5631] ${activeView === 'home' ? 'text-[#1E5631] font-extrabold' : ''}`}
          >
            Home
          </a>
          <a href="#about" onClick={() => setActiveView('home')} className="hover:text-[#1E5631] transition-colors">
            About
          </a>
          <a href="#villas" onClick={() => setActiveView('home')} className="hover:text-[#1E5631] transition-colors">
            Villas
          </a>
          <a href="#gallery" onClick={() => setActiveView('home')} className="hover:text-[#1E5631] transition-colors">
            Gallery
          </a>
          <a href="#location" onClick={() => setActiveView('home')} className="hover:text-[#1E5631] transition-colors">
            Location
          </a>
          <a href="#contact" onClick={() => setActiveView('home')} className="hover:text-[#1E5631] transition-colors">
            Contact
          </a>

          {/* View Mode Switches */}
          <div className="flex items-center gap-1.5 pl-4 border-l border-[#E2E8E4]">
            <button
              onClick={() => setActiveView('details')}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                activeView === 'details'
                  ? 'bg-[#1E5631] text-white shadow-md'
                  : 'bg-[#EAF3EC] text-[#1E5631] hover:bg-[#1E5631] hover:text-white'
              }`}
            >
              Villa Detail
            </button>
            <button
              onClick={() => setActiveView('calendar')}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                activeView === 'calendar'
                  ? 'bg-[#1E5631] text-white shadow-md'
                  : 'bg-[#EAF3EC] text-[#1E5631] hover:bg-[#1E5631] hover:text-white'
              }`}
            >
              Calendar
            </button>
            <button
              onClick={() => setActiveView('booking')}
              className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                activeView === 'booking'
                  ? 'bg-[#1E5631] text-white shadow-md'
                  : 'bg-[#EAF3EC] text-[#1E5631] hover:bg-[#1E5631] hover:text-white'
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
            className="p-2 rounded-xl text-[#5A6E62] hover:bg-[#EAF3EC] transition-colors text-xs flex items-center gap-1 font-semibold"
            title="Check Booking Status"
          >
            <Search className="w-4 h-4 text-[#1E5631]" />
            <span className="hidden md:inline">Check Booking</span>
          </button>

          <button onClick={onSelectVillaForBooking} className="btn-green text-xs font-bold py-2.5 px-5 rounded-xl">
            Book Now
          </button>

          {/* WhatsApp green icon sending to 9321923550 */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-105 transition-transform shadow-md shadow-[#25D366]/30 text-decoration-none"
            title="Chat on WhatsApp (+91 9321923550)"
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
                : 'bg-white text-[#5A6E62] border-[#E2E8E4] hover:border-[#1E5631]'
            }`}
            title={isAdminLoggedIn ? 'Open Admin Control Panel' : 'Admin Login'}
          >
            <ShieldCheck className="w-4 h-4 text-[#1E5631]" />
          </button>
        </div>
      </div>
    </header>
  );
};
