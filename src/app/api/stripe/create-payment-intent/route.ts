import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { bookingSchema } from '@/lib/validators/forms';
import { createServerSupabase } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bookingSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 422 });
    }

    const supabase = createServerSupabase();
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { studioId, bookingDate, startTime, endTime, totalPrice } = parsed.data;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalPrice * 100),
      currency: 'brl',
      automatic_payment_methods: { enabled: true },
      metadata: {
        studioId,
        userId: user.id,
        bookingDate,
        startTime,
        endTime
      }
    });

    const { error } = await supabase.from('bookings').insert({
      user_id: user.id,
      studio_id: studioId,
      booking_date: bookingDate,
      start_time: startTime,
      end_time: endTime,
      total_price: totalPrice,
      status: 'pending',
      payment_intent_id: paymentIntent.id
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ clientSecret: paymentIntent.client_secret, paymentIntentId: paymentIntent.id });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unexpected error' }, { status: 500 });
  }
}
