import type { Metadata } from 'next';
import CheckoutPageClient from '../../components/CheckoutPageClient';

export const metadata: Metadata = {
  title: 'Checkout — EduLama Live AI Workshop (₹9 + GST)',
  description:
    'Complete your one-time ₹9 + 18% GST (₹10.62 total) registration for the 90-minute EduLama Live AI & Freelancing Workshop.',
};

export default function CheckoutPage() {
  return <CheckoutPageClient />;
}
