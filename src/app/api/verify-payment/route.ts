import crypto from 'node:crypto';
import { NextResponse } from 'next/server';

interface VerifyPaymentBody {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
}

export async function POST(request: Request) {
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keySecret) {
    return NextResponse.json(
      { error: 'Razorpay secret key is not configured on the server.' },
      { status: 500 }
    );
  }

  let body: VerifyPaymentBody;
  try {
    body = (await request.json()) as VerifyPaymentBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return NextResponse.json(
      {
        verified: false,
        error: 'Missing required fields: razorpay_order_id, razorpay_payment_id, razorpay_signature.',
      },
      { status: 400 }
    );
  }

  const generatedSignature = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  const expectedBuf = Buffer.from(generatedSignature, 'utf8');
  const receivedBuf = Buffer.from(razorpay_signature, 'utf8');

  const signaturesMatch =
    expectedBuf.length === receivedBuf.length &&
    crypto.timingSafeEqual(expectedBuf, receivedBuf);

  if (!signaturesMatch) {
    return NextResponse.json(
      { verified: false, error: 'Payment signature verification failed.' },
      { status: 400 }
    );
  }

  return NextResponse.json({
    verified: true,
    order_id: razorpay_order_id,
    payment_id: razorpay_payment_id,
  });
}
