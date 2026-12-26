import type { Metadata } from 'next';
import CheckoutPageClient from '../../components/CheckoutPageClient';

export const metadata: Metadata = {
  title: 'Checkout — AI Income & Career Accelerator (₹49 + GST) | EduLama',
  description:
    'Complete your ₹49 + 18% GST (₹57.82) registration for the 90-minute EduLama AI Income & Career Accelerator live workshop.',
};

export default function CheckoutPage() {
  return <CheckoutPageClient />;
}
