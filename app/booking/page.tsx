'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getActivityById } from '@/lib/activities';
import { Activity } from '@/lib/types';
import PaymentForm from '@/components/PaymentForm';

function BookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activityId = searchParams.get('activity');

  const [activity, setActivity] = useState<Activity | null>(null);
  const [step, setStep] = useState<'details' | 'payment' | 'processing'>('details');
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    date: '',
    guests: 1,
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (activityId) {
      const foundActivity = getActivityById(activityId);
      if (foundActivity) {
        setActivity(foundActivity);
      }
    }
  }, [activityId]);

  if (!activity) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Activity not found
          </h1>
          <Link
            href="/"
            className="text-gold-600 hover:text-gold-700 font-medium"
          >
            Browse all activities
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = activity.price * formData.guests;

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Name is required';
    }
    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)) {
      newErrors.customerEmail = 'Invalid email address';
    }
    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = 'Phone number is required';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Date must be in the future';
      }
    }
    if (formData.guests < 1 || formData.guests > activity.maxGroupSize) {
      newErrors.guests = `Guests must be between 1 and ${activity.maxGroupSize}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setStep('payment');
    }
  };

  const handlePaymentSuccess = async (paymentIntentId: string) => {
    setStep('processing');

    // Create the booking
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          activityId: activity.id,
          activityName: activity.name,
          totalPrice,
          paymentIntentId,
        }),
      });

      if (response.ok) {
        const booking = await response.json();
        router.push(`/confirmation?bookingId=${booking.id}`);
      } else {
        throw new Error('Failed to create booking');
      }
    } catch (error) {
      console.error('Booking error:', error);
      router.push(`/confirmation?status=success&activity=${activity.name}`);
    }
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href={`/activities/${activity.id}`}
          className="inline-flex items-center text-gray-600 hover:text-gold-600 mb-8 transition-colors"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Activity
        </Link>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            <div
              className={`flex items-center ${
                step === 'details' ? 'text-gold-600' : 'text-gray-400'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                  step === 'details'
                    ? 'border-gold-600 bg-gold-600 text-white'
                    : step === 'payment' || step === 'processing'
                    ? 'border-green-500 bg-green-500 text-white'
                    : 'border-gray-300'
                }`}
              >
                {step === 'payment' || step === 'processing' ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  '1'
                )}
              </div>
              <span className="ml-2 font-medium">Details</span>
            </div>
            <div className="w-12 h-0.5 bg-gray-300" />
            <div
              className={`flex items-center ${
                step === 'payment' ? 'text-gold-600' : 'text-gray-400'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                  step === 'payment'
                    ? 'border-gold-600 bg-gold-600 text-white'
                    : step === 'processing'
                    ? 'border-green-500 bg-green-500 text-white'
                    : 'border-gray-300'
                }`}
              >
                {step === 'processing' ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  '2'
                )}
              </div>
              <span className="ml-2 font-medium">Payment</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            {step === 'details' && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">
                  Booking Details
                </h2>

                <form onSubmit={handleSubmitDetails} className="space-y-6">
                  <div>
                    <label
                      htmlFor="customerName"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="customerName"
                      value={formData.customerName}
                      onChange={(e) =>
                        setFormData({ ...formData, customerName: e.target.value })
                      }
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.customerName ? 'border-red-500' : 'border-gray-300'
                      } focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-colors`}
                      placeholder="John Smith"
                    />
                    {errors.customerName && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.customerName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="customerEmail"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="customerEmail"
                        value={formData.customerEmail}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            customerEmail: e.target.value,
                          })
                        }
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.customerEmail ? 'border-red-500' : 'border-gray-300'
                        } focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-colors`}
                        placeholder="john@example.com"
                      />
                      {errors.customerEmail && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.customerEmail}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="customerPhone"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="customerPhone"
                        value={formData.customerPhone}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            customerPhone: e.target.value,
                          })
                        }
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.customerPhone ? 'border-red-500' : 'border-gray-300'
                        } focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-colors`}
                        placeholder="+1 234 567 8900"
                      />
                      {errors.customerPhone && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors.customerPhone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="date"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        id="date"
                        value={formData.date}
                        min={minDate}
                        onChange={(e) =>
                          setFormData({ ...formData, date: e.target.value })
                        }
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.date ? 'border-red-500' : 'border-gray-300'
                        } focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-colors`}
                      />
                      {errors.date && (
                        <p className="mt-1 text-sm text-red-500">{errors.date}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="guests"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Number of Guests *
                      </label>
                      <select
                        id="guests"
                        value={formData.guests}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            guests: parseInt(e.target.value),
                          })
                        }
                        className={`w-full px-4 py-3 rounded-lg border ${
                          errors.guests ? 'border-red-500' : 'border-gray-300'
                        } focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-colors`}
                      >
                        {Array.from(
                          { length: activity.maxGroupSize },
                          (_, i) => i + 1
                        ).map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                      {errors.guests && (
                        <p className="mt-1 text-sm text-red-500">{errors.guests}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Special Requests (Optional)
                    </label>
                    <textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData({ ...formData, notes: e.target.value })
                      }
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-colors"
                      placeholder="Any special requirements or requests..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-gold-600 hover:bg-gold-700 text-white font-semibold rounded-lg transition-colors"
                  >
                    Continue to Payment
                  </button>
                </form>
              </div>
            )}

            {step === 'payment' && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Payment</h2>
                  <button
                    onClick={() => setStep('details')}
                    className="text-gold-600 hover:text-gold-700 text-sm font-medium"
                  >
                    Edit Details
                  </button>
                </div>

                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Booking for</div>
                  <div className="font-medium">{formData.customerName}</div>
                  <div className="text-sm text-gray-500">{formData.customerEmail}</div>
                </div>

                <PaymentForm
                  amount={totalPrice}
                  onSuccess={handlePaymentSuccess}
                  onCancel={() => setStep('details')}
                />
              </div>
            )}

            {step === 'processing' && (
              <div className="bg-white rounded-xl p-12 shadow-sm text-center">
                <div className="animate-spin w-12 h-12 border-4 border-gold-600 border-t-transparent rounded-full mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Processing your booking...
                </h2>
                <p className="text-gray-600">
                  Please wait while we confirm your reservation.
                </p>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Order Summary
              </h3>

              <div className="flex items-center space-x-4 mb-6 pb-6 border-b">
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={activity.image}
                    alt={activity.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{activity.name}</h4>
                  <p className="text-sm text-gray-500">{activity.duration}</p>
                  <p className="text-sm text-gray-500">{activity.location}</p>
                </div>
              </div>

              {formData.date && (
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Date</span>
                  <span className="font-medium">
                    {new Date(formData.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Guests</span>
                <span className="font-medium">{formData.guests}</span>
              </div>

              <div className="flex justify-between text-sm mb-4">
                <span className="text-gray-600">
                  ${activity.price} x {formData.guests}{' '}
                  {formData.guests === 1 ? 'guest' : 'guests'}
                </span>
                <span className="font-medium">${totalPrice}</span>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-gray-900">Total</span>
                  <span className="text-lg font-bold text-gold-600">
                    ${totalPrice}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Includes all taxes and fees
                </p>
              </div>

              <div className="mt-6 pt-6 border-t">
                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <svg
                    className="w-5 h-5 text-green-500 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Free cancellation up to 24 hours
                </div>
                <div className="flex items-center text-sm text-gray-600 mb-2">
                  <svg
                    className="w-5 h-5 text-green-500 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Instant confirmation
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <svg
                    className="w-5 h-5 text-green-500 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  Secure payment
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="animate-spin w-8 h-8 border-4 border-gold-600 border-t-transparent rounded-full" />
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
