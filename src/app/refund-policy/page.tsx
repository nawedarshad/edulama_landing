import type { Metadata } from 'next';
import LegalPageShell from '../../components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy — EduLama',
  description: 'EduLama workshop refund, rescheduling, and cancellation policy.',
};

export default function RefundPolicyPage() {
  return (
    <LegalPageShell title="Refund & Cancellation Policy" updatedAt="December 2026">
      <p>
        EduLama Private Limited maintains a transparent, learner-first refund and batch
        transfer policy for all live workshops.
      </p>
      <h2 className="font-display text-lg font-bold text-slate-950">
        1. Full Refund or Free Batch Transfer
      </h2>
      <p>
        You are eligible for a 100% refund or a free transfer to the next live batch if: (a)
        EduLama reschedules or cancels a live session, (b) you experience a verified technical issue
        preventing you from joining, or (c) you request a cancellation at least 24 hours before the
        scheduled workshop start time.
      </p>
      <h2 className="font-display text-lg font-bold text-slate-950">2. Processing Timeline</h2>
      <p>
        Approved refunds are initiated within 48 hours and credited back to the original payment
        method (UPI, Card, or NetBanking) within 5–7 business days via Razorpay.
      </p>
      <h2 className="font-display text-lg font-bold text-slate-950">3. How to Request</h2>
      <p>
        Email your Razorpay Payment ID or registered email address to{' '}
        <a href="mailto:contact@edulama.com" className="font-semibold text-[#06123D] underline">
          contact@edulama.com
        </a>{' '}
        or call +91 80 4568 2190.
      </p>
    </LegalPageShell>
  );
}
