import { RESORT_CONFIG } from '../data/seedData';
import type { Booking } from '../types';

/**
 * Encodes text properly for WhatsApp web/app intent
 */
export const encodeWhatsAppMessage = (text: string): string => {
  return encodeURIComponent(text);
};

/**
 * Builds the full https://wa.me/ or https://api.whatsapp.com/send URL
 */
export const generateWhatsAppLink = (phoneDigits: string, message: string): string => {
  // Strip non-numeric characters
  const cleanPhone = phoneDigits.replace(/[^0-9]/g, '');
  const finalPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
  const encodedText = encodeWhatsAppMessage(message);
  return `https://api.whatsapp.com/send?phone=${finalPhone}&text=${encodedText}`;
};

/**
 * Format a WhatsApp message payload for guest reservation submission
 */
export const formatWhatsAppBookingMessage = (
  booking: Booking,
  type: 'guest_request' | 'confirmation' | 'inquiry'
): string => {
  if (type === 'guest_request') {
    return `*NEW BOOKING REQUEST - LE VILLA* 🌿

*Booking ID:* ${booking.id}
*Villa:* ${booking.villaName}
*Guest Name:* ${booking.customer.name}
*Mobile:* ${booking.customer.phone}
*Email:* ${booking.customer.email}

*Check-in:* ${booking.checkInDate} (${RESORT_CONFIG.checkInTime})
*Check-out:* ${booking.checkOutDate} (${RESORT_CONFIG.checkOutTime})
*Nights:* ${booking.totalNights} Night(s)
*Guests:* ${booking.customer.guestsCount} Guest(s)

*Estimated Amount:* ₹${booking.totalAmount.toLocaleString('en-IN')}
${booking.customer.specialRequests ? `*Special Request:* ${booking.customer.specialRequests}\n` : ''}
Please confirm availability and send payment instructions. Thank you!`;
  }

  if (type === 'confirmation') {
    return `*BOOKING CONFIRMATION - LE VILLA* 🏡

Dear ${booking.customer.name},

Your reservation at *Le Villa* has been *CONFIRMED*!

*Booking ID:* ${booking.id}
*Villa:* ${booking.villaName}
*Dates:* ${booking.checkInDate} to ${booking.checkOutDate} (${booking.totalNights} Nights)
*Guests:* ${booking.customer.guestsCount} Guests
*Total Amount:* ₹${booking.totalAmount.toLocaleString('en-IN')}

*Location:* ${RESORT_CONFIG.address}
*Contact:* ${RESORT_CONFIG.phone}

We look forward to hosting you! 🌿`;
  }

  return `Hello Le Villa, I would like to inquire about villa booking availability.`;
};
