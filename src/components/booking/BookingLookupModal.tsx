'use client';

import React, { useState } from 'react';
import type { Booking } from '@/types';
import { getBookingByIdOrPhone } from '@/lib/storage';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { RESORT_CONFIG } from '@/data/seedData';
import { X, Search, Calendar, Users, Home, Phone, AlertCircle, MessageCircle } from 'lucide-react';

interface BookingLookupModalProps {
  onClose: () => void;
}

export const BookingLookupModal: React.FC<BookingLookupModalProps> = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [foundBooking, setFoundBooking] = useState<Booking | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const result = getBookingByIdOrPhone(searchQuery.trim());
    setFoundBooking(result);
    setHasSearched(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0C1E12] rounded-3xl overflow-hidden border border-[#1C4628] shadow-2xl max-w-md w-full text-white">
        {/* Header */}
        <div className="bg-[#1E5631] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-emerald-300" />
            <h3 className="font-serif-heading font-bold text-base text-white">Check Booking Status</h3>
          </div>
          <button onClick={onClose} className="text-white hover:text-emerald-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <form onSubmit={handleSearch} className="space-y-3">
            <label className="text-xs text-slate-300 font-semibold block">
              Enter Booking Ref ID (e.g. GVV001) or Mobile Phone Number:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="GVV001 or 9820012345"
                className="flex-1 bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#1C4628] focus:border-[#1E5631] focus:outline-none"
              />
              <button type="submit" className="btn-[#1E5631] text-xs font-bold py-3 px-4 rounded-xl">
                Search
              </button>
            </div>
          </form>

          {hasSearched && (
            <div>
              {foundBooking ? (
                <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#1C4628] space-y-4">
                  <div className="flex items-center justify-between border-b border-[#1C4628] pb-3">
                    <div>
                      <span className="text-[10px] text-emerald-400 font-bold uppercase block">Booking ID</span>
                      <strong className="text-base text-white">{foundBooking.id}</strong>
                    </div>
                    <div>
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                          foundBooking.status === 'confirmed'
                            ? 'bg-[#1E5631] text-white'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        }`}
                      >
                        {foundBooking.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <Home className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{foundBooking.villaName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{foundBooking.checkInDate} to {foundBooking.checkOutDate} ({foundBooking.totalNights} Nights)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{foundBooking.customer.name} ({foundBooking.customer.guestsCount} Guests)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{foundBooking.customer.phone}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#1C4628] flex items-center justify-between text-sm">
                    <span className="text-slate-400">Total Amount:</span>
                    <strong className="text-emerald-400 font-extrabold">₹{foundBooking.totalAmount.toLocaleString('en-IN')}</strong>
                  </div>

                  <a
                    href={generateWhatsAppLink(
                      RESORT_CONFIG.whatsappNumber,
                      `Hello, I want to check the status of my Booking ID: ${foundBooking.id}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-[#1E5631] w-full justify-center py-3 text-xs font-bold rounded-xl flex items-center gap-2 text-decoration-none"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Inquire via WhatsApp</span>
                  </a>
                </div>
              ) : (
                <div className="bg-red-950/30 p-4 rounded-2xl border border-red-800/40 text-center text-xs text-red-300 space-y-1">
                  <AlertCircle className="w-6 h-6 mx-auto text-red-400" />
                  <p className="font-bold">No reservation found</p>
                  <p className="text-[11px] text-red-400">Please verify your Booking ID or Mobile number and try again.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
