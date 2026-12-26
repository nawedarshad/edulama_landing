'use client';

import Link from 'next/link';
import { ArrowRight, Play, Star } from 'lucide-react';

type StoryCard =
  | {
      type: 'metric';
      stat: string;
      statLabel: string;
      title: string;
      subtitle: string;
      before: string;
      now: string;
      badge: string;
    }
  | {
      type: 'video';
      thumbTitle: string;
      thumbSub: string;
      thumbBg: string;
      thumbImage?: string;
      href?: string;
      title: string;
      subtitle: string;
      before: string;
      now: string;
    }
  | {
      type: 'quote';
      quote: string;
      author: string;
      role: string;
    };

const COL_1: StoryCard[] = [
  {
    type: 'metric',
    stat: '15x',
    statLabel: 'Faster',
    title: 'Competitive Audit & GTM Deck',
    subtitle: 'Consulting Workflow · Claude + Gamma',
    before: '14 hrs manual research & slide formatting',
    now: '55 mins structured synthesis & client deck',
    badge: 'LIVE DEMO #1',
  },
  {
    type: 'quote',
    quote:
      '"Moving from random chat prompts to structured XML workflows completely changed how fast I ship client proposals and research briefs—without writing a single line of code."',
    author: 'Track 02 Blueprint',
    role: 'Applied Intelligence & Synthesis',
  },
  {
    type: 'video',
    thumbTitle: 'Idea to Live App in 25 Mins',
    thumbSub: 'BSIAI Live Practical Build',
    thumbBg: 'from-[#06123D] via-[#1E1B4B] to-[#312E81]',
    thumbImage: '/idea-to-app-thumb.jpg',
    href: '/checkout',
    title: 'No-Code Digital Product Build',
    subtitle: 'Product Creation · AI Builders',
    before: 'Weeks waiting on dev handoffs',
    now: 'Working prototype shipped in 1 session',
  },
];

const COL_2: StoryCard[] = [
  {
    type: 'video',
    thumbTitle: 'Autonomous Lead & CRM Flow',
    thumbSub: 'Make + Claude API + Slack',
    thumbBg: 'from-[#0F172A] via-[#1E1B4B] to-[#06123D]',
    thumbImage: '/automate-business-thumb.jpg',
    href: '/checkout',
    title: 'Inbound Lead Qualification',
    subtitle: 'Operations Track · Zero Coding',
    before: 'Manual WhatsApp & email follow-ups',
    now: 'Automated enrichment & 1-click approval',
  },
  {
    type: 'metric',
    stat: '85%',
    statLabel: 'Automated',
    title: 'Weekly Ops & KPI Reporting',
    subtitle: 'Business Support · Make + Sheets',
    before: '11 hrs/wk copying data across tools',
    now: 'Automated Monday 8 AM executive digest',
    badge: 'OPS SYSTEM',
  },
  {
    type: 'quote',
    quote:
      '"The focus on live execution—seeing the exact prompts, webhook triggers, and client handoff checklists—gives you repeatable systems instead of surface-level AI hype."',
    author: 'Track 01 Blueprint',
    role: 'Autonomous Workflows & No-Code Ops',
  },
];

const COL_3: StoryCard[] = [
  {
    type: 'video',
    thumbTitle: 'Full-Funnel Campaign Engine',
    thumbSub: '1 Brief → 12 Multi-Channel Assets',
    thumbBg: 'from-[#312E81] via-[#1E1B4B] to-[#040B29]',
    thumbImage: '/ai-content-ad-thumb.jpg',
    href: '/checkout',
    title: 'AI Content & Ad Creative System',
    subtitle: 'Growth Track · Claude + Canva AI',
    before: '9 hrs drafting & resizing per campaign',
    now: '40 mins with locked brand voice & QA',
  },
  {
    type: 'metric',
    stat: '12h → 45m',
    statLabel: 'Saved',
    title: 'Client Onboarding & Scope Docs',
    subtitle: 'Freelance Track · Notion + AI',
    before: 'Writing custom scopes from scratch',
    now: 'Call transcript to scoped proposal in mins',
    badge: 'CLIENT DELIVERY',
  },
  {
    type: 'quote',
    quote:
      '"Packaging AI skills into clear, fixed-scope deliverables for small businesses is the fastest way for non-technical operators to build real leverage."',
    author: 'Track 04 Blueprint',
    role: 'Service Packaging & Client Delivery',
  },
];

const ALL_MOBILE_CARDS: StoryCard[] = [
  COL_1[2], // Idea to Live App in 25 Mins (with thumbnail)
  COL_1[0],
  COL_2[0], // Autonomous Lead & CRM Flow (with thumbnail)
  COL_1[1],
  COL_3[0], // AI Content & Ad Creative System (with thumbnail)
  COL_2[1],
  COL_2[2],
  COL_3[1],
  COL_3[2],
];

