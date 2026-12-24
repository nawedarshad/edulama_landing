import type { Metadata } from 'next';
import BsiaiWorkshopLanding from '../../components/BsiaiWorkshopLanding';

export const metadata: Metadata = {
  title: 'EduLama — Build Your Side Income Using AI | Live Workshop',
  description:
    'Learn how to use AI to build digital products, work faster, and explore freelancing. Live 90-minute practical workshop for ₹9 + GST.',
};

export default function BsiaiWorkshopPage() {
  return <BsiaiWorkshopLanding />;
}
