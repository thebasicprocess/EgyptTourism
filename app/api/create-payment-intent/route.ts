import { NextRequest, NextResponse } from 'next/server';

// Note: In production, you would use the Stripe SDK here
// import Stripe from 'stripe';
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
//   apiVersion: '2023-10-16',
// });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, currency = 'usd' } = body;

    if (!amount || amount < 1) {
      return NextResponse.json(
        { error: 'Invalid amount' },
        { status: 400 }
      );
    }

    // In production, create a real PaymentIntent with Stripe:
    // const paymentIntent = await stripe.paymentIntents.create({
    //   amount: Math.round(amount * 100), // Convert to cents
    //   currency,
    //   automatic_payment_methods: {
    //     enabled: true,
    //   },
    // });
    // return NextResponse.json({ clientSecret: paymentIntent.client_secret });

    // For demo purposes, return a mock client secret
    const mockClientSecret = `pi_demo_${Date.now()}_secret_${Math.random()
      .toString(36)
      .substr(2, 9)}`;

    return NextResponse.json({
      clientSecret: mockClientSecret,
      amount,
      currency,
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    return NextResponse.json(
      { error: 'Failed to create payment intent' },
      { status: 500 }
    );
  }
}
