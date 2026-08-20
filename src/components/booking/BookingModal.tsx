'use client';

import React, { useState } from 'react';
import type { Villa, Booking } from '@/types';
import { X, MessageCircle, CheckCircle2 } from 'lucide-react';
import { createBooking } from '@/lib/storage';
import { RESORT_CONFIG } from '@/data/seedData';
import { formatWhatsAppBookingMessage, generateWhatsAppLink } from '@/lib/whatsapp';

interface BookingModalProps {
  villa: Villa;
  initialCheckIn?: string;
  initialCheckOut?: string;
  onClose: () => void;
  onBookingCreated?: (booking: Booking) => void;
  isInlineView?: boolean;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  villa,
  initialCheckIn = '2026-06-15',
  initialCheckOut = '2026-06-18',
  onClose,
  onBookingCreated,
  isInlineView = false,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [guestsCount, setGuestsCount] = useState<number>(4);
  const [specialRequests, setSpecialRequests] = useState('');
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const checkInDate = initialCheckIn || '2026-06-15';
  const checkOutDate = initialCheckOut || '2026-06-18';
  const totalNights = 3;
  const totalAmount = villa.pricePerNight * totalNights;

  const handleCreateBooking = () => {
    const guestName = name.trim() || 'Guest';
    const guestPhone = phone.trim() || '9321923550';
    const guestEmail = email.trim() || 'guest@example.com';

    const res = createBooking({
      villaId: villa.id,
      customer: {
        name: guestName,
        phone: guestPhone,
        email: guestEmail,
        guestsCount,
        specialRequests: specialRequests.trim() || undefined,
      },
      checkInDate,
      checkOutDate,
    });

    if (res.success && res.booking) {
      setCreatedBooking(res.booking);
      if (onBookingCreated) onBookingCreated(res.booking);
      return res.booking;
    }
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('Please enter your full name, phone number, and email address.');
      return;
    }

    const b = handleCreateBooking();
    if (!b) {
      setErrorMsg('Failed to create booking.');
    }
  };

  const currentBookingForWhatsApp: Booking = createdBooking || {
    id: 'LV-2026-0814',
    villaId: villa.id,
    villaName: villa.name,
    customer: {
      name: name.trim() || 'Guest',
      phone: phone.trim() || '9321923550',
      email: email.trim() || 'guest@example.com',
      guestsCount,
      specialRequests: specialRequests.trim() || undefined,
    },
    checkInDate,
    checkOutDate,
    totalNights,
    pricePerNight: villa.pricePerNight,
    baseAmount: totalAmount,
    taxAmount: 0,
    totalAmount,
    status: 'pending_payment',
    createdAt: new Date().toISOString(),
  };

  const whatsappDirectUrl = generateWhatsAppLink(
    RESORT_CONFIG.whatsappNumber,
    formatWhatsAppBookingMessage(currentBookingForWhatsApp, 'guest_request')
  );

  const content = (
    <div className="bg-[#0D1F13] rounded-3xl overflow-hidden border border-[#164E27] shadow-2xl text-white">
      {/* Top Header Badge */}
      <div className="bg-[#1E5631] px-6 py-3.5 text-white flex items-center justify-between">
        <span className="font-bold text-xs uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full text-white">
          BOOKING FORM
        </span>
        {!isInlineView && (
          <button onClick={onClose} className="text-white hover:text-emerald-200">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {createdBooking ? (
        <div className="p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#1E5631]/40 text-emerald-400 flex items-center justify-center mx-auto text-2xl border border-emerald-500/40">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider block">
              Booking Request Submitted
            </span>
            <h3 className="text-2xl font-extrabold text-white mt-1">
              Ref ID: <span className="text-emerald-400">{createdBooking.id}</span>
            </h3>
            <p className="text-xs text-slate-300 mt-2 max-w-md mx-auto">
              Your stay request for <strong>{createdBooking.villaName}</strong> has been registered.
            </p>
          </div>

          <div className="bg-[#122D1C] p-4 rounded-2xl border border-[#164E27] text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Guest:</span>
              <strong className="text-white">{createdBooking.customer.name}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Check-in / Check-out:</span>
              <strong className="text-white">{createdBooking.checkInDate} to {createdBooking.checkOutDate}</strong>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#164E27]">
              <span className="text-slate-400">Estimated Total:</span>
              <strong className="text-emerald-400 font-extrabold text-sm">₹{createdBooking.totalAmount.toLocaleString('en-IN')}</strong>
            </div>
          </div>

          <div className="space-y-3">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1EBE5B] text-white w-full justify-center py-4 text-sm font-extrabold rounded-2xl flex items-center gap-2 text-decoration-none shadow-lg shadow-[#25D366]/30 transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Confirm Booking via WhatsApp Now 💬</span>
            </a>

            <p className="text-xs text-slate-400 italic">
              Clicking will open WhatsApp to confirm your stay directly with Le Villa.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left 2 Columns: Form Input Fields */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-bold text-sm text-white mb-2">Your Details</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:border-[#1E5631] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:border-[#1E5631] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:border-[#1E5631] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">Number of Guests</label>
                  <select
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:border-[#1E5631] focus:outline-none font-semibold"
                  >
                    {Array.from({ length: villa.maxGuests }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 block">Special Request (Optional)</label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Any special request?"
                  className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:border-[#1E5631] focus:outline-none resize-none"
                />
              </div>

              {errorMsg && <p className="text-xs text-red-400 font-semibold">{errorMsg}</p>}
            </div>

            {/* Right Side Column: Booking Summary Card */}
            <div className="space-y-4">
              <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#164E27] space-y-4">
                <h4 className="font-bold text-sm text-white border-b border-[#164E27] pb-3">
                  Booking Summary
                </h4>

                <div className="space-y-3 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Villa</span>
                    <strong className="text-white">{villa.name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Check-in</span>
                    <strong className="text-white">15 Jun 2026</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Check-out</span>
                    <strong className="text-white">18 Jun 2026</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Guests</span>
                    <strong className="text-white">{guestsCount} Guests</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Nights</span>
                    <strong className="text-white">3 Nights</strong>
                  </div>

                  <div className="pt-3 border-t border-[#164E27] flex justify-between items-center text-sm font-bold">
                    <span className="text-white">Total</span>
                    <span className="text-emerald-400 text-base font-extrabold">₹{totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    handleCreateBooking();
                  }}
                  className="bg-[#25D366] hover:bg-[#1EBE5B] text-white w-full justify-center py-3.5 text-xs font-extrabold rounded-xl flex items-center gap-2 text-decoration-none shadow-md shadow-[#25D366]/20 transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Book Now via WhatsApp 💬</span>
                </a>

                <button
                  type="submit"
                  className="w-full bg-[#1E5631] hover:bg-[#164E27] text-white justify-center py-3 text-xs font-bold rounded-xl transition-colors"
                >
                  Submit Booking Request
                </button>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );

  if (isInlineView) return content;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">{content}</div>
    </div>
  );
};
