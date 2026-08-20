import React, { useState } from 'react';
import type { Villa } from '../../types';
import { X, Users, Bed, Bath, Sparkles, CheckCircle2, ShieldAlert, Calendar, ArrowRight } from 'lucide-react';
import { AvailabilityCalendar } from './AvailabilityCalendar';
import { RESORT_CONFIG } from '../../data/seedData';

interface VillaDetailModalProps {
  villa: Villa | null;
  onClose: () => void;
  onProceedToBooking: (villa: Villa, checkIn: string, checkOut: string) => void;
}

export const VillaDetailModal: React.FC<VillaDetailModalProps> = ({
  villa,
  onClose,
  onProceedToBooking,
}) => {
  if (!villa) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedCheckIn, setSelectedCheckIn] = useState<string>('');
  const [selectedCheckOut, setSelectedCheckOut] = useState<string>('');

  const imagesList = villa.images.length > 0 ? villa.images.map((i) => i.url) : [villa.featuredImage];

  const handleSelectDates = (checkIn: string, checkOut: string) => {
    setSelectedCheckIn(checkIn);
    setSelectedCheckOut(checkOut);
  };

  const handleStartBooking = () => {
    if (!selectedCheckIn || !selectedCheckOut) {
      alert('Please select valid Check-in and Check-out dates on the calendar first.');
      return;
    }
    onProceedToBooking(villa, selectedCheckIn, selectedCheckOut);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="glass-panel w-full max-w-5xl rounded-3xl overflow-hidden border border-slate-700 shadow-2xl relative max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/90 shrink-0">
          <div>
            <span className="text-xs text-amber-400 font-semibold uppercase tracking-widest block">
              {villa.tagline}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{villa.name}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-8 flex-1">
          {/* Main Gallery Slider */}
          <div className="space-y-3">
            <div className="h-80 sm:h-96 rounded-2xl overflow-hidden relative border border-slate-800">
              <img
                src={imagesList[activeImageIndex]}
                alt={villa.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 right-4 glass-panel px-3 py-1 rounded-full text-xs text-slate-300">
                Image {activeImageIndex + 1} of {imagesList.length}
              </div>
            </div>

            {/* Thumbnail Row */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {imagesList.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                    activeImageIndex === idx ? 'border-amber-400 scale-105' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Villa Specs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 glass-card p-4 rounded-2xl text-center text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase">Capacity</span>
              <strong className="text-white text-sm">{villa.maxGuests} Guests Max</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase">Bedrooms</span>
              <strong className="text-white text-sm">{villa.bedrooms} Master Suites</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase">Estate Size</span>
              <strong className="text-white text-sm">{villa.sizeSqFt.toLocaleString()} Sq. Ft.</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase">Price</span>
              <strong className="text-amber-400 text-sm font-extrabold">₹{villa.pricePerNight.toLocaleString()}/night</strong>
            </div>
          </div>

          {/* Two-Column Details & Availability */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left Column: Description & Amenities */}
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-bold text-white mb-2">About The Villa</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-light">{villa.description}</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-white mb-3">Included Luxury Amenities</h3>
                <div className="grid grid-cols-2 gap-2">
                  {villa.facilities.map((fac, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{fac}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  <span>Villa Rules</span>
                </h3>
                <ul className="list-disc list-inside text-xs text-slate-400 space-y-1">
                  {villa.rules.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Interactive Availability Calendar */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span>Select Dates on Availability Calendar</span>
              </h3>

              <AvailabilityCalendar
                villaId={villa.id}
                selectedCheckIn={selectedCheckIn}
                selectedCheckOut={selectedCheckOut}
                onSelectDates={handleSelectDates}
              />

              <div className="pt-2">
                <button
                  onClick={handleStartBooking}
                  disabled={!selectedCheckIn || !selectedCheckOut}
                  className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                    selectedCheckIn && selectedCheckOut
                      ? 'btn-gold shadow-xl shadow-amber-500/20'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  }`}
                >
                  <span>Proceed to Booking Request</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
