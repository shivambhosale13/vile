import type { Villa, Booking, BookingStatus, Customer, NotificationLog } from '../types';
import { INITIAL_VILLAS, INITIAL_BOOKINGS, RESORT_CONFIG } from '../data/seedData';
import { addDays, format, isBefore, isAfter, isEqual } from 'date-fns';
import { sendWhatsAppConfirmation } from './whatsappCloudApi';

const STORAGE_KEYS = {
  VILLAS: 'levilla_villas_v1',
  BOOKINGS: 'levilla_bookings_v1',
  NOTIFICATIONS: 'levilla_notifications_v1',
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

  if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify([]));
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

// Get Notification Logs
export const getNotifications = (): NotificationLog[] => {
  if (typeof window === 'undefined') return [];
  initializeStorage();
  const data = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
  return data ? JSON.parse(data) : [];
};

export const addNotificationLog = (log: Omit<NotificationLog, 'id' | 'sentAt'>): NotificationLog => {
  const current = getNotifications();
  const newLog: NotificationLog = {
    ...log,
    id: `NTF-${Date.now()}`,
    sentAt: new Date().toISOString(),
  };
  const updated = [newLog, ...current];
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(updated));
  }
  return newLog;
};

// Generate unique Booking ID (e.g. GV-00125 or LV001)
export const generateBookingId = (): string => {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `GV-0${randomNum}`;
};

/**
 * Check if a date range for a specific villa is available
 */
export const isDateRangeAvailable = (
  villaId: string,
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
  
  const activeVillaBookings = allBookings.filter((b) => {
    if (b.villaId !== villaId) return false;
    if (excludeBookingId && b.id === excludeBookingId) return false;
    return b.status !== 'cancelled' && b.status !== 'expired';
  });

  for (const booking of activeVillaBookings) {
    const existStart = new Date(booking.checkInDate);
    const existEnd = new Date(booking.checkOutDate);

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

// Create a new Booking (Step 1: Sets status = 'pending_payment')
export const createBooking = (params: {
  villaId: string;
  customer: Customer;
  checkInDate: string;
  checkOutDate: string;
}): { success: boolean; booking?: Booking; error?: string } => {
  const villa = getVillaById(params.villaId);
  if (!villa) return { success: false, error: 'Villa not found.' };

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
    status: 'pending_payment', // Step 1: Default to pending!
    createdAt: new Date().toISOString(),
    paymentGateway: 'WhatsApp Business API',
    whatsappOptIn: params.customer.whatsappOptIn ?? true,
  };

  const currentBookings = getBookings();
  const updated = [newBooking, ...currentBookings];
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updated));
  }

  return { success: true, booking: newBooking };
};

// Step 2 & 3: Admin confirms booking & triggers WhatsApp Cloud API message
export const confirmBookingAndSendWhatsApp = async (bookingId: string): Promise<{ success: boolean; booking?: Booking; notificationLog?: NotificationLog; error?: string }> => {
  const bookings = getBookings();
  const targetBooking = bookings.find((b) => b.id === bookingId);

  if (!targetBooking) {
    return { success: false, error: 'Booking not found.' };
  }

  // Update status to 'confirmed'
  const updatedBooking: Booking = {
    ...targetBooking,
    status: 'confirmed',
  };

  const updatedList = bookings.map((b) => (b.id === bookingId ? updatedBooking : b));

  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(updatedList));
  }

  // Step 3: Call WhatsApp Cloud API
  const apiRes = await sendWhatsAppConfirmation(updatedBooking);

  // Log to notifications table
  const log = addNotificationLog({
    bookingId: updatedBooking.id,
    channel: 'whatsapp',
    messageType: 'booking_confirmation',
    recipientNumber: updatedBooking.customer.phone,
    status: apiRes.success ? 'sent' : 'failed',
    metaMessageId: apiRes.metaMessageId,
    errorMessage: apiRes.error,
  });

  return {
    success: true,
    booking: updatedBooking,
    notificationLog: log,
  };
};

// Update Booking Status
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
