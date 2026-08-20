import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, Search, ShieldCheck, MessageCircle, Menu, X, Phone } from 'lucide-react';
import { RESORT_CONFIG } from '../../data/seedData';
import { generateWhatsAppLink } from '../../lib/whatsapp';

interface NavbarProps {
  onOpenBookingLookup: () => void;
  onOpenAdminModal: () => void;
  onSelectVillaForBooking?: (villaId?: string) => void;
  isAdminLoggedIn?: boolean;
  onOpenAdminPanel?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBookingLookup,
  onOpenAdminModal,
  onSelectVillaForBooking,
  isAdminLoggedIn,
  onOpenAdminPanel,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Villas & Pricing', href: '#villas' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
  ];

  const quickWhatsAppUrl = generateWhatsAppLink(
    RESORT_CONFIG.whatsappNumber,
    "Hello Le Villa Concierge, I would like to inquire about villa availability and luxury stays."
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-nav py-3 shadow-2xl' : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Name */}
          <a href="#hero" className="flex items-center gap-3 text-white group text-decoration-none">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-bold text-xl shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
              LV
            </div>
            <div>
              <span className="font-extrabold text-2xl tracking-wider text-gradient-gold block leading-none">
                LE VILLA
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-slate-400 font-medium block mt-1">
                Luxury Eco Resort
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Check Booking Button */}
            <button
              onClick={onOpenBookingLookup}
              className="btn-outline text-xs px-3.5 py-2 flex items-center gap-2 rounded-full hover:border-emerald-500/50 hover:text-emerald-400"
              title="Check real-time booking status"
            >
              <Search className="w-3.5 h-3.5 text-emerald-400" />
              <span>Check My Booking</span>
            </button>

            {/* Quick WhatsApp Connect */}
            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all shadow-lg hover:shadow-emerald-500/30"
              title="Connect on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            {/* Book Now Button */}
            <button
              onClick={() => onSelectVillaForBooking && onSelectVillaForBooking()}
              className="btn-gold text-xs px-4 py-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Now</span>
            </button>

            {/* Admin Access Toggle */}
            {isAdminLoggedIn ? (
              <button
                onClick={onOpenAdminPanel}
                className="ml-2 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/50 text-amber-300 text-xs font-semibold flex items-center gap-1.5 hover:bg-amber-500/30 animate-pulse"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Dashboard</span>
              </button>
            ) : (
              <button
                onClick={onOpenAdminModal}
                className="text-slate-500 hover:text-slate-300 p-2 text-xs transition-colors"
                title="Admin Login Portal"
              >
                <ShieldCheck className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={onOpenBookingLookup}
              className="p-2 text-emerald-400 bg-emerald-950/40 rounded-full border border-emerald-500/30 text-xs flex items-center gap-1"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-t border-slate-800 px-6 py-6 mt-3 space-y-4">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-amber-400 py-1"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBookingLookup();
              }}
              className="btn-outline w-full justify-center text-sm py-2.5"
            >
              <Search className="w-4 h-4 text-emerald-400" />
              Check My Booking Status
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onSelectVillaForBooking && onSelectVillaForBooking();
              }}
              className="btn-gold w-full justify-center text-sm py-2.5"
            >
              <Calendar className="w-4 h-4" />
              Reserve A Villa
            </button>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-emerald w-full justify-center text-sm py-2.5"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (isAdminLoggedIn && onOpenAdminPanel) {
                  onOpenAdminPanel();
                } else {
                  onOpenAdminModal();
                }
              }}
              className="w-full text-center text-xs text-slate-400 hover:text-amber-400 py-2 border-t border-slate-800/80 mt-2"
            >
              {isAdminLoggedIn ? '⚡ Open Admin Portal' : '🔒 Staff / Admin Portal'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
