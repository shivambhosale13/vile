import { useState } from "react";
import NavBar from "./components/NavBar";
import Main from "./components/Main";
import VillaModal from "./components/VillaModal";
import Toast from "./components/Toast";

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookingPreferences, setBookingPreferences] = useState({
    checkin: "2026-08-28",
    checkout: "2026-09-01",
    guests: "2 Guests",
    foodOrder: true
  });
  const [toast, setToast] = useState(null);

  function showToast(toastObj) {
    setToast(toastObj);
  }

  function handleOpenBooking(prefs) {
    if (prefs) {
      setBookingPreferences((prev) => ({
        ...prev,
        ...prefs
      }));
    }
    setIsModalOpen(true);
  }

  function handleConfirmBooking(bookingData) {
    showToast({
      type: "success",
      title: `Reservation Confirmed (${bookingData.refId})`,
      message: `Your booking for ${bookingData.villaName} (${bookingData.nights} nights) has been confirmed.`
    });
  }

  return (
    <div className="vile-app">
      <NavBar
        onOpenBooking={() => handleOpenBooking()}
      />
      <Main
        onOpenDetails={handleOpenBooking}
      />
      {isModalOpen && (
        <VillaModal
          isOpen={isModalOpen}
          initialData={bookingPreferences}
          onClose={() => setIsModalOpen(false)}
          onConfirmBooking={handleConfirmBooking}
        />
      )}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}