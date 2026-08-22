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
import { initializeStorage, getSingleVilla } from '@/lib/storage';
import type { SingleVilla } from '@/types';
import { LayoutGrid, Monitor, Sparkles } from 'lucide-react';

export default function HomePage() {
  const [villa, setVilla] = useState<SingleVilla>(getSingleVilla());

  // Active View mode: 'full-showcase' (2-column mockup presentation) or 'home' / 'details' / 'calendar' / 'booking' / 'admin'
  const [activeView, setActiveView] = useState<
    'home' | 'details' | 'calendar' | 'booking' | 'admin' | 'full-showcase'
  >('full-showcase');

  // Booking state
  const [bookingCheckIn, setBookingCheckIn] = useState<string>('2026-08-28');
  const [bookingCheckOut, setBookingCheckOut] = useState<string>('2026-08-30');

  // Modals state
  const [isLookupModalOpen, setIsLookupModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);

  useEffect(() => {
    initializeStorage();
    setVilla(getSingleVilla());
  }, []);

  const handleOpenBooking = () => {
    setActiveView('booking');
  };

  return (
    <div className="min-h-screen bg-[#F8FAF8] text-[#1C2E24] selection:bg-[#1E5631] selection:text-white font-sans">
      {/* Top Banner Bar */}
      <div className="bg-[#1E5631] text-white text-xs px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-2 z-50 relative shadow-md">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-300 animate-pulse" />
          <span className="font-bold tracking-wide">
            Le Villa — Vacation Estate & Private Stay
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveView('full-showcase')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeView === 'full-showcase'
                ? 'bg-white text-[#1E5631] shadow-md'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>2-Column Mockup Presentation</span>
          </button>

          <button
            onClick={() => setActiveView('home')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeView === 'home'
                ? 'bg-white text-[#1E5631] shadow-md'
                : 'bg-white/10 text-white hover:bg-white/20'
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
        onSelectVillaForBooking={handleOpenBooking}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenAdminPanel={() => setIsAdminDashboardOpen(true)}
        activeView={activeView === 'full-showcase' ? 'home' : activeView}
        setActiveView={(v) => setActiveView(v)}
      />

      {/* RENDER MODE 1: FULL SHOWCASE PRESENTATION */}
      {activeView === 'full-showcase' && (
        <div className="max-w-[1550px] mx-auto p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT COLUMN: Homepage Layout */}
            <div className="lg:col-span-7 space-y-12 bg-white p-4 sm:p-6 rounded-[2.5rem] border border-[#E2E8E4] shadow-xl">
              <HeroSection
                onExploreVilla={() => {
                  const elem = document.getElementById('villa');
                  elem?.scrollIntoView({ behavior: 'smooth' });
                }}
                onCheckAvailability={() => setActiveView('calendar')}
              />
              <AboutSection />
              <VillaGrid
                onCheckAvailability={() => setActiveView('calendar')}
                onSelectVillaForBooking={handleOpenBooking}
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

            {/* RIGHT COLUMN: Dedicated UI/UX Screens Stack */}
            <div className="lg:col-span-5 space-y-8 sticky top-24">
              {/* 1. Villa Details Screen */}
              <VillaDetailModal
                villa={villa}
                onClose={() => {}}
                onProceedToBooking={handleOpenBooking}
                isInlineView={true}
              />

              {/* 2. Availability Calendar Screen */}
              <AvailabilityCalendar
                selectedCheckIn={bookingCheckIn}
                selectedCheckOut={bookingCheckOut}
                onSelectDates={(inD, outD) => {
                  setBookingCheckIn(inD);
                  setBookingCheckOut(outD);
                }}
                isInlineView={true}
              />

              {/* 3. Booking Request Form Screen */}
              <BookingModal
                initialCheckIn={bookingCheckIn}
                initialCheckOut={bookingCheckOut}
                onClose={() => {}}
                isInlineView={true}
              />

              {/* 4. Manager Admin Dashboard Screen */}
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
                onExploreVilla={() => {
                  const elem = document.getElementById('villa');
                  elem?.scrollIntoView({ behavior: 'smooth' });
                }}
                onCheckAvailability={() => setActiveView('calendar')}
              />
              <AboutSection />
              <VillaGrid
                onCheckAvailability={() => setActiveView('calendar')}
                onSelectVillaForBooking={handleOpenBooking}
              />
              <WhyChooseUs />
              <FacilitiesSection />
              <GallerySection />
              <LocationContact />
            </>
          )}

          {activeView === 'details' && (
            <div className="max-w-4xl mx-auto p-6">
              <VillaDetailModal
                villa={villa}
                onClose={() => setActiveView('home')}
                onProceedToBooking={handleOpenBooking}
                isInlineView={true}
              />
            </div>
          )}

          {activeView === 'calendar' && (
            <div className="max-w-4xl mx-auto p-6">
              <AvailabilityCalendar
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

          {activeView === 'booking' && (
            <div className="max-w-3xl mx-auto p-6">
              <BookingModal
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
