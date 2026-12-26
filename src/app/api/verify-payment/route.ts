import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

const EXPECTED_AMOUNT_PAISE = 5782; // ₹49.00 + 18% GST (₹8.82)
const EXPECTED_CURRENCY = 'INR';

interface VerifyPaymentBody {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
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

  try {
    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const payment = (await razorpay.payments.fetch(razorpay_payment_id)) as unknown as {
      order_id?: string | null;
      amount: number | string;
      currency?: string;
      status: string;
    };

    if (payment.order_id !== razorpay_order_id) {
      return NextResponse.json(
        { verified: false, error: 'Payment does not belong to the expected order.' },
        { status: 400 }
      );
    }

    if (Number(payment.amount) !== EXPECTED_AMOUNT_PAISE) {
      return NextResponse.json(
        { verified: false, error: 'Payment amount mismatch.' },
        { status: 400 }
      );
    }

    if ((payment.currency || '').toUpperCase() !== EXPECTED_CURRENCY) {
      return NextResponse.json(
        { verified: false, error: 'Payment currency mismatch.' },
        { status: 400 }
      );
    }

    if (payment.status !== 'captured' && payment.status !== 'authorized') {
      return NextResponse.json(
        { verified: false, error: `Payment status is ${payment.status}.` },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json(
      { verified: false, error: 'Unable to verify payment details with Razorpay.' },
      { status: 502 }
    );
  }

  return NextResponse.json({
    verified: true,
    order_id: razorpay_order_id,
    payment_id: razorpay_payment_id,
  });
}
