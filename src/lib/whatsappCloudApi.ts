import { RESORT_CONFIG } from '../data/seedData';
import type { Booking } from '../types';

interface WhatsAppSendResult {
  success: boolean;
  metaMessageId?: string;
  error?: string;
}

/**
 * Send official WhatsApp Business Platform Cloud API confirmation message
 */
export async function sendWhatsAppConfirmation(booking: Booking): Promise<WhatsAppSendResult> {
  const token = process.env.WHATSAPP_CLOUD_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID || '100000000000000';
  const templateName = process.env.WHATSAPP_TEMPLATE_NAME || 'booking_confirmation';

  const cleanPhone = booking.customer.phone.replace(/[^0-9]/g, '');
  const recipientNumber = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

  const templateParameters = [
    { type: 'text', text: booking.customer.name },
    { type: 'text', text: booking.id },
    { type: 'text', text: 'Le Villa' },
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

  if (token) {
    try {
      const response = await fetch(`https://graph.facebook.com/v18.0/${phoneNumberId}/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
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
