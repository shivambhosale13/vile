export type BookingStatus = 
  | 'pending_payment'
  | 'payment_processing'
  | 'confirmed'
  | 'cancelled'
  | 'completed'
  | 'failed'
  | 'expired';

export interface VillaImage {
  id: string;
  url: string;
  caption: string;
  sortOrder: number;
}

export interface Villa {
  id: string;
  name: string;
  tagline: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  sizeSqFt: number;
  hasPrivatePool: boolean;
  status: 'active' | 'maintenance' | 'inactive';
  facilities: string[];
  rules: string[];
  images: VillaImage[];
  featuredImage: string;
  checkInTime: string;
  checkOutTime: string;
}

export interface Customer {
  name: string;
  phone: string;
  email: string;
  guestsCount: number;
  specialRequests?: string;
}

export interface Booking {
  id: string; // e.g. LV-2026-0814
  villaId: string;
  villaName: string;
  customer: Customer;
  checkInDate: string; // YYYY-MM-DD
  checkOutDate: string; // YYYY-MM-DD
  totalNights: number;
  pricePerNight: number;
  baseAmount: number;
  taxAmount: number;
  totalAmount: number;
  status: BookingStatus;
  createdAt: string;
  notes?: string;
  paymentGateway?: 'WhatsApp Manual' | 'Razorpay (Simulated)';
}

export interface DateAvailability {
  date: string; // YYYY-MM-DD
  status: 'available' | 'booked' | 'pending';
  bookingId?: string;
}

export interface MonthlyReportFilter {
  month: number; // 0-11
  year: number; // 2026
  villaId?: string;
  status?: BookingStatus | 'all';
}
