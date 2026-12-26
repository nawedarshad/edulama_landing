'use client';

import { AlertTriangle, TrendingUp } from 'lucide-react';

interface NewsSignal {
  source: string;
  badge: string;
  headline: string;
  image: string;
}

const MARKET_SIGNALS: NewsSignal[] = [
  {
    source: 'Forbes',
    badge: '$300k/yr Potential',
    headline: 'AI Prompt & Workflow Skills Command Premium Pay',
    image: '/news/forbes-ai-salary.png',
  },
  {
    source: 'India Today',
    badge: 'Up to ₹7.4 Cr',
    headline: 'Global Tech Giants Are Aggressively Hiring AI Talent',
    image: '/news/indiatoday-netflix-ai.png',
  },
  {
    source: 'World Economic Forum',
    badge: '69M New Jobs',
    headline: '69 Million New Roles Projected Over the Next 5 Years',
    image: '/news/wef-69m-jobs.png',
  },
];

const DISRUPTION_SIGNALS: NewsSignal[] = [
  {
    source: 'India Today',
    badge: '2-Year Horizon',
    headline: 'Traditional Outsourcing & Routine Coding Are Compressing',
    image: '/news/indiatoday-stability-ai.png',
  },
  {
    source: 'CNBC TV18',
    badge: 'IT Industry Alert',
    headline: 'Analysts Flag Structural Disruption Across IT Services',
    image: '/news/cnbc-jpmorgan-it.png',
  },
  {
    source: 'Mint',
    badge: '90% Team Shift',
    headline: 'Lean AI-Powered Teams Replacing Manual Support Layers',
    image: '/news/mint-dukaan-ai.png',
  },
];

function NewsCard({
  item,
  tone,
}: {
  item: NewsSignal;
  tone: 'emerald' | 'amber';
}) {
  const badgeClass =
    tone === 'emerald'
      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
      : 'bg-amber-50 border-amber-200 text-amber-800';

  const hoverClass =
    tone === 'emerald' ? 'hover:border-[#06123D]/40' : 'hover:border-amber-500/50';

  return (
    <article
      className={`w-[84vw] max-w-[340px] shrink-0 snap-center md:w-auto md:max-w-none flex flex-col justify-between overflow-hidden rounded-sm border border-slate-200 bg-white shadow-xs transition ${hoverClass}`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-3.5 py-2.5">
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#06123D]">
          {item.source}
        </span>
        <span
          className={`rounded-sm border px-2 py-0.5 font-mono text-[10px] font-bold ${badgeClass}`}
        >
          {item.badge}
        </span>
      </div>

      <div className="bg-white">
        <img
          src={item.image}
          alt={`${item.source} — ${item.headline}`}
          className="block h-auto w-full"
          loading="lazy"
        />
      </div>

      <div className="border-t border-slate-100 bg-slate-50/50 px-3.5 py-3">
        <h3 className="font-display text-xs sm:text-sm font-bold text-[#030A21] leading-snug">
          {item.headline}
        </h3>
      </div>
    </article>
  );
}

export default function AiJobMarketPanel() {
  return (
    <section className="border-b border-slate-200 bg-white px-4 sm:px-8 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl space-y-10 sm:space-y-12">
        {/* Row 1: Rising AI Job Market */}
        <div>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#312E81]">
                <TrendingUp size={12} className="text-emerald-600" />
                <span>AI JOB MARKET SURGE</span>
              </div>
              <h2 className="mt-1 font-display text-xl sm:text-3xl font-extrabold tracking-tight text-[#030A21]">
                The AI Job Market Is Rising Faster Than Ever
              </h2>
            </div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-slate-500">
                Verified global hiring &amp; salary signals
              </p>
              <span className="md:hidden font-mono text-[10px] font-semibold uppercase tracking-wider text-[#312E81]">
                Swipe →
              </span>
            </div>
          </div>

          <div className="mt-5 flex overflow-x-auto snap-x snap-mandatory gap-3.5 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
            {MARKET_SIGNALS.map((item) => (
              <NewsCard key={item.source + item.badge} item={item} tone="emerald" />
            ))}
          </div>
        </div>

        {/* Row 2: The Other Side of the Shift */}
        <div className="border-t border-slate-200 pt-9 sm:pt-11">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-700">
                <AlertTriangle size={12} className="text-amber-600" />
                <span>THE OTHER SIDE OF THE SHIFT</span>
              </div>
              <h2 className="mt-1 font-display text-xl sm:text-3xl font-extrabold tracking-tight text-[#030A21]">
                What Happens When Manual Workflows Stand Still
              </h2>
            </div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-slate-500">
                Legacy &amp; un-automated roles are compressing
              </p>
              <span className="md:hidden font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700">
                Swipe →
              </span>
            </div>
          </div>

          <div className="mt-5 flex overflow-x-auto snap-x snap-mandatory gap-3.5 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
            {DISRUPTION_SIGNALS.map((item) => (
              <NewsCard key={item.source + item.badge} item={item} tone="amber" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
