import type { Booking } from '../types';
import { RESORT_CONFIG } from '../data/seedData';
import { format } from 'date-fns';

/**
 * Format official WhatsApp message string for a booking request / confirmation
 */
export const formatWhatsAppBookingMessage = (booking: Booking, type: 'guest_request' | 'owner_alert' | 'confirmation'): string => {
  const checkInFormatted = format(new Date(booking.checkInDate), 'dd MMM yyyy');
  const checkOutFormatted = format(new Date(booking.checkOutDate), 'dd MMM yyyy');
  const totalStr = `₹${booking.totalAmount.toLocaleString('en-IN')}`;

  if (type === 'guest_request' || type === 'owner_alert') {
    return `*🏰 NEW BOOKING REQUEST - LE VILLA*

*Booking ID:* ${booking.id}
*Villa:* ${booking.villaName}
*Check-in:* ${checkInFormatted} (${RESORT_CONFIG.checkInTime})
*Check-out:* ${checkOutFormatted} (${RESORT_CONFIG.checkOutTime})
*Nights:* ${booking.totalNights} Night(s)
*Guests:* ${booking.customer.guestsCount} Guest(s)

*Customer Details:*
• Name: ${booking.customer.name}
• Phone: ${booking.customer.phone}
• Email: ${booking.customer.email}
${booking.customer.specialRequests ? `• Special Requests: ${booking.customer.specialRequests}\n` : ''}
*Total Price (incl. 12% GST):* ${totalStr}
*Status:* 🟡 PENDING CONFIRMATION

-----------------------------------
Please confirm date availability and payment instructions.
Location: ${RESORT_CONFIG.location}`;
  }

  // Confirmed status
  return `*🏰 BOOKING CONFIRMED - LE VILLA*

Hello ${booking.customer.name}, your reservation at *Le Villa* is officially confirmed! 🎉

*Booking ID:* ${booking.id}
*Villa:* ${booking.villaName}
*Check-in:* ${checkInFormatted} from ${RESORT_CONFIG.checkInTime}
*Check-out:* ${checkOutFormatted} by ${RESORT_CONFIG.checkOutTime}
*Guests:* ${booking.customer.guestsCount}
*Total Amount:* ${totalStr}
*Status:* 🟢 CONFIRMED

*Property Location & Contact:*
📍 ${RESORT_CONFIG.address}
📞 Resort Desk: ${RESORT_CONFIG.phone}
🗺 Google Maps: ${RESORT_CONFIG.mapUrl}

We look forward to welcoming you! Have a delightful stay.`;
};

/**
 * Generate direct WhatsApp URL (https://wa.me/...)
 */
export const generateWhatsAppLink = (phone: string, text: string): string => {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(text);
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
};

/**
 * Code sample & explanation for backend integration (WhatsApp Business API / Meta Cloud / Twilio)
 */
export const BACKEND_WHATSAPP_INTEGRATION_DOCS = `
/**
 * BACKEND WHATSAPP INTEGRATION GUIDE
 * 
 * To automatically send WhatsApp messages programmatically from your Node.js backend
 * without opening the user's WhatsApp browser tab, use the official Meta WhatsApp Cloud API
 * or Twilio for WhatsApp.
 * 
 * Example Node.js / Express Webhook implementation using Axios & Meta Cloud API:
 * 
 * async function sendWhatsAppNotification(toPhoneNumber, templateParams) {
 *   const url = \`https://graph.facebook.com/v18.0/\${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages\`;
 *   
 *   const data = {
 *     messaging_product: 'whatsapp',
 *     to: toPhoneNumber, // e.g. "919876543210"
 *     type: 'template',
 *     template: {
 *       name: 'booking_confirmation_levilla',
 *       language: { code: 'en' },
 *       components: [
 *         {
 *           type: 'body',
 *           parameters: [
 *             { type: 'text', text: templateParams.customerName },
 *             { type: 'text', text: templateParams.bookingId },
 *             { type: 'text', text: templateParams.villaName },
 *             { type: 'text', text: templateParams.checkInDate },
 *             { type: 'text', text: templateParams.checkOutDate },
 *             { type: 'text', text: templateParams.totalAmount }
 *           ]
 *         }
 *       ]
 *     }
 *   };
 * 
 *   return await axios.post(url, data, {
 *     headers: {
 *       'Authorization': \`Bearer \${process.env.WHATSAPP_SYSTEM_USER_TOKEN}\`,
 *       'Content-Type': 'application/json'
 *     }
 *   });
 * }
 */
`;
