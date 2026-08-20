import { NextResponse } from 'next/server';
import { createBooking, getBookings } from '@/lib/storage';

export async function GET() {
  const bookings = getBookings();
  return NextResponse.json({ success: true, bookings });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { villaId, customer, checkInDate, checkOutDate } = body;

    if (!villaId || !customer || !customer.name || !customer.phone || !checkInDate || !checkOutDate) {
      return NextResponse.json(
        { success: false, error: 'Missing required booking fields (villaId, name, phone, dates).' },
        { status: 400 }
      );
    }

    // Step 1: Save booking in DB with status = 'pending_payment'
    const result = createBooking({
      villaId,
      customer: {
        ...customer,
        whatsappOptIn: customer.whatsappOptIn ?? true,
      },
      checkInDate,
      checkOutDate,
    });

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: 'Booking request received. Status set to pending admin confirmation.',
      booking: result.booking,
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Server error creating booking request.' },
      { status: 500 }
    );
  }
}
