import React, { useState } from 'react';
import type { Villa, Booking } from '../../types';
import { X, MessageCircle, CheckCircle2 } from 'lucide-react';
import { createBooking } from '../../lib/storage';
import { RESORT_CONFIG } from '../../data/seedData';
import { formatWhatsAppBookingMessage, generateWhatsAppLink } from '../../lib/whatsapp';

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('Please enter your full name, phone number, and email address.');
      return;
    }

    const res = createBooking({
      villaId: villa.id,
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        guestsCount,
        specialRequests: specialRequests.trim() || undefined,
      },
      checkInDate,
      checkOutDate,
    });

    if (res.success && res.booking) {
      setCreatedBooking(res.booking);
      if (onBookingCreated) onBookingCreated(res.booking);
    } else {
      setErrorMsg(res.error || 'Failed to process booking request.');
    }
  };

  const content = (
    <div className="bg-white rounded-3xl overflow-hidden border border-[#E2E8E4] shadow-xl text-[#1C2E24]">
      {/* Top Header Badge */}
      <div className="bg-[#1E5631] px-6 py-3 text-white flex items-center justify-between">
        <span className="font-bold text-xs uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">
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
          <div className="w-16 h-16 rounded-full bg-[#EAF3EC] text-[#1E5631] flex items-center justify-center mx-auto text-2xl">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs text-[#1E5631] font-bold uppercase tracking-wider block">
              Booking Request Submitted
            </span>
            <h3 className="text-2xl font-extrabold text-[#1C2E24] mt-1">
              Ref ID: <span className="text-[#1E5631]">{createdBooking.id}</span>
            </h3>
            <p className="text-xs text-[#5A6E62] mt-2 max-w-md mx-auto">
              Your stay request for <strong>{createdBooking.villaName}</strong> has been registered.
            </p>
          </div>

          <div className="bg-[#F8FAF8] p-4 rounded-2xl border border-[#E2E8E4] text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-[#5A6E62]">Guest:</span>
              <strong className="text-[#1C2E24]">{createdBooking.customer.name}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5A6E62]">Check-in / Check-out:</span>
              <strong className="text-[#1C2E24]">{createdBooking.checkInDate} to {createdBooking.checkOutDate}</strong>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#E2E8E4]">
              <span className="text-[#5A6E62]">Estimated Total:</span>
              <strong className="text-[#1E5631] font-extrabold text-sm">₹{createdBooking.totalAmount.toLocaleString('en-IN')}</strong>
            </div>
          </div>

          <div className="space-y-3">
            <a
              href={generateWhatsAppLink(
                RESORT_CONFIG.whatsappNumber,
                formatWhatsAppBookingMessage(createdBooking, 'guest_request')
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green w-full justify-center py-4 text-sm font-extrabold rounded-2xl text-decoration-none"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Confirm Booking via WhatsApp Now 💬</span>
            </a>

            <p className="text-xs text-[#5A6E62] italic">
              We will confirm your booking via WhatsApp shortly.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left 2 Columns: Form Input Fields */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-bold text-sm text-[#1C2E24] mb-2">Your Details</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#5A6E62] block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full bg-[#F8FAF8] text-[#1C2E24] text-xs p-3 rounded-xl border border-[#E2E8E4] focus:border-[#1E5631] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#5A6E62] block">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full bg-[#F8FAF8] text-[#1C2E24] text-xs p-3 rounded-xl border border-[#E2E8E4] focus:border-[#1E5631] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#5A6E62] block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-[#F8FAF8] text-[#1C2E24] text-xs p-3 rounded-xl border border-[#E2E8E4] focus:border-[#1E5631] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#5A6E62] block">Number of Guests</label>
                  <select
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="w-full bg-[#F8FAF8] text-[#1C2E24] text-xs p-3 rounded-xl border border-[#E2E8E4] focus:border-[#1E5631] focus:outline-none font-semibold"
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
                <label className="text-xs font-semibold text-[#5A6E62] block">Special Request (Optional)</label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Any special request?"
                  className="w-full bg-[#F8FAF8] text-[#1C2E24] text-xs p-3 rounded-xl border border-[#E2E8E4] focus:border-[#1E5631] focus:outline-none resize-none"
                />
              </div>

              {errorMsg && <p className="text-xs text-red-600 font-semibold">{errorMsg}</p>}
            </div>

            {/* Right Side Column: Booking Summary Card */}
            <div className="space-y-4">
              <div className="bg-[#F8FAF8] p-5 rounded-2xl border border-[#E2E8E4] space-y-4">
                <h4 className="font-bold text-sm text-[#1C2E24] border-b border-[#E2E8E4] pb-3">
                  Booking Summary
                </h4>

                <div className="space-y-3 text-xs text-[#5A6E62]">
                  <div className="flex justify-between">
                    <span>Villa</span>
                    <strong className="text-[#1C2E24]">{villa.name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Check-in</span>
                    <strong className="text-[#1C2E24]">15 Jun 2026</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Check-out</span>
                    <strong className="text-[#1C2E24]">18 Jun 2026</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Guests</span>
                    <strong className="text-[#1C2E24]">{guestsCount} Guests</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Nights</span>
                    <strong className="text-[#1C2E24]">3 Nights</strong>
                  </div>

                  <div className="pt-3 border-t border-[#E2E8E4] flex justify-between items-center text-sm font-bold">
                    <span className="text-[#1C2E24]">Total</span>
                    <span className="text-[#1E5631] text-base font-extrabold">₹{totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  type="submit"
                  className="btn-green w-full justify-center py-3.5 text-xs font-extrabold rounded-xl"
                >
                  Submit Booking Request
                </button>

                <p className="text-[11px] text-[#5A6E62] text-center flex items-center justify-center gap-1 mt-1">
                  <span>We will confirm your booking via WhatsApp shortly.</span>
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366] fill-[#25D366]" />
                </p>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );

  if (isInlineView) return content;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">{content}</div>
    </div>
  );
};
