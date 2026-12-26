import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

const WORKSHOP_PRICING: Record<string, { amountPaise: number; currency: string }> = {
  bsiai: { amountPaise: 5782, currency: 'INR' }, // ₹49.00 + 18% GST (₹8.82)
};

interface CreateOrderBody {
  workshopSlug?: string;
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

  const slug = (body.workshopSlug || 'bsiai').trim().toLowerCase();
  const pricing = WORKSHOP_PRICING[slug];
  if (!pricing) {
    return NextResponse.json({ error: `Unknown workshop: ${slug}` }, { status: 400 });
  }

  const receipt = `edu_${slug}_${Date.now()}_${crypto.randomUUID().slice(0, 8)}`;

  try {
    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const order = await razorpay.orders.create({
      amount: pricing.amountPaise,
      currency: pricing.currency,
      receipt,
      notes: {
        ...(body.notes || {}),
        workshop_slug: slug,
        server_amount_paise: String(pricing.amountPaise),
      },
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
