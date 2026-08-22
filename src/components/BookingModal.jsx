import { useState, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faCalendarDays,
  faUser,
  faUtensils,
  faLocationDot,
  faStar,
  faCheckCircle,
  faShieldHalved,
  faCar,
  faWaterLadder,
  faBed,
  faBath
} from "@fortawesome/free-solid-svg-icons";
import "../styles/BookingModal.css";

export default function BookingModal({
  villa,
  initialDates = { checkin: "", checkout: "" },
  initialGuests = "2 Guests",
  initialFood = "Private Chef",
  onClose,
  onConfirmBooking
}) {
  // Default dates fallback (tomorrow + 4 days if empty)
  const defaultCheckin = useMemo(() => {
    if (initialDates.checkin) return initialDates.checkin;
    const d = new Date();
    d.setDate(d.getDate() + 7);
    return d.toISOString().split("T")[0];
  }, [initialDates.checkin]);

  const defaultCheckout = useMemo(() => {
    if (initialDates.checkout) return initialDates.checkout;
    const d = new Date();
    d.setDate(d.getDate() + 11);
    return d.toISOString().split("T")[0];
  }, [initialDates.checkout]);

  const [checkin, setCheckin] = useState(defaultCheckin);
  const [checkout, setCheckout] = useState(defaultCheckout);
  const [guests, setGuests] = useState(initialGuests || "2 Guests");
  const [foodPlan, setFoodPlan] = useState(initialFood || "Private Chef");
  const [chauffeur, setChauffeur] = useState(false);
  const [boatTour, setBoatTour] = useState(false);

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Calculate nights
  const nights = useMemo(() => {
    if (!checkin || !checkout) return 4;
    const inDate = new Date(checkin);
    const outDate = new Date(checkout);
    const diffTime = outDate.getTime() - inDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  }, [checkin, checkout]);

  const villaPrice = villa ? villa.price : 850;

  // Price calculations
  const baseTotal = villaPrice * nights;
  const foodRate = foodPlan === "Private Chef" ? 180 : foodPlan === "Daily Breakfast" ? 45 : 0;
  const foodTotal = foodRate * nights;
  const chauffeurFee = chauffeur ? 120 : 0;
  const boatTourFee = boatTour ? 380 : 0;
  const serviceFee = 195;
  const grandTotal = baseTotal + foodTotal + chauffeurFee + boatTourFee + serviceFee;

  function handleSubmit(e) {
    e.preventDefault();
    if (!guestName || !guestEmail) {
      alert("Please fill in your name and email address.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const bookingData = {
        bookingId: `BMV-${Math.floor(100000 + Math.random() * 900000)}`,
        villaName: villa ? villa.title : "Luxury Private Villa",
        location: villa ? villa.location : "Amalfi Coast, Italy",
        checkin,
        checkout,
        nights,
        guests,
        foodPlan,
        grandTotal,
        guestName,
        guestEmail,
        createdAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
      };
      setIsSubmitting(false);
      setConfirmedBooking(bookingData);
      if (onConfirmBooking) {
        onConfirmBooking(bookingData);
      }
    }, 800);
  }

  if (confirmedBooking) {
    return (
      <div className="booking-modal-overlay animate-fade-in" onClick={onClose}>
        <div className="booking-modal-content confirmation-view animate-slide-up" onClick={(e) => e.stopPropagation()}>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <FontAwesomeIcon icon={faXmark} />
          </button>

          <div className="confirmation-header">
            <div className="confirm-icon">
              <FontAwesomeIcon icon={faCheckCircle} />
            </div>
            <h2>Reservation Confirmed!</h2>
            <p className="confirm-sub">
              Your luxury stay has been secured. A confirmation email has been sent to <strong>{confirmedBooking.guestEmail}</strong>.
            </p>
          </div>

          <div className="confirmation-card">
            <div className="confirm-row">
              <span className="confirm-label">Booking Reference:</span>
              <span className="confirm-value badge-ref">{confirmedBooking.bookingId}</span>
            </div>
            <div className="confirm-row">
              <span className="confirm-label">Property:</span>
              <span className="confirm-value">{confirmedBooking.villaName}</span>
            </div>
            <div className="confirm-row">
              <span className="confirm-label">Location:</span>
              <span className="confirm-value">{confirmedBooking.location}</span>
            </div>
            <div className="confirm-row">
              <span className="confirm-label">Dates:</span>
              <span className="confirm-value">{confirmedBooking.checkin} — {confirmedBooking.checkout} ({confirmedBooking.nights} nights)</span>
            </div>
            <div className="confirm-row">
              <span className="confirm-label">Guests:</span>
              <span className="confirm-value">{confirmedBooking.guests}</span>
            </div>
            <div className="confirm-row">
              <span className="confirm-label">Dining Service:</span>
              <span className="confirm-value">{confirmedBooking.foodPlan}</span>
            </div>
            <div className="confirm-row total-row">
              <span className="confirm-label">Total Paid / Due:</span>
              <span className="confirm-value price">${confirmedBooking.grandTotal.toLocaleString()} USD</span>
            </div>
          </div>

          <div className="confirmation-footer">
            <div className="concierge-note">
              <FontAwesomeIcon icon={faShieldHalved} />
              <span>Our VIP Concierge team will reach out 48 hours prior to arrange your check-in and custom itinerary.</span>
            </div>
            <button className="btn-primary" onClick={onClose}>
              Done & Return to Villa
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-modal-overlay animate-fade-in" onClick={onClose}>
      <div className="booking-modal-content animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <FontAwesomeIcon icon={faXmark} />
        </button>

        <div className="modal-grid">
          {/* Left Column: Villa Info & Price Breakdown */}
          <div className="modal-summary-col">
            {villa && (
              <div className="modal-villa-preview">
                <img src={villa.image} alt={villa.title} className="modal-villa-img" />
                <div className="modal-villa-info">
                  <div className="modal-tag">{villa.tag || "Exclusive Villa"}</div>
                  <h3>{villa.title}</h3>
                  <p className="modal-location">
                    <FontAwesomeIcon icon={faLocationDot} /> {villa.location}
                  </p>
                  <div className="modal-villa-specs">
                    <span><FontAwesomeIcon icon={faStar} className="star-icon" /> {villa.rating || "4.98"} ({villa.reviewsCount || 42})</span>
                    <span><FontAwesomeIcon icon={faBed} /> {villa.bedrooms || 4} Beds</span>
                    <span><FontAwesomeIcon icon={faBath} /> {villa.bathrooms || 4} Baths</span>
                  </div>
                </div>
              </div>
            )}

            <div className="price-breakdown-card">
              <h4>Price Summary</h4>
              <div className="price-item">
                <span>${villaPrice} × {nights} {nights === 1 ? "night" : "nights"}</span>
                <span>${baseTotal.toLocaleString()}</span>
              </div>

              {foodTotal > 0 && (
                <div className="price-item">
                  <span>Dining ({foodPlan})</span>
                  <span>+${foodTotal.toLocaleString()}</span>
                </div>
              )}

              {chauffeurFee > 0 && (
                <div className="price-item">
                  <span>VIP Chauffeur Transfer</span>
                  <span>+${chauffeurFee}</span>
                </div>
              )}

              {boatTourFee > 0 && (
                <div className="price-item">
                  <span>Private Sunset Cruise</span>
                  <span>+${boatTourFee}</span>
                </div>
              )}

              <div className="price-item">
                <span>Concierge & Cleaning Service</span>
                <span>${serviceFee}</span>
              </div>

              <div className="price-divider" />

              <div className="price-total">
                <span>Total (USD)</span>
                <span className="total-amount">${grandTotal.toLocaleString()}</span>
              </div>
              <div className="guarantee-badge">
                <FontAwesomeIcon icon={faShieldHalved} /> Best Luxury Rate Guarantee • Free cancellation up to 14 days before check-in
              </div>
            </div>
          </div>

          {/* Right Column: Customization & Guest Details Form */}
          <div className="modal-form-col">
            <h2>Complete Your Booking</h2>
            <p className="form-subtitle">Customize dates, tailored services, and guest details.</p>

            <form onSubmit={handleSubmit}>
              {/* Dates & Guests row */}
              <div className="form-section">
                <h4 className="section-heading">1. Stay Details</h4>
                <div className="form-row dates-grid">
                  <div className="form-group">
                    <label>
                      <FontAwesomeIcon icon={faCalendarDays} /> Check-in
                    </label>
                    <input
                      type="date"
                      value={checkin}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setCheckin(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>
                      <FontAwesomeIcon icon={faCalendarDays} /> Check-out
                    </label>
                    <input
                      type="date"
                      value={checkout}
                      min={checkin || new Date().toISOString().split("T")[0]}
                      onChange={(e) => setCheckout(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>
                    <FontAwesomeIcon icon={faUser} /> Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="styled-select"
                  >
                    <option value="1 Guest">1 Guest</option>
                    <option value="2 Guests">2 Guests</option>
                    <option value="3 Guests">3 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="5-6 Guests">5-6 Guests</option>
                    <option value="7-10 Guests">7-10 Guests (Full Villa)</option>
                  </select>
                </div>
              </div>

              {/* Bespoke Services */}
              <div className="form-section">
                <h4 className="section-heading">2. Bespoke Services & Culinary</h4>
                <div className="form-group">
                  <label>
                    <FontAwesomeIcon icon={faUtensils} /> Culinary Preference
                  </label>
                  <div className="service-radio-group">
                    <label className={`radio-card ${foodPlan === "Private Chef" ? "active" : ""}`}>
                      <input
                        type="radio"
                        name="food"
                        value="Private Chef"
                        checked={foodPlan === "Private Chef"}
                        onChange={(e) => setFoodPlan(e.target.value)}
                      />
                      <div className="radio-content">
                        <strong>Private Chef (Breakfast & Dinner)</strong>
                        <span>Custom tasting menus with local organic ingredients (+$180/day)</span>
                      </div>
                    </label>

                    <label className={`radio-card ${foodPlan === "Daily Breakfast" ? "active" : ""}`}>
                      <input
                        type="radio"
                        name="food"
                        value="Daily Breakfast"
                        checked={foodPlan === "Daily Breakfast"}
                        onChange={(e) => setFoodPlan(e.target.value)}
                      />
                      <div className="radio-content">
                        <strong>Gourmet Breakfast Daily</strong>
                        <span>Fresh pastries, artisanal coffee, tropical fruits (+$45/day)</span>
                      </div>
                    </label>

                    <label className={`radio-card ${foodPlan === "Self-Catering" ? "active" : ""}`}>
                      <input
                        type="radio"
                        name="food"
                        value="Self-Catering"
                        checked={foodPlan === "Self-Catering"}
                        onChange={(e) => setFoodPlan(e.target.value)}
                      />
                      <div className="radio-content">
                        <strong>Self-Catering</strong>
                        <span>Fully equipped gourmet kitchen and wine cellar ($0)</span>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="addon-checkboxes">
                  <label className="checkbox-card">
                    <input
                      type="checkbox"
                      checked={chauffeur}
                      onChange={(e) => setChauffeur(e.target.checked)}
                    />
                    <span><FontAwesomeIcon icon={faCar} /> Private Airport Chauffeur (Mercedes-Maybach or V-Class) (+$120)</span>
                  </label>

                  <label className="checkbox-card">
                    <input
                      type="checkbox"
                      checked={boatTour}
                      onChange={(e) => setBoatTour(e.target.checked)}
                    />
                    <span><FontAwesomeIcon icon={faWaterLadder} /> Half-Day Private Luxury Yacht / Boat Charter (+$380)</span>
                  </label>
                </div>
              </div>

              {/* Guest Details */}
              <div className="form-section">
                <h4 className="section-heading">3. Guest Contact Info</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Eleanor Vance"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      placeholder="eleanor@example.com"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Phone Number (with country code)</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 019-2834"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label>Special Requests or Dietary Requirements</label>
                  <textarea
                    rows={2}
                    placeholder="E.g., Champagne on arrival, gluten-free chef preparation, early check-in..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="submit"
                  className="btn-primary btn-submit-booking"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Processing Reservation..." : `Confirm Reservation • $${grandTotal.toLocaleString()} USD`}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
