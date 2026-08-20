import type { Villa, Booking, BookingStatus, Customer } from '../types';
import { INITIAL_VILLAS, INITIAL_BOOKINGS, RESORT_CONFIG } from '../data/seedData';
import { parseISO, isWithinInterval, addDays, format, isBefore, isAfter, isEqual } from 'date-fns';

const STORAGE_KEYS = {
  VILLAS: 'levilla_villas_v1',
  BOOKINGS: 'levilla_bookings_v1',
};

// Initialize LocalStorage with default seeds if missing
export const initializeStorage = () => {
  if (typeof window === 'undefined') return;

  if (!localStorage.getItem(STORAGE_KEYS.VILLAS)) {
    localStorage.setItem(STORAGE_KEYS.VILLAS, JSON.stringify(INITIAL_VILLAS));
  }

  if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(INITIAL_BOOKINGS));
  }
};

// Get all Villas
export const getVillas = (): Villa[] => {
  if (typeof window === 'undefined') return INITIAL_VILLAS;
  initializeStorage();
  const data = localStorage.getItem(STORAGE_KEYS.VILLAS);
  return data ? JSON.parse(data) : INITIAL_VILLAS;
};

// Get single Villa by ID
export const getVillaById = (id: string): Villa | undefined => {
  const villas = getVillas();
  return villas.find((v) => v.id === id);
};

// Get all Bookings
export const getBookings = (): Booking[] => {
  if (typeof window === 'undefined') return INITIAL_BOOKINGS;
  initializeStorage();
  const data = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
  return data ? JSON.parse(data) : INITIAL_BOOKINGS;
};

// Generate unique Booking ID (e.g. GVV001 or LV-2026-9812)
export const generateBookingId = (): string => {
  const randomNum = Math.floor(100 + Math.random() * 900);
  return `GVV${randomNum}`;
};

/**
 * Check if a date range for a specific villa is available
 * Overlap formula: RequestedStart < ExistingEnd AND RequestedEnd > ExistingStart
 */
export const isDateRangeAvailable = (
  villaId: string,
  checkIn: string, // YYYY-MM-DD
  checkOut: string, // YYYY-MM-DD
  excludeBookingId?: string
): { available: boolean; conflictingBooking?: Booking; reason?: string } => {
  const reqStart = new Date(checkIn);
  const reqEnd = new Date(checkOut);

  if (isBefore(reqEnd, reqStart) || isEqual(reqStart, reqEnd)) {
    return { available: false, reason: 'Check-out date must be after Check-in date.' };
  }

  const allBookings = getBookings();
  
  // Filter active bookings for this villa (ignore cancelled or expired)
  const activeVillaBookings = allBookings.filter((b) => {
    if (b.villaId !== villaId) return false;
    if (excludeBookingId && b.id === excludeBookingId) return false;
    return b.status !== 'cancelled' && b.status !== 'expired';
  });

  for (const booking of activeVillaBookings) {
    const existStart = new Date(booking.checkInDate);
    const existEnd = new Date(booking.checkOutDate);

    // Overlap condition: reqStart < existEnd && reqEnd > existStart
    if (isBefore(reqStart, existEnd) && isAfter(reqEnd, existStart)) {
      return {
        available: false,
        conflictingBooking: booking,
        reason: `Villa is already reserved from ${booking.checkInDate} to ${booking.checkOutDate}.`,
      };
    }
  }

  return { available: true };
};

/**
 * Get map of dates to status (available, booked, pending) for a villa in a given month
 */
export const getVillaCalendarMap = (villaId: string): Record<string, { status: 'booked' | 'pending'; bookingId: string }> => {
  const bookings = getBookings().filter(
    (b) => b.villaId === villaId && b.status !== 'cancelled' && b.status !== 'expired'
  );

  const calendarMap: Record<string, { status: 'booked' | 'pending'; bookingId: string }> = {};

  bookings.forEach((booking) => {
    const start = new Date(booking.checkInDate);
    const end = new Date(booking.checkOutDate);
    const statusType: 'booked' | 'pending' = booking.status === 'confirmed' || booking.status === 'completed' ? 'booked' : 'pending';

    let curr = start;
    while (isBefore(curr, end)) {
      const dateStr = format(curr, 'yyyy-MM-dd');
      calendarMap[dateStr] = { status: statusType, bookingId: booking.id };
      curr = addDays(curr, 1);
    }
  });

  return calendarMap;
};

// Create a new Booking
export const createBooking = (params: {
  villaId: string;
  customer: Customer;
  checkInDate: string;
  checkOutDate: string;
}): { success: boolean; booking?: Booking; error?: string } => {
  const villa = getVillaById(params.villaId);
  if (!villa) return { success: false, error: 'Villa not found.' };

  // Double check availability on backend layer before saving
  const check = isDateRangeAvailable(params.villaId, params.checkInDate, params.checkOutDate);
  if (!check.available) {
    return { success: false, error: check.reason || 'Selected dates are no longer available.' };
  }

  const checkIn = new Date(params.checkInDate);
  const checkOut = new Date(params.checkOutDate);
  const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
  const totalNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

  const baseAmount = totalNights * villa.pricePerNight;
  const taxAmount = Math.round((baseAmount * RESORT_CONFIG.taxPercentage) / 100);
  const totalAmount = baseAmount + taxAmount;

  const newBooking: Booking = {
    id: generateBookingId(),
    villaId: villa.id,
    villaName: villa.name,
    customer: params.customer,
    checkInDate: params.checkInDate,
    checkOutDate: params.checkOutDate,
    totalNights,
    pricePerNight: villa.pricePerNight,
    baseAmount,
    taxAmount,
    totalAmount,
    status: 'pending_payment',
    createdAt: new Date().toISOString(),
    paymentGateway: 'WhatsApp Manual',
  };

  const currentBookings = getBookings();
  const updated = [newBooking, ...currentBookings];
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updated));
  }

  return { success: true, booking: newBooking };
};

// Update Booking Status (Admin or system)
export const updateBookingStatus = (bookingId: string, status: BookingStatus, notes?: string): Booking | null => {
  const bookings = getBookings();
  let updatedBooking: Booking | null = null;

  const updatedList = bookings.map((b) => {
    if (b.id === bookingId) {
      updatedBooking = {
        ...b,
        status,
        notes: notes !== undefined ? notes : b.notes,
      };
      return updatedBooking;
    }
    return b;
  });

  if (updatedBooking && typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updatedList));
  }

  return updatedBooking;
};

// Lookup Booking by ID or Mobile
export const lookupBooking = (query: string): Booking[] => {
  const clean = query.trim().toLowerCase();
  if (!clean) return [];

  const bookings = getBookings();
  return bookings.filter(
    (b) =>
      b.id.toLowerCase() === clean ||
      b.customer.phone.replace(/[^0-9]/g, '').includes(clean.replace(/[^0-9]/g, '')) ||
      b.customer.email.toLowerCase() === clean
  );
};

export const getBookingByIdOrPhone = (query: string): Booking | null => {
  const list = lookupBooking(query);
  return list.length > 0 ? list[0] : null;
};
