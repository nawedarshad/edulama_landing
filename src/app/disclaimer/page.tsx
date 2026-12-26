import type { Metadata } from 'next';
import LegalPageShell from '../../components/LegalPageShell';

export const metadata: Metadata = {
  title: 'Educational & Earnings Disclaimer — EduLama',
  description: 'Important educational disclaimer for EduLama AI and freelancing workshops.',
};

export default function DisclaimerPage() {
  return (
    <LegalPageShell title="Educational & Earnings Disclaimer" updatedAt="December 2026">
      <p>
        EduLama Private Limited provides practical, skill-based education in AI tools,
        no-code workflow automation, and digital product execution.
      </p>
      <h2 className="font-display text-lg font-bold text-slate-950">
        No Income or Job Guarantees
      </h2>
      <p>
        We do not guarantee jobs, freelance clients, or specific financial returns. Any workflow
        examples, market rate ranges, or alumni career stories shared on our platform represent
        individual outcomes and market context—not a promise of earnings. Your results depend on
        your own effort, skill mastery, execution quality, and market demand.
      </p>
      <h2 className="font-display text-lg font-bold text-slate-950">Third-Party Tools</h2>
      <p>
        Workshops demonstrate third-party AI and automation software (such as Claude, ChatGPT, Make,
        Gamma, and Razorpay). Availability and pricing of third-party tools are governed by their
        respective providers.
      </p>
    </LegalPageShell>
  );
}
