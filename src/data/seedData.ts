import type { SingleVilla, Booking, ResortConfig } from '../types';

export const RESORT_CONFIG: ResortConfig = {
  name: 'Le Villa',
  tagline: 'Exclusive Private Nature Resort & Vacation Estate',
  phone: '+91 9321923550',
  whatsappNumber: '+91 9321923550',
  email: 'booking@levilla.com',
  address: 'Le Villa Resort Road, Green Valley, Western Ghats, Maharashtra 410401',
  checkInTime: '02:00 PM',
  checkOutTime: '11:00 AM',
};

export const LE_VILLA_SINGLE: SingleVilla = {
  id: 'levilla-main',
  name: 'Le Villa',
  tagline: 'Luxury Nature Resort & Private Stay',
  description:
    'Experience complete serenity in an exclusive private valley villa. Surrounded by lush greenery, misty mountains, and tranquil estate gardens, Le Villa offers an idyllic retreat for families and groups looking for luxury, privacy, and nature.',
  maxGuests: 12,
  bedrooms: 4,
  bathrooms: 4,
  sizeSqFt: 4500,
  hasPrivatePool: true,
  facilities: [
    'Private Swimming Pool',
    'Expansive Mountain View Deck',
    'Lush Tropical Private Lawn',
    'Outdoor Bonfire & BBQ Setup',
    'Fully Equipped Gourmet Kitchen',
    'High-Speed Wi-Fi',
    '24/7 Butler & Housekeeping Service',
    'Air-Conditioned Suites',
    'Gaming & Lawn Activities Area',
    'Secure Private Gated Parking',
  ],
  rules: [
    'Check-in: 02:00 PM | Check-out: 11:00 AM',
    'Quiet hours after 10:00 PM',
    'Littering on estate grounds is strictly prohibited',
    'Government ID required at check-in',
  ],
  images: [
    {
      id: 'img-1',
      url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=80',
      caption: 'Aerial View of Le Villa surrounded by nature',
    },
    {
      id: 'img-2',
      url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80',
      caption: 'Private Infinity Swimming Pool & Sun Deck',
    },
    {
      id: 'img-3',
      url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
      caption: 'Master Bedroom Suite with Panoramic Views',
    },
    {
      id: 'img-4',
      url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
      caption: 'Spacious Living Lounge & Outdoor Dining Terrace',
    },
  ],
  featuredImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80',
  checkInTime: '02:00 PM',
  checkOutTime: '11:00 AM',
};

// Initial Seed Bookings for Manager Testing
export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'LV1021',
    customer: {
      name: 'Rahul Sharma',
      phone: '+91 9820012345',
      email: 'rahul.sharma@example.com',
      guestsCount: 6,
      specialRequests: 'Late check-in requested around 5 PM.',
      whatsappOptIn: true,
    },
    checkInDate: '2026-08-05',
    checkOutDate: '2026-08-07',
    totalNights: 2,
    status: 'confirmed',
    createdAt: '2026-08-01T10:30:00Z',
  },
  {
    id: 'LV1022',
    customer: {
      name: 'John Miller',
      phone: '+91 9930098765',
      email: 'john.m@example.com',
      guestsCount: 8,
      specialRequests: 'BBQ setup request on second evening.',
      whatsappOptIn: true,
    },
    checkInDate: '2026-08-15',
    checkOutDate: '2026-08-18',
    totalNights: 3,
    status: 'confirmed',
    createdAt: '2026-08-10T14:15:00Z',
  },
  {
    id: 'LV1023',
    customer: {
      name: 'Alex Vance',
      phone: '+91 9711122334',
      email: 'alex.vance@example.com',
      guestsCount: 4,
      specialRequests: 'Anniversary cake arrangement.',
      whatsappOptIn: true,
    },
    checkInDate: '2026-08-25',
    checkOutDate: '2026-08-27',
    totalNights: 2,
    status: 'pending',
    createdAt: '2026-08-18T09:00:00Z',
  },
];
