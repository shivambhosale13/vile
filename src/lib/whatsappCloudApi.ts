import { RESORT_CONFIG } from '../data/seedData';
import type { Booking, NotificationLog } from '../types';

interface WhatsAppSendResult {
  success: boolean;
  metaMessageId?: string;
  error?: string;
}

/**
 * Send official WhatsApp Business Platform Cloud API confirmation message
 * Uses Meta WhatsApp Cloud API endpoint: https://graph.facebook.com/v18.0/{PHONE_NUMBER_ID}/messages
 */
export async function sendWhatsAppConfirmation(booking: Booking): Promise<WhatsAppSendResult> {
  const token = process.env.WHATSAPP_CLOUD_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID || '100000000000000';
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME || 'booking_confirmation';

  // Format recipient phone number (must include country code, e.g. 919321923550)
  const cleanPhone = booking.customer.phone.replace(/[^0-9]/g, '');
  const recipientNumber = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

  // WhatsApp Business Template variables matching:
  // {{1}} = Customer Name (Rahul Sharma)
  // {{2}} = Booking ID (LV001)
  // {{3}} = Villa Name (Le Villa Supreme)
  // {{4}} = Check-in Date (15 Jun 2026)
  // {{5}} = Check-out Date (18 Jun 2026)
  // {{6}} = Number of Guests (4)
  // {{7}} = Resort Name (Le Villa)
  const templateParameters = [
    { type: 'text', text: booking.customer.name },
    { type: 'text', text: booking.id },
    { type: 'text', text: booking.villaName },
    { type: 'text', text: booking.checkInDate },
    { type: 'text', text: booking.checkOutDate },
    { type: 'text', text: String(booking.customer.guestsCount) },
    { type: 'text', text: RESORT_CONFIG.name },
  ];

  const payload = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to: recipientNumber,
    type: 'template',
    template: {
      name: templateName,
      language: { code: 'en' },
      components: [
        {
          type: 'body',
          parameters: templateParameters,
        },
      ],
    },
  };

  // If live Cloud API token is present, execute HTTP call to Meta Graph API
  if (token) {
    try {
      const response = await fetch(`https://graph.facebook.com/v18.0/${phoneNumberId}/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-[#Type]': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.messages && data.messages.length > 0) {
        return {
          success: true,
          metaMessageId: data.messages[0].id,
        };
      } else {
        return {
          success: false,
          error: data.error?.message || 'Failed to dispatch WhatsApp Business Cloud API message.',
        };
      }
    } catch (err: any) {
      return {
        success: false,
        error: err?.message || 'Network error connecting to WhatsApp Cloud API',
      };
    }
  }

  // Simulated / Development Fallback Mode (when env vars are not set yet)
  console.log('[WhatsApp Business API Simulated Dispatch]', {
    to: recipientNumber,
    template: templateName,
    params: templateParameters,
  });

  return {
    success: true,
    metaMessageId: `wamid.HBgL${Math.random().toString(36).substring(2, 12)}`,
  };
}
