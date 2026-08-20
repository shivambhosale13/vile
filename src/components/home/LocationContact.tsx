'use client';

import React from 'react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { RESORT_CONFIG } from '@/data/seedData';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export const LocationContact: React.FC = () => {
  const whatsappUrl = generateWhatsAppLink(
    RESORT_CONFIG.whatsappNumber,
    'Hello Green Valley Villa, I would like directions or assistance.'
  );

  return (
    <section id="location" className="py-20 bg-[#08140B] border-t border-[#1C4628]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs uppercase font-bold tracking-widest text-emerald-400">
              FIND US IN NATURE
            </span>
            <h2 className="font-serif-heading text-3xl sm:text-4xl font-extrabold text-white">
              Location & Contact
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Located in the peaceful Green Valley Village, our resort is easily accessible while feeling worlds away from city noise.
            </p>

            <div className="space-y-4 pt-2 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#122D1C] border border-[#1C4628] text-emerald-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm text-white block">Address</strong>
                  <span className="text-slate-300">{RESORT_CONFIG.address}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#122D1C] border border-[#1C4628] text-emerald-400 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm text-white block">Phone / Helpdesk</strong>
                  <span className="text-slate-300">{RESORT_CONFIG.phone}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#122D1C] border border-[#1C4628] text-emerald-400 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm text-white block">Email Inquiries</strong>
                  <span className="text-slate-300">{RESORT_CONFIG.email}</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-[#1E5631] text-xs font-bold py-3 px-6 rounded-xl inline-flex items-center gap-2 text-decoration-none"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contact via WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="h-80 sm:h-96 rounded-3xl overflow-hidden border border-[#1C4628] shadow-2xl relative">
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85"
              alt="Location Map Preview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-[#1E5631] text-xs font-bold py-3 px-6 rounded-xl shadow-xl text-decoration-none"
              >
                Open Google Maps Directions 🗺️
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
