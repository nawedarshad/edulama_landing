import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

interface CreateOrderBody {
  amount?: number;
  currency?: string;
  receipt?: string;
  notes?: Record<string, string>;
}

export async function POST(request: Request) {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return NextResponse.json(
      { error: 'Razorpay credentials are not configured on the server.' },
      { status: 500 }
    );
  }

  let body: CreateOrderBody;
  try {
    body = (await request.json()) as CreateOrderBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const amount = Math.round(Number(body.amount));
  const currency = (body.currency || 'INR').toUpperCase();
  const receipt = body.receipt || `rcpt_${Date.now()}`;

  if (!Number.isFinite(amount) || amount < 100) {
    return NextResponse.json(
      { error: 'Amount must be at least 100 paise (₹1.00).' },
      { status: 400 }
    );
  }

  try {
    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const order = await razorpay.orders.create({
      amount,
      currency,
      receipt,
      notes: body.notes,
    });

    return NextResponse.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (err: unknown) {
    const razorpayErr = err as { statusCode?: number; error?: { description?: string } };
    const statusCode = razorpayErr?.statusCode;

    if (statusCode === 401) {
      return NextResponse.json(
        { error: 'Razorpay authentication failed. Check API key credentials.' },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        error:
          razorpayErr?.error?.description ||
          'Failed to create Razorpay order. Please try again.',
      },
      { status: 500 }
    );
  }
}
