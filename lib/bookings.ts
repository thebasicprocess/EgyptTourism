import { Booking } from './types';

// In-memory storage for demo purposes
// In production, this would be a database
let bookings: Booking[] = [
  {
    id: 'demo-booking-1',
    activityId: 'pyramids-giza-tour',
    activityName: 'Pyramids of Giza Tour',
    customerName: 'John Smith',
    customerEmail: 'john@example.com',
    customerPhone: '+1234567890',
    date: '2024-02-15',
    guests: 2,
    totalPrice: 150,
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: '2024-01-20T10:30:00Z',
  },
  {
    id: 'demo-booking-2',
    activityId: 'nile-river-cruise',
    activityName: 'Luxury Nile River Cruise',
    customerName: 'Sarah Johnson',
    customerEmail: 'sarah@example.com',
    customerPhone: '+1987654321',
    date: '2024-02-18',
    guests: 4,
    totalPrice: 480,
    status: 'pending',
    paymentStatus: 'pending',
    createdAt: '2024-01-22T14:15:00Z',
  },
  {
    id: 'demo-booking-3',
    activityId: 'desert-safari-adventure',
    activityName: 'Sahara Desert Safari Adventure',
    customerName: 'Michael Brown',
    customerEmail: 'michael@example.com',
    customerPhone: '+1122334455',
    date: '2024-02-20',
    guests: 3,
    totalPrice: 540,
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: '2024-01-23T09:45:00Z',
  },
];

export function getAllBookings(): Booking[] {
  return [...bookings].sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getBookingById(id: string): Booking | undefined {
  return bookings.find(booking => booking.id === id);
}

export function createBooking(booking: Omit<Booking, 'id' | 'createdAt'>): Booking {
  const newBooking: Booking = {
    ...booking,
    id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  };
  bookings.push(newBooking);
  return newBooking;
}

export function updateBookingStatus(
  id: string,
  status: Booking['status']
): Booking | undefined {
  const booking = bookings.find(b => b.id === id);
  if (booking) {
    booking.status = status;
  }
  return booking;
}

export function updatePaymentStatus(
  id: string,
  paymentStatus: Booking['paymentStatus'],
  paymentIntentId?: string
): Booking | undefined {
  const booking = bookings.find(b => b.id === id);
  if (booking) {
    booking.paymentStatus = paymentStatus;
    if (paymentIntentId) {
      booking.paymentIntentId = paymentIntentId;
    }
  }
  return booking;
}
