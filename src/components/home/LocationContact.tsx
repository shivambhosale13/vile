import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { RESORT_CONFIG } from '../../data/seedData';
import { generateWhatsAppLink } from '../../lib/whatsapp';

export const LocationContact: React.FC = () => {
  const whatsappUrl = generateWhatsAppLink(
    RESORT_CONFIG.whatsappNumber,
    "Hello Green Valley Villa, I would like directions or assistance."
  );

  return (
    <section id="location" className="py-20 bg-white border-t border-[#E2E8E4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-serif-heading text-3xl sm:text-4xl font-extrabold text-[#1C2E24]">
              Location & Contact
            </h2>
            <p className="text-sm text-[#5A6E62] leading-relaxed">
              Located in the peaceful Green Valley Village, our resort is easily accessible while feeling worlds away from city noise.
            </p>

            <div className="space-y-4 pt-2 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#EAF3EC] text-[#1E5631] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm text-[#1C2E24] block">Address</strong>
                  <span className="text-[#5A6E62]">{RESORT_CONFIG.address}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#EAF3EC] text-[#1E5631] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm text-[#1C2E24] block">Phone / Helpdesk</strong>
                  <span className="text-[#5A6E62]">{RESORT_CONFIG.phone}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#EAF3EC] text-[#1E5631] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-sm text-[#1C2E24] block">Email Inquiries</strong>
                  <span className="text-[#5A6E62]">{RESORT_CONFIG.email}</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green text-xs font-bold py-3 px-6 rounded-xl text-decoration-none"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contact via WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="h-80 sm:h-96 rounded-3xl overflow-hidden border border-[#E2E8E4] shadow-md relative">
            <img
              src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=85"
              alt="Location Map Preview"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-green text-xs font-bold py-3 px-6 rounded-xl shadow-xl text-decoration-none"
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
