import { NextResponse } from 'next/server';
import { confirmBookingAndSendWhatsApp } from '@/lib/storage';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { bookingId } = body;

    if (!bookingId) {
      return NextResponse.json(
        { success: false, error: 'Booking ID is required.' },
        { status: 400 }
      );
    }

    // Step 2 & 3: Admin confirms booking in DB -> triggers WhatsApp Business Platform API -> logs notification
    const res = await confirmBookingAndSendWhatsApp(bookingId);

    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: `Booking ${bookingId} confirmed successfully. WhatsApp notification sent!`,
      booking: res.booking,
      notificationLog: res.notificationLog,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Server error confirming booking.' },
      { status: 500 }
    );
  }
}
