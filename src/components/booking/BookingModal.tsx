'use client';

import React, { useState, useEffect } from 'react';
import type { Booking } from '@/types';
import { X, Clock, MessageCircle, Calendar, Users, Send, CheckCircle2 } from 'lucide-react';
import { createBooking, getWhatsAppDirectLink } from '@/lib/storage';
import { format, parseISO } from 'date-fns';

interface BookingModalProps {
  initialCheckIn?: string;
  initialCheckOut?: string;
  onClose: () => void;
  onBookingCreated?: (booking: Booking) => void;
  isInlineView?: boolean;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  initialCheckIn = '2026-08-28',
  initialCheckOut = '2026-08-30',
  onClose,
  onBookingCreated,
  isInlineView = false,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [guestsCount, setGuestsCount] = useState<number>(4);
  const [specialRequests, setSpecialRequests] = useState('');
  const [whatsappOptIn, setWhatsappOptIn] = useState<boolean>(true);

  // Dynamic Check-in & Check-out date selection
  const [checkInDate, setCheckInDate] = useState<string>(initialCheckIn);
  const [checkOutDate, setCheckOutDate] = useState<string>(initialCheckOut);

  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialCheckIn) setCheckInDate(initialCheckIn);
    if (initialCheckOut) setCheckOutDate(initialCheckOut);
  }, [initialCheckIn, initialCheckOut]);

  const formatDateDisplay = (dateStr: string) => {
    try {
      return format(parseISO(dateStr), 'dd MMM yyyy');
    } catch {
      return dateStr;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('Please fill in your name, WhatsApp number, and email.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = createBooking({
        customer: {
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          guestsCount,
          specialRequests: specialRequests.trim() || undefined,
          whatsappOptIn,
        },
        checkInDate,
        checkOutDate,
      });

      if (res.success && res.booking) {
        setCreatedBooking(res.booking);
        if (onBookingCreated) onBookingCreated(res.booking);
      } else {
        setErrorMsg(res.error || 'Failed to submit booking request.');
      }
    } catch (err) {
      setErrorMsg('Error submitting request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const content = (
    <div className="bg-[#0D1F13] rounded-3xl overflow-hidden border border-[#164E27] shadow-2xl text-white">
      {/* Top Header */}
      <div className="bg-[#1E5631] px-6 py-3.5 text-white flex items-center justify-between">
        <span className="font-bold text-xs uppercase tracking-widest bg-white/20 px-3.5 py-1 rounded-full text-white flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>LE VILLA — BOOKING REQUEST FORM</span>
        </span>
        {!isInlineView && (
          <button onClick={onClose} className="text-white hover:text-emerald-200">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {createdBooking ? (
        /* STEP 6 RESULT: Booking Request Received + Continue on WhatsApp */
        <div className="p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#25D366]/20 text-[#25D366] flex items-center justify-center mx-auto text-2xl border border-[#25D366]/40">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div>
            <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider block">
              Booking Request Received!
            </span>
            <h3 className="text-2xl font-extrabold text-white mt-1">
              Booking ID: <span className="text-amber-400">{createdBooking.id}</span>
            </h3>
            <p className="text-xs text-slate-300 mt-2 max-w-md mx-auto leading-relaxed">
              Your request for <strong>Le Villa</strong> from <strong>{formatDateDisplay(createdBooking.checkInDate)}</strong> to <strong>{formatDateDisplay(createdBooking.checkOutDate)}</strong> has been recorded.
            </p>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#164E27] text-left text-xs space-y-2.5">
            <div className="flex justify-between">
              <span className="text-slate-400">Guest Name:</span>
              <strong className="text-white">{createdBooking.customer.name}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">WhatsApp / Phone:</span>
              <strong className="text-emerald-400">{createdBooking.customer.phone}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Dates:</span>
              <strong className="text-emerald-300">{formatDateDisplay(createdBooking.checkInDate)} → {formatDateDisplay(createdBooking.checkOutDate)} ({createdBooking.totalNights} Nights)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Guests:</span>
              <strong className="text-white">{createdBooking.customer.guestsCount} Guests</strong>
            </div>
          </div>

          {/* CONTINUE ON WHATSAPP DIRECT BUTTON */}
          <div className="space-y-3 pt-2">
            <a
              href={getWhatsAppDirectLink(createdBooking)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1EBE5B] text-white w-full justify-center py-4 text-xs font-extrabold rounded-2xl transition-all shadow-xl shadow-[#25D366]/30 flex items-center gap-2 text-decoration-none"
            >
              <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
              <span>Continue on WhatsApp 💬</span>
            </a>

            <p className="text-[11px] text-slate-400">
              Clicking above opens WhatsApp with your pre-filled booking details to confirm availability and discuss pricing directly with our manager.
            </p>
          </div>
        </div>
      ) : (
        /* STEP 3 BOOKING FORM (NO PRICING BOX) */
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-white border-b border-[#164E27] pb-2">
              Select Requested Dates & Guest Details
            </h3>

            {/* DYNAMIC DATE PICKERS */}
            <div className="bg-[#122D1C] p-4 rounded-2xl border border-[#164E27] space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">Check-in Date</label>
                  <input
                    type="date"
                    required
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className="w-full bg-[#08140B] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:outline-none font-bold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">Check-out Date</label>
                  <input
                    type="date"
                    required
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    className="w-full bg-[#08140B] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:outline-none font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 block">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Shovin"
                  className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 block">WhatsApp / Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:outline-none font-medium"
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
                  placeholder="shovin@example.com"
                  className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 block">Number of Guests</label>
                <select
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value))}
                  className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:outline-none font-semibold"
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 block">Special Requests (Optional)</label>
              <textarea
                rows={2}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Any special preferences?"
                className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:outline-none resize-none"
              />
            </div>

            {errorMsg && <p className="text-xs text-red-400 font-semibold">{errorMsg}</p>}

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-[#1E5631] hover:bg-[#164E27] text-white w-full justify-center py-3.5 text-xs font-extrabold rounded-xl transition-all shadow-md shadow-[#1E5631]/20 flex items-center gap-2"
            >
              {isSubmitting ? <span>Submitting...</span> : <span>Submit Booking Request</span>}
            </button>
          </div>
        </form>
      )}
    </div>
  );

  if (isInlineView) return content;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">{content}</div>
    </div>
  );
};
