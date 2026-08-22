import { useState, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faLocationDot,
  faBed,
  faBath,
  faWaterLadder,
  faEye,
  faWifi,
  faUtensils,
  faCar,
  faCheckCircle,
  faCalendarDays,
  faUser,
  faShieldHalved,
  faCheck
} from "@fortawesome/free-solid-svg-icons";

import "../styles/VillaModal.css";
import mainVillaImg from "../assets/MainVilla.png";
import villaTropicalImg from "../assets/villa_tropical.jpg";
import villaCliffsideImg from "../assets/villa_cliffside.jpg";

export default function VillaModal({ isOpen, onClose, onConfirmBooking, initialData = {} }) {
  const [activePhoto, setActivePhoto] = useState(0);
  const [checkin, setCheckin] = useState(initialData.checkin || "2026-08-28");
  const [checkout, setCheckout] = useState(initialData.checkout || "2026-09-01");
  const [guests, setGuests] = useState(initialData.guests || "2 Guests");
  const [chefService, setChefService] = useState(
    typeof initialData.foodOrder === "boolean" ? initialData.foodOrder : true
  );
  const [airportTransfer, setAirportTransfer] = useState(true);

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  const photos = [mainVillaImg, villaTropicalImg, villaCliffsideImg];

  const nights = useMemo(() => {
    if (!checkin || !checkout) return 4;
    const inDate = new Date(checkin);
    const outDate = new Date(checkout);
    const diffTime = outDate.getTime() - inDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  }, [checkin, checkout]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!guestName || !guestEmail) {
      alert("Please enter your name and email.");
      return;
    }
    const refId = `VILE-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(refId);
    setIsConfirmed(true);
    if (onConfirmBooking) {
      onConfirmBooking({
        refId,
        villaName: "Ocean Bay Villa",
        location: "Bali, Indonesia",
        checkin,
        checkout,
        nights,
        guests,
        foodOrdered: chefService ? "Yes" : "No",
        guestEmail
      });
    }
  }

  if (!isOpen) return null;

  return (
    <div className="villa-modal-overlay animate-fade" onClick={onClose}>
      <div className="villa-modal-dialog animate-slide" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="btn-modal-close" onClick={onClose} aria-label="Close">
          <FontAwesomeIcon icon={faXmark} />
        </button>

        {isConfirmed ? (
          <div className="confirmed-booking-box">
            <div className="confirmed-icon-circle">
              <FontAwesomeIcon icon={faCheckCircle} />
            </div>
            <h2>Reservation Confirmed!</h2>
            <p className="confirmed-sub">
              Your stay at <strong>Ocean Bay Villa, Bali</strong> is confirmed. Arrival details and concierge contact have been emailed to <strong>{guestEmail}</strong>.
            </p>

            <div className="confirmed-details-card">
              <div className="detail-line">
                <span>Booking Reference:</span>
                <span className="ref-code">{bookingRef}</span>
              </div>
              <div className="detail-line">
                <span>Dates:</span>
                <span>{checkin} to {checkout} ({nights} nights)</span>
              </div>
              <div className="detail-line">
                <span>Guests:</span>
                <span>{guests}</span>
              </div>
              <div className="detail-line">
                <span>Food Order:</span>
                <span>{chefService ? "Yes (In-Villa Food & Chef Included)" : "No"}</span>
              </div>
              <div className="detail-line">
                <span>Airport Transfer:</span>
                <span>{airportTransfer ? "Private Chauffeur Included" : "Standard"}</span>
              </div>
              <div className="detail-line total-highlight">
                <span>Booking Status:</span>
                <span className="status-confirmed-tag">Confirmed & Reserved</span>
              </div>
            </div>

            <button type="button" className="btn-modal-done" onClick={onClose}>
              Back to Home
            </button>
          </div>
        ) : (
          <div className="modal-inner-grid">
            {/* Left side: Gallery and Details */}
            <div className="modal-left-col">
              <div className="modal-main-photo-wrapper">
                <img src={photos[activePhoto]} alt="Ocean Bay Villa" className="modal-main-photo" />
              </div>

              <div className="modal-thumbs-row">
                {photos.map((p, idx) => (
                  <img
                    key={idx}
                    src={p}
                    alt={`Thumb ${idx + 1}`}
                    className={`modal-thumb-img ${activePhoto === idx ? "is-active" : ""}`}
                    onClick={() => setActivePhoto(idx)}
                  />
                ))}
              </div>

              <div className="modal-villa-header">
                <h2>Ocean Bay Villa</h2>
                <div className="modal-villa-loc">
                  <FontAwesomeIcon icon={faLocationDot} /> Bali, Indonesia
                </div>
              </div>

              <div className="modal-amenities-list">
                <h4>Villa Highlights</h4>
                <div className="amenity-grid">
                  <div className="amenity-item"><FontAwesomeIcon icon={faBed} /> 3 King Bedroom Suites</div>
                  <div className="amenity-item"><FontAwesomeIcon icon={faBath} /> 3 Spa Marble Bathrooms</div>
                  <div className="amenity-item"><FontAwesomeIcon icon={faWaterLadder} /> 18m Infinity Pool</div>
                  <div className="amenity-item"><FontAwesomeIcon icon={faEye} /> 180° Ocean Sunset View</div>
                  <div className="amenity-item"><FontAwesomeIcon icon={faWifi} /> Starlink High-Speed WiFi</div>
                  <div className="amenity-item"><FontAwesomeIcon icon={faUtensils} /> Gourmet Teak Kitchen</div>
                </div>
              </div>
            </div>

            {/* Right side: Reservation Form */}
            <div className="modal-right-col">
              <div className="pricing-card-top">
                <div className="pricing-header-row">
                  <span className="modal-title-bold">Direct Luxury Stay Reservation</span>
                </div>
                <div className="modal-guarantee">
                  <FontAwesomeIcon icon={faShieldHalved} /> Guaranteed Direct Availability • 24/7 Dedicated Concierge
                </div>
              </div>

              <form onSubmit={handleSubmit} className="modal-booking-form">
                <div className="form-date-grid">
                  <div className="form-field">
                    <label><FontAwesomeIcon icon={faCalendarDays} /> Check-In</label>
                    <input
                      type="date"
                      value={checkin}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setCheckin(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label><FontAwesomeIcon icon={faCalendarDays} /> Check-Out</label>
                    <input
                      type="date"
                      value={checkout}
                      min={checkin || new Date().toISOString().split("T")[0]}
                      onChange={(e) => setCheckout(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label><FontAwesomeIcon icon={faUser} /> Guests</label>
                  <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="5-6 Guests">5-6 Guests</option>
                    <option value="7+ Guests">7+ Guests</option>
                  </select>
                </div>

                {/* Addons */}
                <div className="modal-addons-group">
                  <label className="checkbox-line">
                    <input
                      type="checkbox"
                      checked={chefService}
                      onChange={(e) => setChefService(e.target.checked)}
                    />
                    <span><FontAwesomeIcon icon={faUtensils} /> In-Villa Food & Private Chef Service (Selected: {chefService ? "Yes" : "No"})</span>
                  </label>

                  <label className="checkbox-line">
                    <input
                      type="checkbox"
                      checked={airportTransfer}
                      onChange={(e) => setAirportTransfer(e.target.checked)}
                    />
                    <span><FontAwesomeIcon icon={faCar} /> Private Airport Chauffeur & Luggage Service</span>
                  </label>
                </div>

                {/* Guest Contact */}
                <div className="form-field">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="form-field">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                  />
                </div>

                {/* Stay Summary */}
                <div className="modal-price-calc-box">
                  <div className="calc-line">
                    <span>Stay Duration:</span>
                    <span className="summary-val">{nights} {nights === 1 ? "Night" : "Nights"}</span>
                  </div>
                  <div className="calc-line">
                    <span>Guests:</span>
                    <span className="summary-val">{guests}</span>
                  </div>
                  <div className="calc-line">
                    <span>Food Service:</span>
                    <span className="summary-val">
                      <FontAwesomeIcon icon={faUtensils} /> {chefService ? "Yes (Included)" : "No"}
                    </span>
                  </div>
                  <div className="calc-line">
                    <span>Amenities:</span>
                    <span className="summary-val"><FontAwesomeIcon icon={faCheck} /> All-Inclusive Private Villa</span>
                  </div>
                </div>

                <button type="submit" className="btn-modal-reserve">
                  Reserve Ocean Bay Villa
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
