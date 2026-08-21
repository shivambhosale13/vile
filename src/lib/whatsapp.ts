import { RESORT_CONFIG } from '../data/seedData';
import type { Booking } from '../types';

/**
 * Encodes text properly for WhatsApp web/app intent
 */
export const encodeWhatsAppMessage = (text: string): string => {
  return encodeURIComponent(text);
};

/**
 * Builds the full https://api.whatsapp.com/send URL
 */
export const generateWhatsAppLink = (phoneDigits: string, message: string): string => {
  const cleanPhone = phoneDigits.replace(/[^0-9]/g, '');
  const finalPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
  const encodedText = encodeWhatsAppMessage(message);
  return `https://api.whatsapp.com/send?phone=${finalPhone}&text=${encodedText}`;
};

/**
 * Format a WhatsApp message payload for guest reservation request
 */
export const formatWhatsAppBookingMessage = (
  booking: Booking,
  type: 'guest_request' | 'confirmation' | 'inquiry'
): string => {
  if (type === 'guest_request') {
    return `Hi, I submitted a booking request for Le Villa.

Booking ID: ${booking.id}
Check-in: ${booking.checkInDate}
Check-out: ${booking.checkOutDate}
Guests: ${booking.customer.guestsCount}

Please confirm availability and pricing.`;
  }

  if (type === 'confirmation') {
    return `*BOOKING CONFIRMATION - LE VILLA* 🌿

Dear ${booking.customer.name},

Your booking request at *Le Villa* has been *CONFIRMED*!

Booking ID: ${booking.id}
Property: Le Villa Vacation Estate
Check-in: ${booking.checkInDate}
Check-out: ${booking.checkOutDate}
Guests: ${booking.customer.guestsCount} Guests

We look forward to hosting you!`;
  }

  return `Hello Le Villa, I would like to inquire about booking availability and pricing.`;
};
