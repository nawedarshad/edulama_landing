import type { Metadata } from 'next';
import LegalPageShell from '../../components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Terms and Conditions — EduLama',
  description: 'Terms and conditions for participating in EduLama live AI workshops and programs.',
};

export default function TermsPage() {
  return (
    <LegalPageShell title="Terms and Conditions" updatedAt="December 2026">
      <p>
        By accessing edulama.com or registering for any EduLama Private Limited workshop,
        you agree to these Terms and Conditions.
      </p>
      <h2 className="font-display text-lg font-bold text-slate-950">1. Workshop Access</h2>
      <p>
        Registration grants a single, non-transferable seat for the scheduled live session. Sharing
        private meeting links or redistributing proprietary prompt templates commercially without
        written permission is prohibited.
      </p>
      <h2 className="font-display text-lg font-bold text-slate-950">2. Pricing &amp; Taxes</h2>
      <p>
        All workshop fees (such as the ₹9 introductory registration) are subject to 18% GST as
        applicable under Indian tax regulations. Payments are one-time with no automatic recurring
        billing unless explicitly stated.
      </p>
      <h2 className="font-display text-lg font-bold text-slate-950">3. Governing Law</h2>
      <p>
        These terms are governed by the laws of India, with exclusive jurisdiction in the courts of
        Bengaluru, Karnataka. Support inquiries:{' '}
        <a href="mailto:contact@edulama.com" className="font-semibold text-[#06123D] underline">
          contact@edulama.com
        </a>
        .
      </p>
    </LegalPageShell>
  );
}
