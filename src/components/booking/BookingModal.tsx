import React, { useState } from 'react';
import type { Villa, Booking, Customer } from '../../types';
import { X, Calendar, User, Phone, Mail, Users, MessageSquare, ShieldCheck, CheckCircle2, ArrowRight, ArrowLeft, MessageCircle } from 'lucide-react';
import { createBooking } from '../../lib/storage';
import { RESORT_CONFIG } from '../../data/seedData';
import { formatWhatsAppBookingMessage, generateWhatsAppLink } from '../../lib/whatsapp';
import { format } from 'date-fns';

interface BookingModalProps {
  villa: Villa;
  initialCheckIn: string;
  initialCheckOut: string;
  onClose: () => void;
  onBookingCreated?: (booking: Booking) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  villa,
  initialCheckIn,
  initialCheckOut,
  onClose,
  onBookingCreated,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Price Breakdown, 2: Guest Form, 3: Confirmation
  const [checkInDate, setCheckInDate] = useState<string>(initialCheckIn);
  const [checkOutDate, setCheckOutDate] = useState<string>(initialCheckOut);
  const [guestsCount, setGuestsCount] = useState<number>(Math.min(4, villa.maxGuests));

  // Customer Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Created Booking Record
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);

  // Calculations
  const checkInObj = new Date(checkInDate);
  const checkOutObj = new Date(checkOutDate);
  const diffTime = Math.abs(checkOutObj.getTime() - checkInObj.getTime());
  const totalNights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const baseAmount = totalNights * villa.pricePerNight;
  const taxAmount = Math.round((baseAmount * RESORT_CONFIG.taxPercentage) / 100);
  const totalAmount = baseAmount + taxAmount;

  const handleNextToForm = () => {
    if (!checkInDate || !checkOutDate) {
      setErrorMsg('Please select valid Check-in and Check-out dates.');
      return;
    }
    setErrorMsg(null);
    setStep(2);
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg('Please enter your full name, phone number, and email address.');
      return;
    }

    setIsSubmitting(true);

    const customerData: Customer = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      guestsCount,
      specialRequests: specialRequests.trim() || undefined,
    };

    const result = createBooking({
      villaId: villa.id,
      customer: customerData,
      checkInDate,
      checkOutDate,
    });

    setIsSubmitting(false);

    if (!result.success || !result.booking) {
      setErrorMsg(result.error || 'Failed to submit booking request.');
      return;
    }

    setCreatedBooking(result.booking);
    if (onBookingCreated) {
      onBookingCreated(result.booking);
    }
    setStep(3); // Step 3: Confirmation Screen
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="glass-panel w-full max-w-2xl rounded-3xl overflow-hidden border border-slate-700 shadow-2xl relative">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div>
            <span className="text-xs text-emerald-400 font-semibold uppercase tracking-widest block">
              Step {step} of 3 • Luxury Reservation
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">{villa.name}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Summary & Price Breakdown */}
        {step === 1 && (
          <div className="p-6 space-y-6">
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-3 text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="text-slate-400">Check-in Date:</span>
                <strong className="text-white text-sm">{format(checkInObj, 'dd MMM yyyy')} ({RESORT_CONFIG.checkInTime})</strong>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="text-slate-400">Check-out Date:</span>
                <strong className="text-white text-sm">{format(checkOutObj, 'dd MMM yyyy')} ({RESORT_CONFIG.checkOutTime})</strong>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Total Duration:</span>
                <strong className="text-emerald-400 text-sm font-bold">{totalNights} Night(s)</strong>
              </div>
            </div>

            {/* Guests Selector */}
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 flex items-center justify-between">
              <div>
                <label className="text-xs font-bold text-white block">Number of Guests</label>
                <span className="text-[11px] text-slate-400">Max capacity: {villa.maxGuests} guests</span>
              </div>
              <select
                value={guestsCount}
                onChange={(e) => setGuestsCount(Number(e.target.value))}
                className="bg-slate-800 text-white text-xs font-semibold p-2 rounded-xl border border-slate-700 focus:outline-none"
              >
                {Array.from({ length: villa.maxGuests }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Table */}
            <div className="glass-card p-5 rounded-2xl space-y-3 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Base Rate (₹{villa.pricePerNight.toLocaleString()} × {totalNights} nights)</span>
                <span>₹{baseAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Taxes & GST ({RESORT_CONFIG.taxPercentage}%)</span>
                <span>₹{taxAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="pt-3 border-t border-slate-700/80 flex justify-between items-center text-sm font-bold text-white">
                <span>Total Amount Payable</span>
                <span className="text-amber-400 text-lg font-extrabold">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {errorMsg && <p className="text-xs text-red-400 font-semibold">{errorMsg}</p>}

            <button onClick={handleNextToForm} className="btn-gold w-full justify-center py-3.5 text-sm font-bold">
              <span>Enter Guest Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Step 2: Guest Details Form */}
        {step === 2 && (
          <form onSubmit={handleSubmitBooking} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-emerald-400" /> Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohan Sharma"
                  className="w-full bg-slate-900 text-white text-xs p-3 rounded-xl border border-slate-800 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-amber-400" /> Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-slate-900 text-white text-xs p-3 rounded-xl border border-slate-800 focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-cyan-400" /> Email Address *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="rohan.sharma@example.com"
                className="w-full bg-slate-900 text-white text-xs p-3 rounded-xl border border-slate-800 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {/* Special Requests */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5 text-slate-400" /> Special Requests (Optional)
              </label>
              <textarea
                rows={2}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="e.g. Anniversary decor, early check-in, dietary preferences..."
                className="w-full bg-slate-900 text-white text-xs p-3 rounded-xl border border-slate-800 focus:border-emerald-500 focus:outline-none resize-none"
              />
            </div>

            {errorMsg && <p className="text-xs text-red-400 font-semibold">{errorMsg}</p>}

            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="btn-outline text-xs py-3 px-4 rounded-xl"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-emerald flex-1 justify-center py-3.5 text-sm font-bold"
              >
                {isSubmitting ? 'Verifying Availability...' : 'Submit Booking Request 🏰'}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Success Confirmation & WhatsApp Trigger */}
        {step === 3 && createdBooking && (
          <div className="p-6 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto text-2xl shadow-xl shadow-emerald-500/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs text-amber-400 font-bold uppercase tracking-wider block">
                Booking Request Placed Successfully
              </span>
              <h3 className="text-2xl font-extrabold text-white mt-1">
                Booking ID: <span className="text-emerald-400">{createdBooking.id}</span>
              </h3>
              <p className="text-xs text-slate-300 mt-2 max-w-md mx-auto">
                Your reservation dates for <strong>{createdBooking.villaName}</strong> have been temporarily locked.
              </p>
            </div>

            {/* Booking Details Summary Card */}
            <div className="glass-card p-4 rounded-2xl text-left text-xs space-y-2 border border-slate-800">
              <div className="flex justify-between">
                <span className="text-slate-400">Guest Name:</span>
                <strong className="text-white">{createdBooking.customer.name}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Check-in → Check-out:</span>
                <strong className="text-white">{createdBooking.checkInDate} to {createdBooking.checkOutDate}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Nights & Guests:</span>
                <strong className="text-white">{createdBooking.totalNights} Night(s), {createdBooking.customer.guestsCount} Guests</strong>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-800">
                <span className="text-slate-400 font-semibold">Total Amount Payable:</span>
                <strong className="text-amber-400 text-sm">₹{createdBooking.totalAmount.toLocaleString('en-IN')}</strong>
              </div>
            </div>

            {/* Big Green WhatsApp Trigger Button */}
            <div className="space-y-3">
              <a
                href={generateWhatsAppLink(
                  RESORT_CONFIG.whatsappNumber,
                  formatWhatsAppBookingMessage(createdBooking, 'guest_request')
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-emerald w-full justify-center py-4 text-sm font-extrabold rounded-2xl shadow-xl shadow-emerald-500/30 text-decoration-none"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send Booking Details via WhatsApp Now 💬</span>
              </a>

              <p className="text-[11px] text-slate-400 italic">
                * Clicking above opens WhatsApp pre-filled with your Booking ID and details for owner confirmation.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
