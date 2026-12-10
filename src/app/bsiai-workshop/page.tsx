import type { Metadata } from 'next';
import EduLamaLanding from '../../components/EduLamaLanding';

export const metadata: Metadata = {
  title: 'EduLama — Earn Money Using AI & Freelancing Workshop | ₹9 Registration',
  description:
    'Join the 90-minute live AI Freelancing & Automation Workshop for ₹9 + GST. Learn practical AI tools, build client-ready deliverables, and explore side-income opportunities.',
};

export default function BsiaiWorkshopPage() {
  return <EduLamaLanding />;
}
