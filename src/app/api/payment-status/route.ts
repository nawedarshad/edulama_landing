import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

const EXPECTED_AMOUNT_PAISE = 5782; // ₹49.00 + 18% GST (₹8.82)
const EXPECTED_CURRENCY = 'INR';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get('orderId')?.trim();

  if (!orderId) {
    return NextResponse.json({ error: 'Missing orderId query parameter.' }, { status: 400 });
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return NextResponse.json(
      { error: 'Razorpay credentials are not configured on the server.' },
      { status: 500 }
    );
  }

  try {
    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const [order, paymentsList] = await Promise.all([
      razorpay.orders.fetch(orderId) as Promise<{
        id: string;
        receipt?: string;
        amount: number | string;
        currency?: string;
        status: string;
      }>,
      razorpay.orders.fetchPayments(orderId) as Promise<{
        items?: Array<{
          id: string;
          amount: number | string;
          currency?: string;
          status: string;
          method?: string;
          created_at?: number;
        }>;
      }>,
    ]);

    const items = paymentsList.items || [];
    const captured = items.find(
      (p) =>
        p.status === 'captured' &&
        Number(p.amount) === EXPECTED_AMOUNT_PAISE &&
        (p.currency || '').toUpperCase() === EXPECTED_CURRENCY
    );

    if (captured) {
      return NextResponse.json({
        verified: true,
        status: 'PAID',
        registrationId: `EDU-${orderId.replace(/^order_/, '').slice(0, 8).toUpperCase()}`,
        orderId: order.id,
        paymentId: captured.id,
        receipt: order.receipt || `rcpt_${orderId}`,
        amountPaise: Number(captured.amount),
        currency: (captured.currency || 'INR').toUpperCase(),
        paidAt: captured.created_at
          ? new Date(captured.created_at * 1000).toISOString()
          : new Date().toISOString(),
        paymentMethod: captured.method || null,
      });
    }

    const failedOnly = items.length > 0 && items.every((p) => p.status === 'failed');
    return NextResponse.json({
      verified: false,
      status: failedOnly ? 'FAILED' : 'CREATED',
      orderId: order.id,
      receipt: order.receipt || null,
      amountPaise: Number(order.amount),
      currency: (order.currency || 'INR').toUpperCase(),
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to fetch order status from Razorpay.' },
      { status: 502 }
    );
  }
}
