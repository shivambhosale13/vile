import React from 'react';
import { RESORT_CONFIG } from '../../data/seedData';
import { Sparkles, Phone, Mail, MapPin, MessageCircle, Heart, ShieldCheck } from 'lucide-react';
import { generateWhatsAppLink } from '../../lib/whatsapp';

interface FooterProps {
  onOpenBookingLookup: () => void;
  onOpenAdminModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBookingLookup, onOpenAdminModal }) => {
  const whatsappUrl = generateWhatsAppLink(
    RESORT_CONFIG.whatsappNumber,
    "Hello Le Villa Concierge, I would like to inquire about villa booking."
  );

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-900">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3 text-white">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-bold text-xl shadow-lg shadow-amber-500/20">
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
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Pristine cliffside private pool villas, bespoke chef dining, and unforgettable hospitality in Lonavala, Maharashtra.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#hero" className="hover:text-amber-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-400 transition-colors">About Property</a></li>
              <li><a href="#villas" className="hover:text-amber-400 transition-colors">Villas & Pricing</a></li>
              <li><a href="#facilities" className="hover:text-amber-400 transition-colors">Facilities & Amenities</a></li>
              <li><a href="#gallery" className="hover:text-amber-400 transition-colors">Photo Gallery</a></li>
              <li><a href="#location" className="hover:text-amber-400 transition-colors">Location Directions</a></li>
            </ul>
          </div>

          {/* Guest Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Guest Services</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={onOpenBookingLookup} className="hover:text-emerald-400 transition-colors text-left">
                  Check Booking Status 🔍
                </button>
              </li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">
                  WhatsApp Concierge 💬
                </a>
              </li>
              <li>
                <button onClick={onOpenAdminModal} className="hover:text-amber-400 transition-colors text-left flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Admin / Owner Portal</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Resort Desk</h4>
            <div className="space-y-2">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{RESORT_CONFIG.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{RESORT_CONFIG.email}</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{RESORT_CONFIG.address}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© {new Date().getFullYear()} Le Villa Luxury Resort & Spa. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            <span>Crafted with luxury</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            <span>for exclusive stays.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
