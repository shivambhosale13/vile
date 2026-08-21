-- Simplified PostgreSQL Schema for Le Villa Vacation Villa Booking System

-- 1. Property Record (Single Villa)
CREATE TABLE IF NOT EXISTS villa (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL DEFAULT 'Le Villa',
    description TEXT,
    location VARCHAR(255)
);

-- 2. Villa Images Table
CREATE TABLE IF NOT EXISTS villa_images (
    id VARCHAR(50) PRIMARY KEY,
    villa_id VARCHAR(50) REFERENCES villa(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    sort_order INT DEFAULT 0
);

-- 3. Customers Table
CREATE TABLE IF NOT EXISTS customers (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Bookings Table (No pricing required; Manager handles pricing via WhatsApp)
CREATE TABLE IF NOT EXISTS bookings (
    id VARCHAR(50) PRIMARY KEY,
    booking_number VARCHAR(50) NOT NULL,
    customer_id VARCHAR(50) REFERENCES customers(id) ON DELETE CASCADE,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    guests INT NOT NULL DEFAULT 1,
    special_request TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'pending', -- pending, confirmed, cancelled, completed
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Notifications Log Table
CREATE TABLE IF NOT EXISTS notifications (
    id SERIAL PRIMARY KEY,
    booking_id VARCHAR(50) REFERENCES bookings(id) ON DELETE CASCADE,
    channel VARCHAR(50) NOT NULL DEFAULT 'whatsapp',
    status VARCHAR(50) NOT NULL DEFAULT 'sent',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_dates ON bookings(check_in, check_out);
