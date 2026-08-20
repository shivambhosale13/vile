'use client';

import React, { useState, useEffect } from 'react';
import type { Villa, Booking } from '@/types';
import { X, Clock, ShieldCheck, MessageCircle, Calendar, Users, DollarSign } from 'lucide-react';
import { createBooking } from '@/lib/storage';
import { RESORT_CONFIG } from '@/data/seedData';
import { format, parseISO } from 'date-fns';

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
  initialCheckIn = '2026-08-25',
  initialCheckOut = '2026-08-28',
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

  // Sync state if props change (e.g. from Availability Calendar selection)
  useEffect(() => {
    if (initialCheckIn) setCheckInDate(initialCheckIn);
    if (initialCheckOut) setCheckOutDate(initialCheckOut);
  }, [initialCheckIn, initialCheckOut]);

  // Dynamic calculations based on selected dates
  const calculatePricing = () => {
    try {
      const inD = new Date(checkInDate);
      const outD = new Date(checkOutDate);
      const diffMs = outD.getTime() - inD.getTime();
      const calcNights = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      const totalNights = calcNights > 0 ? calcNights : 1;

      const baseAmount = totalNights * villa.pricePerNight;
      const taxAmount = Math.round((baseAmount * (RESORT_CONFIG.taxPercentage || 12)) / 100);
      const totalAmount = baseAmount + taxAmount;

      return { totalNights, baseAmount, taxAmount, totalAmount };
    } catch {
      return { totalNights: 1, baseAmount: villa.pricePerNight, taxAmount: 0, totalAmount: villa.pricePerNight };
    }
  };

  const { totalNights, baseAmount, taxAmount, totalAmount } = calculatePricing();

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
      setErrorMsg('Please enter your full name, Mobile/WhatsApp number, and email address.');
      return;
    }

    if (!whatsappOptIn) {
      setErrorMsg('Please consent to receiving booking updates on WhatsApp to proceed.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Send to Backend API
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          villaId: villa.id,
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
        }),
      });

      const data = await response.json();

      if (data.success && data.booking) {
        setCreatedBooking(data.booking);
        if (onBookingCreated) onBookingCreated(data.booking);
      } else {
        // Fallback local persistence call
        const res = createBooking({
          villaId: villa.id,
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
      }
    } catch (err) {
      const res = createBooking({
        villaId: villa.id,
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
        setErrorMsg('Network error submitting request.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const content = (
    <div className="bg-[#0D1F13] rounded-3xl overflow-hidden border border-[#164E27] shadow-2xl text-white">
      {/* Top Header Badge */}
      <div className="bg-[#1E5631] px-6 py-3.5 text-white flex items-center justify-between">
        <span className="font-bold text-xs uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full text-white flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>RESERVATION & BOOKING FORM</span>
        </span>
        {!isInlineView && (
          <button onClick={onClose} className="text-white hover:text-emerald-200">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {createdBooking ? (
        /* STEP 1 COMPLETE RESULT: Pending Status Message with Exact Dates */
        <div className="p-8 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto text-2xl border border-amber-500/40">
            <Clock className="w-9 h-9 animate-spin-slow" />
          </div>

          <div>
            <span className="text-xs text-amber-400 font-bold uppercase tracking-wider block">
              Booking Request Received
            </span>
            <h3 className="text-2xl font-extrabold text-white mt-1">
              Booking ID: <span className="text-amber-400">{createdBooking.id}</span>
            </h3>
            <p className="text-xs text-slate-300 mt-2 max-w-md mx-auto">
              We have received your booking request for <strong>{createdBooking.villaName}</strong>. Our team will review availability and confirm your reservation shortly via WhatsApp.
            </p>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#164E27] text-left text-xs space-y-2.5">
            <div className="flex justify-between">
              <span className="text-slate-400">Guest Name:</span>
              <strong className="text-white">{createdBooking.customer.name}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Mobile / WhatsApp:</span>
              <strong className="text-emerald-400">{createdBooking.customer.phone}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Stay Dates:</span>
              <strong className="text-emerald-300 font-bold">{formatDateDisplay(createdBooking.checkInDate)} → {formatDateDisplay(createdBooking.checkOutDate)} ({createdBooking.totalNights} Nights)</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Current Status:</span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold text-[10px]">
                PENDING ADMIN CONFIRMATION
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#164E27]">
              <span className="text-slate-400">Estimated Total:</span>
              <strong className="text-emerald-400 font-extrabold text-sm">₹{createdBooking.totalAmount.toLocaleString('en-IN')}</strong>
            </div>
          </div>

          <div className="bg-[#164E27]/50 p-4 rounded-xl border border-emerald-500/30 text-xs text-slate-200 flex items-center gap-3 text-left">
            <MessageCircle className="w-6 h-6 text-[#25D366] shrink-0 fill-[#25D366]/20" />
            <p className="text-[11px] leading-relaxed">
              Once our administrator confirms your booking, an official WhatsApp message will be sent automatically to <strong className="text-emerald-300">{createdBooking.customer.phone}</strong>.
            </p>
          </div>
        </div>
      ) : (
        /* STEP 1 INPUT FORM WITH DYNAMIC DATE SELECTION */
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left 2 Columns: Form Fields */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-bold text-sm text-white mb-2">Guest & Contact Information</h3>

              {/* DYNAMIC DATE PICKERS */}
              <div className="bg-[#122D1C] p-4 rounded-2xl border border-[#164E27] space-y-3">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                  Select Stay Dates
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300 block">Check-in Date</label>
                    <input
                      type="date"
                      required
                      value={checkInDate}
                      onChange={(e) => setCheckInDate(e.target.value)}
                      className="w-full bg-[#08140B] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:border-[#1E5631] focus:outline-none font-bold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300 block">Check-out Date</label>
                    <input
                      type="date"
                      required
                      value={checkOutDate}
                      onChange={(e) => setCheckOutDate(e.target.value)}
                      className="w-full bg-[#08140B] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:border-[#1E5631] focus:outline-none font-bold"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:border-[#1E5631] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 block">
                    Mobile / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:border-[#1E5631] focus:outline-none font-medium"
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
                    placeholder="rahul@example.com"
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
                <label className="text-xs font-semibold text-slate-300 block">Special Requests (Optional)</label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Any specific preferences?"
                  className="w-full bg-[#122D1C] text-white text-xs p-3 rounded-xl border border-[#164E27] focus:border-[#1E5631] focus:outline-none resize-none"
                />
              </div>

              {/* WhatsApp Permission Checkbox */}
              <div className="pt-2 border-t border-[#164E27]">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-200">
                  <input
                    type="checkbox"
                    checked={whatsappOptIn}
                    onChange={(e) => setWhatsappOptIn(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded text-[#1E5631] focus:ring-[#1E5631] bg-[#122D1C] border-[#164E27]"
                  />
                  <span>
                    <strong>☑ I agree to receive booking updates and confirmations on WhatsApp.</strong>
                  </span>
                </label>
              </div>

              {errorMsg && <p className="text-xs text-red-400 font-semibold">{errorMsg}</p>}
            </div>

            {/* Right Side Column: Dynamic Summary & Calculation */}
            <div className="space-y-4">
              <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#164E27] space-y-4">
                <h4 className="font-bold text-sm text-white border-b border-[#164E27] pb-3 flex items-center justify-between">
                  <span>Booking Summary</span>
                  <span className="text-[10px] text-emerald-400 font-bold bg-[#1E5631] px-2 py-0.5 rounded-full">
                    {totalNights} {totalNights === 1 ? 'Night' : 'Nights'}
                  </span>
                </h4>

                <div className="space-y-3 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Villa</span>
                    <strong className="text-white font-bold">{villa.name}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Check-in</span>
                    <strong className="text-emerald-300 font-bold">{formatDateDisplay(checkInDate)}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Check-out</span>
                    <strong className="text-emerald-300 font-bold">{formatDateDisplay(checkOutDate)}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Rate</span>
                    <strong className="text-white">₹{villa.pricePerNight.toLocaleString('en-IN')} × {totalNights} night(s)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Taxes & Fees (12%)</span>
                    <strong className="text-slate-300">₹{taxAmount.toLocaleString('en-IN')}</strong>
                  </div>

                  <div className="pt-3 border-t border-[#164E27] flex justify-between items-center text-sm font-bold">
                    <span className="text-white">Total Amount</span>
                    <span className="text-emerald-400 text-base font-extrabold">₹{totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#1E5631] hover:bg-[#164E27] text-white w-full justify-center py-3.5 text-xs font-extrabold rounded-xl transition-all shadow-md shadow-[#1E5631]/20 flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Submitting Request...</span>
                  ) : (
                    <span>Submit Booking Request</span>
                  )}
                </button>

                <p className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1 mt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Request received with status = pending</span>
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
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">{content}</div>
    </div>
  );
};
