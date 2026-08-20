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
  caption?: string;
  sortOrder?: number;
}

export interface Villa {
  id: string;
  name: string;
  tagline?: string;
  description: string;
  pricePerNight: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  sizeSqFt?: number;
  hasPrivatePool?: boolean;
  status?: 'active' | 'maintenance' | 'inactive';
  facilities: string[];
  rules?: string[];
  images: VillaImage[];
  featuredImage: string;
  checkInTime?: string;
  checkOutTime?: string;
  isPopular?: boolean;
}

export interface Customer {
  name: string;
  phone: string;
  email: string;
  guestsCount: number;
  specialRequests?: string;
  whatsappOptIn?: boolean;
}

export interface Booking {
  id: string; // e.g. LV001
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
  paymentGateway?: string;
  whatsappOptIn?: boolean;
}

export interface NotificationLog {
  id: string | number;
  bookingId: string;
  channel: 'whatsapp' | 'sms' | 'email';
  messageType: 'booking_confirmation' | 'booking_pending_alert';
  recipientNumber: string;
  status: 'sent' | 'delivered' | 'failed';
  metaMessageId?: string;
  errorMessage?: string;
  sentAt: string;
}

export interface ResortConfig {
  name: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  currency: string;
  taxPercentage: number;
  checkInTime: string;
  checkOutTime: string;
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
