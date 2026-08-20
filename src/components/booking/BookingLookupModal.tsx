import React, { useState } from 'react';
import { X, Search, Calendar, Phone, CheckCircle2, Clock, AlertCircle, MapPin, MessageCircle } from 'lucide-react';
import { lookupBooking } from '../../lib/storage';
import type { Booking } from '../../types';
import { RESORT_CONFIG } from '../../data/seedData';
import { generateWhatsAppLink } from '../../lib/whatsapp';

interface BookingLookupModalProps {
  onClose: () => void;
}

export const BookingLookupModal: React.FC<BookingLookupModalProps> = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<Booking[] | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const found = lookupBooking(searchQuery);
    setResults(found);
    setHasSearched(true);
  };

  const getStatusBadge = (status: Booking['status']) => {
    switch (status) {
      case 'confirmed':
        return <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold">🟢 CONFIRMED</span>;
      case 'pending_payment':
      case 'payment_processing':
        return <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold">🟡 PENDING CONFIRMATION</span>;
      case 'completed':
        return <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-bold">🔵 STAY COMPLETED</span>;
      case 'cancelled':
      case 'failed':
      case 'expired':
        return <span className="px-3 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/40 text-xs font-bold">🔴 CANCELLED</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="glass-panel w-full max-w-2xl rounded-3xl overflow-hidden border border-slate-700 shadow-2xl relative">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">Check My Booking Status</h2>
              <p className="text-xs text-slate-400">Enter your Booking ID or registered Mobile Phone Number</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input Bar */}
        <div className="p-6 space-y-6">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g. LV-2026-0814 or 9820012345"
                className="w-full bg-slate-900 text-white text-sm p-3.5 pl-10 rounded-2xl border border-slate-800 focus:border-amber-500 focus:outline-none"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-4" />
            </div>

            <button type="submit" className="btn-gold px-6 py-3.5 rounded-2xl text-xs font-bold shrink-0">
              Search
            </button>
          </form>

          {/* Results Container */}
          {hasSearched && (
            <div className="space-y-4">
              {results && results.length > 0 ? (
                results.map((booking) => (
                  <div key={booking.id} className="glass-card p-5 rounded-2xl border border-slate-800 space-y-4">
                    {/* Status Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Booking Reference</span>
                        <h4 className="text-lg font-extrabold text-white">{booking.id}</h4>
                      </div>
                      <div>{getStatusBadge(booking.status)}</div>
                    </div>

                    {/* Booking Specs Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <span className="text-slate-400 block text-[10px]">Villa Name</span>
                        <strong className="text-white">{booking.villaName}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Check-in Date</span>
                        <strong className="text-emerald-400">{booking.checkInDate}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Check-out Date</span>
                        <strong className="text-amber-400">{booking.checkOutDate}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Guest Name</span>
                        <strong className="text-white">{booking.customer.name}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Total Stay</span>
                        <strong className="text-white">{booking.totalNights} Night(s)</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Total Amount</span>
                        <strong className="text-amber-300 font-extrabold">₹{booking.totalAmount.toLocaleString('en-IN')}</strong>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="pt-2 flex justify-end gap-3 border-t border-slate-800">
                      <a
                        href={generateWhatsAppLink(
                          RESORT_CONFIG.whatsappNumber,
                          `Hello Le Villa, I am checking status for Booking ID: ${booking.id}`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-emerald text-xs py-2 px-4 rounded-xl text-decoration-none"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 glass-card rounded-2xl border border-slate-800 space-y-2">
                  <AlertCircle className="w-8 h-8 text-amber-400 mx-auto" />
                  <h4 className="text-sm font-bold text-white">No Booking Found</h4>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    We couldn't find any reservation matching "{searchQuery}". Please verify your Booking ID or registered phone number.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
