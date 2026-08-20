'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/home/HeroSection';
import { AboutSection } from '@/components/home/AboutSection';
import { VillaGrid } from '@/components/home/VillaGrid';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';
import { FacilitiesSection } from '@/components/home/FacilitiesSection';
import { GallerySection } from '@/components/home/GallerySection';
import { LocationContact } from '@/components/home/LocationContact';
import { VillaDetailModal } from '@/components/villa/VillaDetailModal';
import { AvailabilityCalendar } from '@/components/villa/AvailabilityCalendar';
import { BookingModal } from '@/components/booking/BookingModal';
import { BookingLookupModal } from '@/components/booking/BookingLookupModal';
import { AdminLoginModal } from '@/components/admin/AdminLoginModal';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { getVillas, initializeStorage } from '@/lib/storage';
import type { Villa, Booking } from '@/types';
import { LayoutGrid, Monitor, Sparkles } from 'lucide-react';

export default function HomePage() {
  const [villas, setVillas] = useState<Villa[]>([]);
  const [selectedVillaForDetails, setSelectedVillaForDetails] = useState<Villa | null>(null);

  // Active View mode: 'full-showcase' (matching 2-column reference layout) or 'home' / 'details' / 'calendar' / 'booking' / 'admin'
  const [activeView, setActiveView] = useState<
    'home' | 'details' | 'calendar' | 'booking' | 'admin' | 'full-showcase'
  >('full-showcase');

  // Booking state
  const [selectedVillaForBooking, setSelectedVillaForBooking] = useState<Villa | null>(null);
  const [bookingCheckIn, setBookingCheckIn] = useState<string>('2026-06-15');
  const [bookingCheckOut, setBookingCheckOut] = useState<string>('2026-06-18');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Modals state
  const [isLookupModalOpen, setIsLookupModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);

  useEffect(() => {
    initializeStorage();
    const fetchedVillas = getVillas();
    setVillas(fetchedVillas);
    if (fetchedVillas.length > 0) {
      setSelectedVillaForBooking(fetchedVillas[0]);
    }
  }, []);

  const handleOpenVillaDetails = (villa: Villa) => {
    setSelectedVillaForDetails(villa);
    setActiveView('details');
  };

  const handleOpenVillaBooking = (villa?: Villa) => {
    const target = villa || villas[0] || null;
    setSelectedVillaForBooking(target);
    setIsBookingModalOpen(true);
    setActiveView('booking');
  };

  const currentVilla = selectedVillaForBooking || villas[0];

  return (
    <div className="min-h-screen bg-[#08140B] text-[#F8FAF8] selection:bg-[#1E5631] selection:text-white font-sans">
      {/* Top Next.js Premium Showcase Switcher */}
      <div className="bg-[#091C0E] border-b border-[#1A4526] text-xs px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-2 z-50 relative">
        <div className="flex items-center gap-2 text-emerald-400">
          <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span className="font-bold tracking-wide">
            Green Valley Villa — Next.js 15 App Router Ultra-Luxury Architecture
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveView('full-showcase')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeView === 'full-showcase'
                ? 'bg-[#1E5631] text-white shadow-md shadow-[#1E5631]/40'
                : 'bg-[#122D1C] text-emerald-200 hover:bg-[#1A4526]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>2-Column Mockup Presentation</span>
          </button>

          <button
            onClick={() => setActiveView('home')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeView === 'home'
                ? 'bg-[#1E5631] text-white shadow-md shadow-[#1E5631]/40'
                : 'bg-[#122D1C] text-emerald-200 hover:bg-[#1A4526]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Interactive Full Website</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <Navbar
        onOpenBookingLookup={() => setIsLookupModalOpen(true)}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
        onSelectVillaForBooking={() => handleOpenVillaBooking()}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenAdminPanel={() => setIsAdminDashboardOpen(true)}
        activeView={activeView === 'full-showcase' ? 'home' : activeView}
        setActiveView={(v) => setActiveView(v)}
      />

      {/* RENDER MODE 1: FULL SHOWCASE PRESENTATION (EXACT MATCH TO USER REFERENCE IMAGE) */}
      {activeView === 'full-showcase' && (
        <div className="max-w-[1550px] mx-auto p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: Homepage Layout */}
            <div className="lg:col-span-7 space-y-12 bg-[#0C1E12] p-4 sm:p-6 rounded-[2.5rem] border border-[#1C4628] shadow-2xl">
              <HeroSection
                villas={villas}
                onExploreVillas={() => {
                  const elem = document.getElementById('villas');
                  elem?.scrollIntoView({ behavior: 'smooth' });
                }}
                onCheckAvailability={() => setActiveView('calendar')}
              />
              <AboutSection />
              <VillaGrid
                villas={villas}
                onSelectVillaForDetails={handleOpenVillaDetails}
                onSelectVillaForBooking={handleOpenVillaBooking}
              />
              <WhyChooseUs />
              <FacilitiesSection />
              <GallerySection />
              <LocationContact />
              <Footer
                onOpenBookingLookup={() => setIsLookupModalOpen(true)}
                onOpenAdminModal={() => setIsAdminModalOpen(true)}
              />
            </div>

            {/* RIGHT COLUMN: Interactive UI Screens Showcase */}
            <div className="lg:col-span-5 space-y-8 sticky top-24">
              {/* 1. Villa Detail Page Screen */}
              {currentVilla && (
                <VillaDetailModal
                  villa={currentVilla}
                  onClose={() => {}}
                  onProceedToBooking={(v) => {
                    setSelectedVillaForBooking(v);
                    setActiveView('booking');
                  }}
                  isInlineView={true}
                />
              )}

              {/* 2. Availability Calendar Screen */}
              <AvailabilityCalendar
                villaId={currentVilla?.id || 'gvv-valley-view'}
                selectedCheckIn={bookingCheckIn}
                selectedCheckOut={bookingCheckOut}
                onSelectDates={(inD, outD) => {
                  setBookingCheckIn(inD);
                  setBookingCheckOut(outD);
                }}
                isInlineView={true}
              />

              {/* 3. Booking Form Screen */}
              {currentVilla && (
                <BookingModal
                  villa={currentVilla}
                  initialCheckIn={bookingCheckIn}
                  initialCheckOut={bookingCheckOut}
                  onClose={() => {}}
                  isInlineView={true}
                />
              )}

              {/* 4. Admin Dashboard Screen */}
              <AdminDashboard
                onClose={() => {}}
                onLogout={() => setIsAdminLoggedIn(false)}
                isInlineView={true}
              />
            </div>
          </div>
        </div>
      )}

      {/* RENDER MODE 2: INTERACTIVE FULL WEBSITE / SINGLE SCREEN */}
      {activeView !== 'full-showcase' && (
        <main>
          {activeView === 'home' && (
            <>
              <HeroSection
                villas={villas}
                onExploreVillas={() => {
                  const elem = document.getElementById('villas');
                  elem?.scrollIntoView({ behavior: 'smooth' });
                }}
                onCheckAvailability={() => setActiveView('calendar')}
              />
              <AboutSection />
              <VillaGrid
                villas={villas}
                onSelectVillaForDetails={handleOpenVillaDetails}
                onSelectVillaForBooking={handleOpenVillaBooking}
              />
              <WhyChooseUs />
              <FacilitiesSection />
              <GallerySection />
              <LocationContact />
            </>
          )}

          {activeView === 'details' && currentVilla && (
            <div className="max-w-4xl mx-auto p-6">
              <VillaDetailModal
                villa={currentVilla}
                onClose={() => setActiveView('home')}
                onProceedToBooking={(v) => {
                  setSelectedVillaForBooking(v);
                  setActiveView('booking');
                }}
                isInlineView={true}
              />
            </div>
          )}

          {activeView === 'calendar' && (
            <div className="max-w-4xl mx-auto p-6">
              <AvailabilityCalendar
                villaId={currentVilla?.id || 'gvv-valley-view'}
                selectedCheckIn={bookingCheckIn}
                selectedCheckOut={bookingCheckOut}
                onSelectDates={(inD, outD) => {
                  setBookingCheckIn(inD);
                  setBookingCheckOut(outD);
                  setActiveView('booking');
                }}
                isInlineView={true}
              />
            </div>
          )}

          {activeView === 'booking' && currentVilla && (
            <div className="max-w-4xl mx-auto p-6">
              <BookingModal
                villa={currentVilla}
                initialCheckIn={bookingCheckIn}
                initialCheckOut={bookingCheckOut}
                onClose={() => setActiveView('home')}
                isInlineView={true}
              />
            </div>
          )}

          {activeView === 'admin' && (
            <div className="max-w-6xl mx-auto p-6">
              <AdminDashboard
                onClose={() => setActiveView('home')}
                onLogout={() => {
                  setIsAdminLoggedIn(false);
                  setActiveView('home');
                }}
                isInlineView={true}
              />
            </div>
          )}

          <Footer
            onOpenBookingLookup={() => setIsLookupModalOpen(true)}
            onOpenAdminModal={() => setIsAdminModalOpen(true)}
          />
        </main>
      )}

      {/* Booking Lookup Modal */}
      {isLookupModalOpen && (
        <BookingLookupModal onClose={() => setIsLookupModalOpen(false)} />
      )}

      {/* Admin Login Gate Modal */}
      {isAdminModalOpen && (
        <AdminLoginModal
          onClose={() => setIsAdminModalOpen(false)}
          onLoginSuccess={() => {
            setIsAdminLoggedIn(true);
            setIsAdminDashboardOpen(true);
          }}
        />
      )}

      {/* Admin Dashboard Popup Modal */}
      {isAdminDashboardOpen && (
        <AdminDashboard
          onClose={() => setIsAdminDashboardOpen(false)}
          onLogout={() => {
            setIsAdminLoggedIn(false);
            setIsAdminDashboardOpen(false);
          }}
        />
      )}
    </div>
  );
}
