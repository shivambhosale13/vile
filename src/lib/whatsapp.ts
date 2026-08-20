import type { Booking } from '../types';
import { RESORT_CONFIG } from '../data/seedData';
import { format } from 'date-fns';

export function formatWhatsAppBookingMessage(
  booking: Booking,
  type: 'guest_request' | 'confirmation' | 'cancellation' = 'guest_request'
): string {
  const checkInFormatted = format(new Date(booking.checkInDate), 'dd MMM yyyy');
  const checkOutFormatted = format(new Date(booking.checkOutDate), 'dd MMM yyyy');

  if (type === 'confirmation') {
    return (
      `*✅ BOOKING CONFIRMED - ${RESORT_CONFIG.name.toUpperCase()}*\n\n` +
      `Dear ${booking.customer.name},\n` +
      `We are delighted to confirm your luxury stay reservation!\n\n` +
      `*Booking ID:* ${booking.id}\n` +
      `*Villa Reserved:* ${booking.villaName}\n` +
      `*Check-in:* ${checkInFormatted} (${RESORT_CONFIG.checkInTime})\n` +
      `*Check-out:* ${checkOutFormatted} (${RESORT_CONFIG.checkOutTime})\n` +
      `*Guests:* ${booking.customer.guestsCount} Guests\n` +
      `*Total Nights:* ${booking.totalNights} Night(s)\n` +
      `*Total Amount:* ₹${booking.totalAmount.toLocaleString('en-IN')}\n\n` +
      `📍 *Location:* ${RESORT_CONFIG.address}\n` +
      `📞 *Helpdesk:* ${RESORT_CONFIG.phone}\n\n` +
      `We look forward to welcoming you to the lap of nature!`
    );
  }

  // Default: Guest Request payload sent to resort manager
  return (
    `*🌿 NEW BOOKING REQUEST - ${RESORT_CONFIG.name.toUpperCase()}*\n\n` +
    `*Booking Ref:* ${booking.id}\n` +
    `*Villa:* ${booking.villaName}\n` +
    `*Check-in:* ${checkInFormatted} (${RESORT_CONFIG.checkInTime})\n` +
    `*Check-out:* ${checkOutFormatted} (${RESORT_CONFIG.checkOutTime})\n` +
    `*Stay Duration:* ${booking.totalNights} Night(s)\n` +
    `*Guests:* ${booking.customer.guestsCount} Person(s)\n\n` +
    `*Guest Details:*\n` +
    `• Name: ${booking.customer.name}\n` +
    `• Mobile: ${booking.customer.phone}\n` +
    `• Email: ${booking.customer.email}\n` +
    (booking.customer.specialRequests ? `• Note: ${booking.customer.specialRequests}\n` : '') +
    `\n` +
    `*Total Estimated Amount:* ₹${booking.totalAmount.toLocaleString('en-IN')}\n` +
    `*Status:* 🟡 PENDING WHATSAPP CONFIRMATION\n\n` +
    `Please confirm date availability and send check-in instructions.`
  );
}

export function generateWhatsAppLink(phoneNumber: string, message: string): string {
  const cleanedPhone = phoneNumber.replace(/[^0-9]/g, '');
  const targetPhone = cleanedPhone.length === 10 ? `91${cleanedPhone}` : cleanedPhone;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${targetPhone}?text=${encodedMessage}`;
}
