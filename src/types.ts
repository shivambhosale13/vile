export type BookingStatus = 
  | 'pending'
  | 'confirmed'
  | 'cancelled'
  | 'completed';

export interface VillaImage {
  id: string;
  url: string;
  caption?: string;
  sortOrder?: number;
}

export interface SingleVilla {
  id: string;
  name: string;
  tagline: string;
  description: string;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  sizeSqFt: number;
  hasPrivatePool: boolean;
  facilities: string[];
  rules: string[];
  images: VillaImage[];
  featuredImage: string;
  checkInTime: string;
  checkOutTime: string;
}

export interface Customer {
  id?: string;
  name: string;
  phone: string;
  email: string;
  guestsCount: number;
  specialRequests?: string;
  whatsappOptIn?: boolean;
}

export interface Booking {
  id: string; // e.g. LV1024
  customer: Customer;
  checkInDate: string; // YYYY-MM-DD
  checkOutDate: string; // YYYY-MM-DD
  totalNights: number;
  status: BookingStatus;
  createdAt: string;
  notes?: string;
}

export interface NotificationLog {
  id: string | number;
  bookingId: string;
  channel: 'whatsapp' | 'sms' | 'email';
  status: 'sent' | 'pending' | 'delivered';
  createdAt: string;
}

export interface ResortConfig {
  name: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  checkInTime: string;
  checkOutTime: string;
}

export interface DateAvailability {
  date: string; // YYYY-MM-DD
  status: 'available' | 'booked' | 'pending';
  bookingId?: string;
}
