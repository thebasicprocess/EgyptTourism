export interface Activity {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  currency: string;
  duration: string;
  durationHours: number;
  location: string;
  image: string;
  highlights: string[];
  included: string[];
  notIncluded: string[];
  category: 'tour' | 'adventure' | 'cruise' | 'food' | 'diving';
  rating: number;
  reviewCount: number;
  maxGroupSize: number;
  difficulty: 'easy' | 'moderate' | 'challenging';
}

export interface Booking {
  id: string;
  activityId: string;
  activityName: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  date: string;
  guests: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentIntentId?: string;
  createdAt: string;
  notes?: string;
}

export interface BookingFormData {
  activityId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  date: string;
  guests: number;
  notes?: string;
}
