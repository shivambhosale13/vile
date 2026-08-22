import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import "../styles/NavBar.css";

export default function NavBar({ onOpenBooking }) {
  const [activeTab, setActiveTab] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = ["Home", "Villa", "About Us", "Contact"];

  // ScrollSpy to automatically update active navbar item as user scrolls
  useEffect(() => {
    const sections = [
      { id: "contact", name: "Contact" },
      { id: "featured-villa", name: "Villa" },
      { id: "about-us", name: "About Us" },
      { id: "home", name: "Home" }
    ];

    function handleScroll() {
      const scrollPosition = window.scrollY + 160;

      // When reaching near the bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        setActiveTab("Contact");
        return;
      }

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= top) {
            setActiveTab(section.name);
            break;
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handleNavClick(e, item) {
    e.preventDefault();
    setActiveTab(item);
    setMobileOpen(false);

    let targetId = "home";
    if (item === "Home") targetId = "home";
    if (item === "Villa") targetId = "featured-villa";
    if (item === "About Us") targetId = "about-us";
    if (item === "Contact") targetId = "contact";

    const el = document.getElementById(targetId);
    if (el) {
      const yOffset = -90; // offset for sticky navbar
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }

  return (
    <header className="vile-navbar">
      <div className="navbar-inner">
        {/* Brand Logo */}
        <a href="#home" className="vile-logo" onClick={(e) => handleNavClick(e, "Home")}>
          Vile<span>.</span>
        </a>

        {/* Center Navigation Links */}
        <nav className="desktop-navigation">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`nav-item-link ${activeTab === item ? "is-active" : ""}`}
                  onClick={(e) => handleNavClick(e, item)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Navigation Actions */}
        <div className="nav-right-actions">
          <button
            type="button"
            className="btn-book-now-nav"
            onClick={onOpenBooking}
          >
            Book Now
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-hamburger-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Navigation"
          >
            <FontAwesomeIcon icon={mobileOpen ? faXmark : faBars} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-nav-menu animate-fade">
          <ul>
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                  className={activeTab === item ? "is-active" : ""}
                  onClick={(e) => handleNavClick(e, item)}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-menu-cta">
            <button
              type="button"
              className="btn-book-now-nav full-width"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}