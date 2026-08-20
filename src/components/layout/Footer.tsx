'use client';

import React from 'react';
import { Leaf, Phone, Mail, MapPin, MessageCircle, Heart, ShieldCheck } from 'lucide-react';
import { RESORT_CONFIG } from '@/data/seedData';
import { generateWhatsAppLink } from '@/lib/whatsapp';

interface FooterProps {
  onOpenBookingLookup: () => void;
  onOpenAdminModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBookingLookup, onOpenAdminModal }) => {
  const whatsappUrl = generateWhatsAppLink(
    RESORT_CONFIG.whatsappNumber,
    'Hello Le Villa, I would like to inquire about villa booking.'
  );

  return (
    <footer className="bg-[#0D1F13] text-[#8A9E92] text-xs pt-16 pb-12 border-t border-[#164E27]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#164E27]">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#1E5631] text-white flex items-center justify-center font-bold text-xl">
                <Leaf className="w-5 h-5 fill-white/20" />
              </div>
              <span className="font-serif-heading font-extrabold text-2xl text-white tracking-tight">
                Le Villa
              </span>
            </div>
            <p className="text-slate-300 text-xs leading-relaxed">
              Experience nature like never before. Book your stay at Le Villa and create beautiful memories with comfort and privacy.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-emerald-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-emerald-400 transition-colors">About Us</a></li>
              <li><a href="#villas" className="hover:text-emerald-400 transition-colors">Villas</a></li>
              <li><a href="#gallery" className="hover:text-emerald-400 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact Us</h4>
            <div className="space-y-2 text-slate-200">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-bold text-emerald-300">{RESORT_CONFIG.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{RESORT_CONFIG.email}</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{RESORT_CONFIG.address}</span>
              </p>
            </div>
          </div>

          {/* Social & Admin */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Follow & Support</h4>
            <div className="flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:scale-105 transition-transform"
                title="Chat on WhatsApp (+91 9321923550)"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
              </a>
              <button
                onClick={onOpenAdminModal}
                className="p-2 rounded-full bg-[#164E27] border border-[#234E32] text-emerald-300 hover:bg-[#1E5631] hover:text-white transition-colors"
                title="Admin Control Panel"
              >
                <ShieldCheck className="w-5 h-5" />
              </button>
            </div>
            <div>
              <button
                onClick={onOpenBookingLookup}
                className="text-xs text-emerald-300 hover:underline font-bold"
              >
                Check My Booking Status 🔍
              </button>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-[11px]">
          <p>© 2026 Le Villa. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Designed with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            <span>for our guests</span>
            <MessageCircle className="w-3 h-3 text-[#25D366] fill-[#25D366] ml-1" />
          </p>
        </div>
      </div>
    </footer>
  );
};
