import { NextRequest, NextResponse } from 'next/server';
import { createBooking, getAllBookings, updateBookingStatus } from '@/lib/bookings';

export async function GET() {
  try {
    const bookings = getAllBookings();
    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch bookings' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      activityId,
      activityName,
      customerName,
      customerEmail,
      customerPhone,
      date,
      guests,
      totalPrice,
      paymentIntentId,
      notes,
    } = body;

    // Validate required fields
    if (
      !activityId ||
      !activityName ||
      !customerName ||
      !customerEmail ||
      !customerPhone ||
      !date ||
      !guests ||
      !totalPrice
    ) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const booking = createBooking({
      activityId,
      activityName,
      customerName,
      customerEmail,
      customerPhone,
      date,
      guests,
      totalPrice,
      status: 'confirmed',
      paymentStatus: 'paid',
      paymentIntentId,
      notes,
    });

    return NextResponse.json(booking, { status: 201 });
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const booking = updateBookingStatus(id, status);

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(booking);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update booking' },
      { status: 500 }
    );
  }
}
