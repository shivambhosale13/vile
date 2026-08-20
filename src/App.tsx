import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/home/HeroSection';
import { AboutSection } from './components/home/AboutSection';
import { VillaGrid } from './components/home/VillaGrid';
import { FacilitiesSection } from './components/home/FacilitiesSection';
import { GallerySection } from './components/home/GallerySection';
import { LocationContact } from './components/home/LocationContact';
import { VillaDetailModal } from './components/villa/VillaDetailModal';
import { BookingModal } from './components/booking/BookingModal';
import { BookingLookupModal } from './components/booking/BookingLookupModal';
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { getVillas, initializeStorage } from './lib/storage';
import type { Villa, Booking } from './types';

export const App: React.FC = () => {
  const [villas, setVillas] = useState<Villa[]>([]);
  const [selectedVillaForDetails, setSelectedVillaForDetails] = useState<Villa | null>(null);
  
  // Booking Modal State
  const [selectedVillaForBooking, setSelectedVillaForBooking] = useState<Villa | null>(null);
  const [bookingCheckIn, setBookingCheckIn] = useState<string>('');
  const [bookingCheckOut, setBookingCheckOut] = useState<string>('');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  // Modals state
  const [isLookupModalOpen, setIsLookupModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);

  useEffect(() => {
    initializeStorage();
    setVillas(getVillas());
  }, []);

  const handleSearchAvailability = (villaId: string, checkIn: string, checkOut: string, guests: number) => {
    const foundVilla = villas.find((v) => v.id === villaId) || villas[0];
    setSelectedVillaForBooking(foundVilla);
    setBookingCheckIn(checkIn);
    setBookingCheckOut(checkOut);
    setIsBookingModalOpen(true);
  };

  const handleOpenVillaDetails = (villa: Villa) => {
    setSelectedVillaForDetails(villa);
  };

  const handleOpenVillaBooking = (villa?: Villa) => {
    const targetVilla = villa || villas[0];
    setSelectedVillaForBooking(targetVilla);
    setIsBookingModalOpen(true);
  };

  const handleProceedFromDetails = (villa: Villa, checkIn: string, checkOut: string) => {
    setSelectedVillaForDetails(null);
    setSelectedVillaForBooking(villa);
    setBookingCheckIn(checkIn);
    setBookingCheckOut(checkOut);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0B1320] text-slate-100 selection:bg-amber-500 selection:text-slate-950">
      {/* Navigation Header */}
      <Navbar
        onOpenBookingLookup={() => setIsLookupModalOpen(true)}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
        onSelectVillaForBooking={() => handleOpenVillaBooking()}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenAdminPanel={() => setIsAdminDashboardOpen(true)}
      />

      {/* Main Pages Content */}
      <main>
        <HeroSection villas={villas} onSearchAvailability={handleSearchAvailability} />
        <AboutSection />
        <VillaGrid
          villas={villas}
          onSelectVillaForDetails={handleOpenVillaDetails}
          onSelectVillaForBooking={(v) => handleOpenVillaBooking(v)}
        />
        <FacilitiesSection />
        <GallerySection />
        <LocationContact />
      </main>

      {/* Footer */}
      <Footer
        onOpenBookingLookup={() => setIsLookupModalOpen(true)}
        onOpenAdminModal={() => {
          if (isAdminLoggedIn) setIsAdminDashboardOpen(true);
          else setIsAdminModalOpen(true);
        }}
      />

      {/* Villa Details & Availability Calendar Modal */}
      {selectedVillaForDetails && (
        <VillaDetailModal
          villa={selectedVillaForDetails}
          onClose={() => setSelectedVillaForDetails(null)}
          onProceedToBooking={handleProceedFromDetails}
        />
      )}

      {/* Booking Form & Receipt Modal */}
      {isBookingModalOpen && selectedVillaForBooking && (
        <BookingModal
          villa={selectedVillaForBooking}
          initialCheckIn={bookingCheckIn}
          initialCheckOut={bookingCheckOut}
          onClose={() => {
            setIsBookingModalOpen(false);
            setSelectedVillaForBooking(null);
          }}
        />
      )}

      {/* Booking Status Lookup Modal */}
      {isLookupModalOpen && (
        <BookingLookupModal onClose={() => setIsLookupModalOpen(false)} />
      )}

      {/* Admin Authentication Gate */}
      {isAdminModalOpen && (
        <AdminLoginModal
          onClose={() => setIsAdminModalOpen(false)}
          onLoginSuccess={() => {
            setIsAdminLoggedIn(true);
            setIsAdminDashboardOpen(true);
          }}
        />
      )}

      {/* Admin Control Panel Dashboard */}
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
};

export default App;