function renderCard(card: StoryCard, idx: number) {
  if (card.type === 'metric') {
    return (
      <div
        key={`${card.title}-${idx}`}
        className="border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#06123D]/40 hover:shadow-md"
      >
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-4xl font-extrabold tracking-tight text-[#030A21]">
            {card.stat}
          </span>
          <span className="font-display text-sm font-semibold text-slate-600">
            {card.statLabel}
          </span>
        </div>

        <h3 className="mt-4 font-display text-base font-bold text-[#030A21]">{card.title}</h3>
        <p className="mt-0.5 text-xs text-slate-500">{card.subtitle}</p>

        <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs">
          <div className="text-slate-500">
            <span className="font-mono text-[10px] font-semibold uppercase text-slate-400">
              BEFORE:{' '}
            </span>
            {card.before}
          </div>
          <div className="font-medium text-slate-800">
            <span className="font-mono text-[10px] font-semibold uppercase text-[#06123D]">
              NOW:{' '}
            </span>
            {card.now}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="border border-[#030A21] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#030A21]">
            {card.badge}
          </span>
          <Link
            href="/bsiai"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#06123D] hover:underline"
          >
            <span>Explore more</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    );
  }

  if (card.type === 'video') {
    return (
      <Link
        key={`${card.title}-${idx}`}
        href={card.href || '/bsiai'}
        className="group block border border-slate-200 bg-white shadow-xs transition hover:border-[#06123D]/40 hover:shadow-md"
      >
        {card.thumbImage ? (
          <div className="relative aspect-video w-full overflow-hidden bg-[#06123D]">
            <img
              src={card.thumbImage}
              alt={card.thumbTitle}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-black/10 transition group-hover:bg-black/0" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#06123D] shadow-lg transition group-hover:scale-110">
                <Play size={16} fill="currentColor" className="ml-0.5" />
              </span>
            </div>
          </div>
        ) : (
          <div
            className={`relative flex h-44 flex-col justify-between bg-gradient-to-br ${card.thumbBg} p-5 text-white`}
          >
            <span className="w-fit rounded bg-white/15 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-100">
              LIVE WALKTHROUGH
            </span>

            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#06123D] shadow-lg transition group-hover:scale-110">
                <Play size={16} fill="currentColor" className="ml-0.5" />
              </span>
            </div>

            <div>
              <div className="font-display text-base font-bold leading-snug">{card.thumbTitle}</div>
              <div className="text-[11px] text-indigo-200">{card.thumbSub}</div>
            </div>
          </div>
        )}

        <div className="p-5">
          <h3 className="font-display text-base font-bold text-[#030A21]">{card.title}</h3>
          <p className="mt-0.5 text-xs text-slate-500">{card.subtitle}</p>
          <div className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-xs">
            <div className="text-slate-500">
              <span className="font-mono text-[10px] font-semibold uppercase text-slate-400">
                BEFORE:{' '}
              </span>
              {card.before}
            </div>
            <div className="font-medium text-slate-800">
              <span className="font-mono text-[10px] font-semibold uppercase text-[#06123D]">
                NOW:{' '}
              </span>
              {card.now}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <div
      key={`${card.author}-${idx}`}
      className="border border-slate-200 bg-white p-6 shadow-xs transition hover:border-[#06123D]/40 hover:shadow-md"
    >
      <p className="text-sm leading-relaxed text-slate-700">{card.quote}</p>
      <div className="mt-4 flex items-center gap-1 text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} fill="currentColor" />
        ))}
      </div>
      <div className="mt-4 border-t border-slate-100 pt-3">
        <div className="font-display text-sm font-bold text-[#030A21]">{card.author}</div>
        <div className="text-xs text-slate-500">{card.role}</div>
      </div>
    </div>
  );
}

export default function AnimatedStoriesMasonry() {
  return (
    <section className="border-b border-slate-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#312E81]">
            WORKFLOW STORIES
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#030A21] sm:text-4xl">
            Real AI-era workflow moves, not generic hype.
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Numbers tell part of the story. These are the execution shifts behind them.
          </p>
        </div>

        {/* Mobile: Single column containing all 3 columns' cards; Desktop: 3-Column Masonry */}
        <div
          className="relative mt-12 grid h-[640px] grid-cols-1 gap-5 overflow-hidden md:grid-cols-3"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)',
          }}
        >
          {/* Mobile-only combined column */}
          <div className="masonry-col overflow-hidden md:hidden">
            <div className="animate-vertical-up-mobile flex flex-col gap-5 pb-5">
              {[...ALL_MOBILE_CARDS, ...ALL_MOBILE_CARDS].map((card, i) => renderCard(card, i))}
            </div>
          </div>

          {/* Desktop 3 columns */}
          <div className="masonry-col hidden overflow-hidden md:block">
            <div className="animate-vertical-up flex flex-col gap-5 pb-5">
              {[...COL_1, ...COL_1].map((card, i) => renderCard(card, i))}
            </div>
          </div>

          <div className="masonry-col hidden overflow-hidden md:block">
            <div className="animate-vertical-down flex flex-col gap-5 pb-5">
              {[...COL_2, ...COL_2].map((card, i) => renderCard(card, i))}
            </div>
          </div>

          <div className="masonry-col hidden overflow-hidden md:block">
            <div className="animate-vertical-up-slow flex flex-col gap-5 pb-5">
              {[...COL_3, ...COL_3].map((card, i) => renderCard(card, i))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
