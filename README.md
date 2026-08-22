# Vile. — Luxury Private Villa Rentals

A modern, high-converting luxury single-villa booking experience crafted with React, Vite, and an ultra-refined vanilla CSS design system. Built specifically for exclusive retreats, direct VIP reservations, and seamless guest interaction.

---

## ✨ Features

- 🏖️ **Luxury Single Villa Showcase**: Showcases **Ocean Bay Villa** in Bali, Indonesia with 180° ocean sunset views, 18m infinity pool, 3 king bedroom suites, and 3 spa marble bathrooms.
- 🍲 **Interactive Booking Bar**:
  - **In-Villa Food Preference**: Quick `Yes` / `No` option for private dining.
  - **Dynamic Date Pickers**: Native calendar pickers with formatted check-in & check-out dates.
  - **Guest Selection**: Dropdown for party sizes from 1 to 7+ guests.
  - **Direct Booking Integration**: Immediately passes selected options directly into the reservation modal.
- 🛎️ **VIP Reservation Modal**:
  - Multi-photo interactive gallery.
  - Add-on services: Dedicated in-villa private chef & private airport chauffeur.
  - Live stay summary with duration calculation and instant confirmation reference ID (`VILE-XXXXXX`).
- 🧭 **Dynamic ScrollSpy Navigation**:
  - Sticky glassmorphic navbar with automatic section tracking (**Home**, **Villa**, **About Us**, **Contact**) as the user scrolls.
  - Smooth offset scrolling when clicking any menu item.
- 🎨 **Bespoke Design System**:
  - **Colors**: Deep Evergreen (`#172525`), Warm Luxury Gold (`#C89B5B`), Cream Background (`#F7F5F0`), and Crisp White (`#FFFFFF`).
  - **Typography**: Editorial Serif (`Playfair Display`) paired with clean Sans-Serif (`Inter`).
  - **Mobile Responsive**: Fully adaptive layouts for mobile, tablet, and ultra-wide screens.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Bundler & Dev Server**: [Vite](https://vitejs.dev/)
- **Icons**: [FontAwesome Icons](https://fontawesome.com/) (`@fortawesome/react-fontawesome`)
- **Styling**: Pure Modern CSS with CSS Custom Properties / Tokens
- **Linter**: [Oxlint](https://oxc.rs/)

---

## 📁 Project Structure

```text
vile-demo/
├── index.html                # Entry HTML with Google Fonts & metadata
├── vite.config.js            # Vite configuration
├── package.json              # Project dependencies and scripts
└── src/
    ├── main.jsx              # React root entrypoint
    ├── App.jsx               # Main state management & modal orchestrator
    ├── index.css             # Global tokens, typography & CSS variables
    ├── assets/               # Villa imagery and photography
    │   ├── MainVilla.png     # Hero & featured villa visual
    │   ├── villa_tropical.jpg
    │   └── villa_cliffside.jpg
    ├── components/
    │   ├── NavBar.jsx        # Sticky navigation with ScrollSpy
    │   ├── Main.jsx          # Hero, booking bar, About Us, Featured Villa, Why Us
    │   ├── VillaModal.jsx    # Reservation modal with details & confirmation
    │   └── Toast.jsx         # Non-intrusive feedback toast notifications
    └── styles/
        ├── NavBar.css        # Navbar and mobile drawer styling
        ├── Main.css          # Hero, floating search bar, cards & sections
        ├── VillaModal.css    # Modal dialog, gallery & booking form
        └── Toast.css         # Toast notification styling
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm** or **yarn** / **pnpm**

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/shivambhosale13/vile.git
   cd vile
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔨 Available Scripts

- `npm run dev` — Starts the local Vite development server with HMR.
- `npm run build` — Compiles and optimizes assets into `dist/` for production.
- `npm run preview` — Locally previews the production build.
- `npm run lint` — Runs Oxlint for instant code quality verification.

---

## 📄 License

This project is licensed under the MIT License.
