import type { Metadata } from 'next';
import LegalPageShell from '../../components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Privacy Policy — EduLama',
  description: 'How EduLama Private Limited collects, uses, and protects your information.',
};

export default function PrivacyPage() {
  return (
    <LegalPageShell title="Privacy Policy" updatedAt="December 2026">
      <p>
        EduLama Private Limited (&ldquo;EduLama&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;)
        respects your privacy and is committed to protecting the personal information you share with
        us when registering for workshops or using our website.
      </p>
      <h2 className="font-display text-lg font-bold text-slate-950">1. Information We Collect</h2>
      <p>
        When you register for a live workshop, we collect your full name, email address, WhatsApp /
        mobile number, professional background, and optional GSTIN billing details. Card and UPI
        payment credentials are processed directly by Razorpay and are never stored on EduLama
        servers.
      </p>
      <h2 className="font-display text-lg font-bold text-slate-950">2. How We Use Information</h2>
      <p>
        We use your contact information strictly to deliver workshop joining links, session
        reminders, participation certificates, GST tax invoices, and requested customer support.
      </p>
      <h2 className="font-display text-lg font-bold text-slate-950">3. Data Security &amp; Contact</h2>
      <p>
        All registration and payment records are encrypted in transit (HTTPS/TLS) and stored in
        access-controlled databases. To request data deletion or updates, email{' '}
        <a href="mailto:contact@edulama.com" className="font-semibold text-[#06123D] underline">
          contact@edulama.com
        </a>
        .
      </p>
    </LegalPageShell>
  );
}
