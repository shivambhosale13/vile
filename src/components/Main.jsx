import { useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faUtensils,
  faCalendarDays,
  faUser,
  faChevronDown,
  faBed,
  faBath,
  faWaterLadder,
  faEye,
  faShieldHalved,
  faHeadset,
  faCalendarCheck,
  faAward,
  faArrowRight
} from "@fortawesome/free-solid-svg-icons";

import "../styles/Main.css";
import mainVillaImg from "../assets/MainVilla.png";

export default function Main({
  onOpenDetails
}) {
  // Search Bar State
  const [foodOption, setFoodOption] = useState("Will you order food?");
  const [checkin, setCheckin] = useState("");
  const [checkout, setCheckout] = useState("");
  const [guests, setGuests] = useState("Add Guests");

  // Dropdown Open States
  const [foodOpen, setFoodOpen] = useState(false);
  const [guestsOpen, setGuestsOpen] = useState(false);

  const checkinRef = useRef(null);
  const checkoutRef = useRef(null);

  const foodOptions = ["Yes", "No"];

  const guestOptions = [
    "1 Guest",
    "2 Guests",
    "3 Guests",
    "4 Guests",
    "5-6 Guests",
    "7+ Guests"
  ];

  function formatDisplayDate(dateStr) {
    if (!dateStr) return "Add Date";
    try {
      const [y, m, d] = dateStr.split("-");
      const dt = new Date(y, m - 1, d);
      return dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    } catch {
      return dateStr;
    }
  }

  function handleSearch(e) {
    e.preventDefault();
    const prefs = {
      checkin: checkin || "2026-08-28",
      checkout: checkout || "2026-09-01",
      guests: guests === "Add Guests" ? "2 Guests" : guests,
      foodOrder: foodOption === "No" ? false : true
    };
    if (onOpenDetails) {
      onOpenDetails(prefs);
    }
  }

  return (
    <main className="vile-main">
      {/* Hero Section */}
      <section id="home" className="vile-hero">
        <div className="hero-overlay" />
        <div className="hero-container">
          <div className="hero-text-block">
            <h1 className="hero-main-title">
              Find Your Perfect<br />
              Private Villa
            </h1>
            <p className="hero-description">
              Relax. Unwind. Make memories in our beautiful<br />
              private villa in Bali, Indonesia.
            </p>
            <button
              type="button"
              className="btn-explore-villas"
              onClick={() => {
                const el = document.getElementById("featured-villa");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Explore Villa <FontAwesomeIcon icon={faArrowRight} />
            </button>
          </div>
        </div>

        {/* Floating Search Bar */}
        <div className="hero-search-wrapper">
          <form className="search-pill-bar" onSubmit={handleSearch}>
            {/* 1. Food Option */}
            <div
              className="search-bar-item"
              onClick={() => {
                setFoodOpen(!foodOpen);
                setGuestsOpen(false);
              }}
            >
              <div className="item-icon-wrapper">
                <FontAwesomeIcon icon={faUtensils} className="search-icon" />
              </div>
              <div className="item-content-wrapper">
                <span className="item-label">Food</span>
                <span className={`item-value ${foodOption !== "Will you order food?" ? "active-val" : ""}`}>
                  {foodOption}
                </span>
              </div>
              <FontAwesomeIcon icon={faChevronDown} className="search-chevron" />

              {foodOpen && (
                <div className="search-dropdown-menu animate-fade">
                  {foodOptions.map((opt) => (
                    <div
                      key={opt}
                      className="dropdown-item"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFoodOption(opt);
                        setFoodOpen(false);
                      }}
                    >
                      {opt}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="search-divider" />

            {/* 2. Check In */}
            <div
              className="search-bar-item"
              onClick={() => {
                setFoodOpen(false);
                setGuestsOpen(false);
                checkinRef.current?.showPicker?.();
              }}
            >
              <div className="item-icon-wrapper">
                <FontAwesomeIcon icon={faCalendarDays} className="search-icon" />
              </div>
              <div className="item-content-wrapper">
                <span className="item-label">Check In</span>
                <span className={`item-value ${checkin ? "active-val" : ""}`}>
                  {formatDisplayDate(checkin)}
                </span>
              </div>
              <input
                ref={checkinRef}
                type="date"
                className="hidden-date-field"
                value={checkin}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setCheckin(e.target.value)}
              />
            </div>

            <div className="search-divider" />

            {/* 3. Check Out */}
            <div
              className="search-bar-item"
              onClick={() => {
                setFoodOpen(false);
                setGuestsOpen(false);
                checkoutRef.current?.showPicker?.();
              }}
            >
              <div className="item-icon-wrapper">
                <FontAwesomeIcon icon={faCalendarDays} className="search-icon" />
              </div>
              <div className="item-content-wrapper">
                <span className="item-label">Check Out</span>
                <span className={`item-value ${checkout ? "active-val" : ""}`}>
                  {formatDisplayDate(checkout)}
                </span>
              </div>
              <input
                ref={checkoutRef}
                type="date"
                className="hidden-date-field"
                value={checkout}
                min={checkin || new Date().toISOString().split("T")[0]}
                onChange={(e) => setCheckout(e.target.value)}
              />
            </div>

            <div className="search-divider" />

            {/* 4. Guests */}
            <div
              className="search-bar-item"
              onClick={() => {
                setGuestsOpen(!guestsOpen);
                setFoodOpen(false);
              }}
            >
              <div className="item-icon-wrapper">
                <FontAwesomeIcon icon={faUser} className="search-icon" />
              </div>
              <div className="item-content-wrapper">
                <span className="item-label">Guests</span>
                <span className={`item-value ${guests !== "Add Guests" ? "active-val" : ""}`}>
                  {guests}
                </span>
              </div>
              <FontAwesomeIcon icon={faChevronDown} className="search-chevron" />

              {guestsOpen && (
                <div className="search-dropdown-menu animate-fade">
                  {guestOptions.map((g) => (
                    <div
                      key={g}
                      className="dropdown-item"
                      onClick={(e) => {
                        e.stopPropagation();
                        setGuests(g);
                        setGuestsOpen(false);
                      }}
                    >
                      {g}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 5. Book Villa Button */}
            <button type="submit" className="btn-search-villas">
              Book Villa
            </button>
          </form>
        </div>
      </section>

      {/* Middle Section: About Us & Featured Villa */}
      <section className="middle-content-section">
        <div className="middle-container">
          {/* Left Column: About Us */}
          <div id="about-us" className="about-us-column">
            <span className="gold-subheading">ABOUT US</span>
            <h2 className="about-main-heading">Comfort. Luxury. Privacy.</h2>
            <p className="about-description">
              We offer the finest private villa that delivers the perfect blend of luxury and comfort.
              Whether it's a romantic getaway, family vacation or friends retreat – we have the perfect stay for you.
            </p>

            <div className="trust-badge-card">
              <div className="trust-crest-icon">
                <FontAwesomeIcon icon={faShieldHalved} />
              </div>
              <div className="trust-badge-details">
                <span className="trust-text">Trusted by 10,000+ Guests</span>
                <div className="avatar-stack">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=80"
                    alt="Guest avatar"
                    className="avatar-img"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&auto=format&fit=crop&q=80"
                    alt="Guest avatar"
                    className="avatar-img"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80"
                    alt="Guest avatar"
                    className="avatar-img"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80"
                    alt="Guest avatar"
                    className="avatar-img"
                  />
                  <div className="avatar-more-count">10K+</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Featured Villa */}
          <div id="featured-villa" className="featured-villa-column">
            <span className="gold-subheading">FEATURED VILLA</span>
            <div className="featured-villa-card">
              <div className="featured-card-image-box">
                <img src={mainVillaImg} alt="Ocean Bay Villa in Bali" className="featured-card-img" />
              </div>

              <div className="featured-card-content">
                <div className="card-top-row">
                  <h3 className="villa-card-title">Ocean Bay Villa</h3>
                </div>

                <div className="villa-card-location">
                  <FontAwesomeIcon icon={faLocationDot} className="card-loc-icon" />
                  <span>Bali, Indonesia</span>
                </div>

                {/* Specs Row / Amenities */}
                <div id="amenities" className="villa-card-specs-row">
                  <span className="spec-badge">
                    <FontAwesomeIcon icon={faBed} /> 3 Bedrooms
                  </span>
                  <span className="spec-badge">
                    <FontAwesomeIcon icon={faBath} /> 3 Bathrooms
                  </span>
                  <span className="spec-badge">
                    <FontAwesomeIcon icon={faWaterLadder} /> Pool
                  </span>
                  <span className="spec-badge">
                    <FontAwesomeIcon icon={faEye} /> Sea View
                  </span>
                </div>

                {/* CTA Row */}
                <div className="villa-card-footer-row">
                  <span className="villa-exclusive-badge">
                    Private Luxury Sanctuary
                  </span>

                  <button
                    type="button"
                    className="btn-view-details"
                    onClick={onOpenDetails}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section: Why Book With Us / Contact */}
      <section id="contact" className="why-book-section">
        <div className="why-book-container">
          <div className="why-book-header">
            <span className="gold-subheading">WHY BOOK WITH US</span>
          </div>

          <div className="why-book-grid">
            <div className="why-feature-item">
              <div className="feature-icon-circle">
                <FontAwesomeIcon icon={faAward} />
              </div>
              <div className="feature-text-block">
                <h4 className="feature-title">Best Price Guarantee</h4>
                <p className="feature-desc">
                  Find a lower price? We'll match it and give you an extra 10% off.
                </p>
              </div>
            </div>

            <div className="why-feature-item">
              <div className="feature-icon-circle">
                <FontAwesomeIcon icon={faHeadset} />
              </div>
              <div className="feature-text-block">
                <h4 className="feature-title">24/7 Customer Support</h4>
                <p className="feature-desc">
                  Our dedicated team is here to assist you round the clock.
                </p>
              </div>
            </div>

            <div className="why-feature-item">
              <div className="feature-icon-circle">
                <FontAwesomeIcon icon={faCalendarCheck} />
              </div>
              <div className="feature-text-block">
                <h4 className="feature-title">Easy Booking</h4>
                <p className="feature-desc">
                  Instant confirmation with flexible cancellation options.
                </p>
              </div>
            </div>

            <div className="why-feature-item">
              <div className="feature-icon-circle">
                <FontAwesomeIcon icon={faShieldHalved} />
              </div>
              <div className="feature-text-block">
                <h4 className="feature-title">Handpicked Villa</h4>
                <p className="feature-desc">
                  Every aspect of our villa is personally inspected for quality and comfort.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}