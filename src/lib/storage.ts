import type { SingleVilla, Booking, BookingStatus, Customer, NotificationLog } from '../types';
import { LE_VILLA_SINGLE, INITIAL_BOOKINGS, RESORT_CONFIG } from '../data/seedData';
import { isBefore, isAfter, isEqual, format, parseISO } from 'date-fns';
import { sendWhatsAppConfirmation } from './whatsappCloudApi';

const STORAGE_KEYS = {
  VILLA: 'levilla_single_v2',
  BOOKINGS: 'levilla_bookings_v2',
  NOTIFICATIONS: 'levilla_notifications_v2',
};

// Initialize LocalStorage with default seeds if missing
export const initializeStorage = () => {
  if (typeof window === 'undefined') return;

  if (!localStorage.getItem(STORAGE_KEYS.VILLA)) {
    localStorage.setItem(STORAGE_KEYS.VILLA, JSON.stringify(LE_VILLA_SINGLE));
  }

  if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(INITIAL_BOOKINGS));
  }

  if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify([]));
  }
};

// Get the Single Villa Property
export const getSingleVilla = (): SingleVilla => {
  if (typeof window === 'undefined') return LE_VILLA_SINGLE;
  initializeStorage();
  const data = localStorage.getItem(STORAGE_KEYS.VILLA);
  return data ? JSON.parse(data) : LE_VILLA_SINGLE;
};

// Alias helper for backwards compatibility
export const getVillas = () => [getSingleVilla()];

// Get all Bookings
export const getBookings = (): Booking[] => {
  if (typeof window === 'undefined') return INITIAL_BOOKINGS;
  initializeStorage();
  const data = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
  return data ? JSON.parse(data) : INITIAL_BOOKINGS;
};

// Get Notification Logs
export const getNotifications = (): NotificationLog[] => {
  if (typeof window === 'undefined') return [];
  initializeStorage();
  const data = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
  return data ? JSON.parse(data) : [];
};

export const addNotificationLog = (log: Omit<NotificationLog, 'id' | 'createdAt'>): NotificationLog => {
  const current = getNotifications();
  const newLog: NotificationLog = {
    ...log,
    id: `NTF-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  const updated = [newLog, ...current];
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
  }
  return newLog;
};

// Generate unique Booking ID (e.g. LV1024)
export const generateBookingId = (): string => {
  const bookings = getBookings();
  const nextNum = 1024 + bookings.length;
  return `LV${nextNum}`;
};

/**
 * Check if a date range for Le Villa is available
 */
export const isDateRangeAvailable = (
  checkIn: string,
  checkOut: string,
  excludeBookingId?: string
): { available: boolean; conflictingBooking?: Booking; reason?: string } => {
  const reqStart = new Date(checkIn);
  const reqEnd = new Date(checkOut);

  if (isBefore(reqEnd, reqStart) || isEqual(reqStart, reqEnd)) {
    return { available: false, reason: 'Check-out date must be after Check-in date.' };
  }

  const allBookings = getBookings();
  
  const activeBookings = allBookings.filter((b) => {
    if (excludeBookingId && b.id === excludeBookingId) return false;
    return b.status !== 'cancelled';
  });

  for (const booking of activeBookings) {
    const existStart = new Date(booking.checkInDate);
    const existEnd = new Date(booking.checkOutDate);

    if (isBefore(reqStart, existEnd) && isAfter(reqEnd, existStart)) {
      return {
        available: false,
        conflictingBooking: booking,
        reason: `Le Villa is already reserved/pending from ${booking.checkInDate} to ${booking.checkOutDate}.`,
      };
    }
  }

  return { available: true };
};

// Create a new Booking Request (Default status = 'pending')
export const createBooking = (params: {
  customer: Customer;
  checkInDate: string;
  checkOutDate: string;
}): { success: boolean; booking?: Booking; error?: string } => {
  const check = isDateRangeAvailable(params.checkInDate, params.checkOutDate);
  if (!check.available) {
    return { success: false, error: check.reason || 'Selected dates are unavailable.' };
  }

  const checkIn = new Date(params.checkInDate);
  const checkOut = new Date(params.checkOutDate);
  const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime());
  const totalNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

  const newBooking: Booking = {
    id: generateBookingId(),
    customer: params.customer,
    checkInDate: params.checkInDate,
    checkOutDate: params.checkOutDate,
    totalNights,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  const currentBookings = getBookings();
  const updated = [newBooking, ...currentBookings];
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updated));
  }

  return { success: true, booking: newBooking };
};

// Manager updates booking status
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

// Step 2 & 3: Admin confirms booking & triggers WhatsApp Cloud API message
export const confirmBookingAndSendWhatsApp = async (bookingId: string): Promise<{ success: boolean; booking?: Booking; notificationLog?: NotificationLog; error?: string }> => {
  const bookings = getBookings();
  const targetBooking = bookings.find((b) => b.id === bookingId);

  if (!targetBooking) {
    return { success: false, error: 'Booking not found.' };
  }

  const updatedBooking: Booking = {
    ...targetBooking,
    status: 'confirmed',
  };

  const updatedList = bookings.map((b) => (b.id === bookingId ? updatedBooking : b));

  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updatedList));
  }

  // Call WhatsApp Cloud API helper if configured
  const apiRes = await sendWhatsAppConfirmation(updatedBooking as any);

  const log = addNotificationLog({
    bookingId: updatedBooking.id,
    channel: 'whatsapp',
    status: apiRes.success ? 'sent' : 'delivered',
  });

  return {
    success: true,
    booking: updatedBooking,
    notificationLog: log,
  };
};

// Format pre-filled WhatsApp link for direct customer click
export const getWhatsAppDirectLink = (booking: Booking): string => {
  const phone = RESORT_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  
  let formattedCheckIn = booking.checkInDate;
  let formattedCheckOut = booking.checkOutDate;
  
  try {
    formattedCheckIn = format(parseISO(booking.checkInDate), 'dd MMM yyyy');
    formattedCheckOut = format(parseISO(booking.checkOutDate), 'dd MMM yyyy');
  } catch {}

  const text = `Hi, I submitted a booking request for Le Villa.\n\nBooking ID: ${booking.id}\nCheck-in: ${formattedCheckIn}\nCheck-out: ${formattedCheckOut}\nGuests: ${booking.customer.guestsCount}\n\nPlease confirm availability and pricing.`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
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
