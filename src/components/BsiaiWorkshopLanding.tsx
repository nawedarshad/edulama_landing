'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Globe,
  GraduationCap,
  Laptop,
  Lock,
  Minus,
  Rocket,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserCheck,
  Video,
} from 'lucide-react';
import {
  AnimatedMenuButton,
  AnimatedMobileDrawer,
  useMobileMenu,
} from './AnimatedMobileNav';
import AiJobMarketPanel from './AiJobMarketPanel';
import TrackExplorer from './home/TrackExplorer';
import SiteFooter from './SiteFooter';
import { trackEvent } from '../utils/analytics';

const BSIAI_NAV_LINKS = [
  { label: 'Programs', href: '/bsiai' },
  { label: 'Success Stories', href: '/#stories' },
  { label: 'Trainer', href: '#about' },
  { label: 'FAQ', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
];

interface ExecutionStep {
  num: string;
  title: string;
  tag: string;
  desc: string;
  tools: string[];
  outcome: string;
}

interface DemoCard {
  code: string;
  title: string;
  desc: string;
  pipeline: string;
  details: string[];
  darkPipeline?: boolean;
}

interface AudienceItem {
  title: string;
  desc: string;
  useCase: string;
  icon: typeof GraduationCap;
  iconWrapClass: string;
}

interface FaqItem {
  q: string;
  a: string;
  defaultOpen?: boolean;
}

const EXECUTION_STEPS: ExecutionStep[] = [
  {
    num: '01',
    title: 'Understand AI tools & pick the right stack',
    tag: 'FOUNDATIONS · 15 MIN',
    desc: 'Stop jumping between 50 random AI apps. Learn how modern reasoning models, research assistants, and workflow builders actually fit together—and which 4 tools cover 90% of real-world work.',
    tools: ['Claude', 'ChatGPT', 'Perplexity'],
    outcome: 'Clear mental model of which tool to use for writing, coding, research, and ops.',
  },
  {
    num: '02',
    title: 'Work faster with structured workflows',
    tag: 'PRODUCTIVITY · 20 MIN',
    desc: 'Move beyond one-line prompts. Build repeatable prompt frameworks for competitor audits, client briefs, content systems, and automated follow-ups that cut multi-hour tasks down to minutes.',
    tools: ['Make', 'Notion AI', 'Sheets'],
    outcome: 'Reusable prompt & automation templates you can apply immediately at work.',
  },
  {
    num: '03',
    title: 'Build digital products without heavy coding',
    tag: 'LIVE BUILD · 25 MIN',
    desc: 'Watch a complete digital product—landing page, interactive intake form, and automated client onboarding flow—built live from a plain-English specification.',
    tools: ['AI Builders', 'Gamma', 'Webhooks'],
    outcome: 'See how non-programmers turn raw concepts into working, deployable prototypes.',
  },
  {
    num: '04',
    title: 'Freelance with AI & deliver client projects',
    tag: 'FREELANCING · 15 MIN',
    desc: 'Learn which AI-assisted services small businesses and founders actually pay for—from pitch decks and lead research to no-code automations—plus how to build a lean proof-of-work portfolio.',
    tools: ['Pitch Decks', 'Case Studies', 'Outreach'],
    outcome: 'Service packaging checklist, realistic pricing bands, and ethical client outreach.',
  },
  {
    num: '05',
    title: 'Monetization paths & your 30-day roadmap',
    tag: 'NEXT STEPS · 15 MIN',
    desc: 'Explore practical ways to combine AI with your current profession or freelance on weekends, with a structured 30-day practice plan so you keep compounding after the session.',
    tools: ['30-Day Plan', 'Portfolio', 'Practice'],
    outcome: 'A concrete weekly execution plan tailored for beginners and working professionals.',
  },
];

const DEMO_CARDS: DemoCard[] = [
  {
    code: '01 / AI WORKFLOW',
    title: 'Real prompt-to-output workflows',
    desc: 'Watch how a messy 10-page client brief is synthesized into a structured strategy doc, competitor table, and action plan in under 8 minutes.',
    pipeline: 'Prompt → Research → Structured Output',
    details: [
      'Role-based system prompting with zero fluff',
      'Fact-checked research using live sources',
      'Formatted export ready for client review',
    ],
    darkPipeline: true,
  },
  {
    code: '02 / IDEA TO PRODUCT',
    title: 'Idea to working digital product',
    desc: 'See a concept move from plain-English requirements to a clean interface layout, interactive calculator/form, and live deployable prototype.',
    pipeline: 'Concept → UI Layout → Live Build',
    details: [
      'Component structure from a single spec',
      'Responsive desktop + mobile layout checks',
      'Connecting forms to automated emails',
    ],
  },
  {
    code: '03 / CLIENT DELIVERY',
    title: 'Structured freelance execution',
    desc: 'Understand how independent operators scope a project, build the first draft with AI, refine it with human judgment, and hand it off professionally.',
    pipeline: 'Brief → AI Build → Client Handoff',
    details: [
      'Clear milestone & scope documentation',
      'Fast iteration cycles with client feedback',
      'Turning finished work into portfolio proof',
    ],
  },
];

const AUDIENCE_ITEMS: AudienceItem[] = [
  {
    title: 'Students & Recent Graduates',
    desc: 'Develop practical AI and product-building skills beyond traditional textbook academics.',
    useCase: 'Build real portfolio projects, automate research, and start offering freelance services early.',
    icon: GraduationCap,
    iconWrapClass: 'bg-light-primary-container text-light-primary border border-blue-200',
  },
  {
    title: 'Working Professionals',
    desc: 'Apply modern AI workflows to stand out in your current role and reclaim hours every week.',
    useCase: 'Automate reporting, presentations, and documentation—and build a parallel skillset.',
    icon: Briefcase,
    iconWrapClass: 'bg-trust-emerald-soft text-trust-emerald border border-emerald-200',
  },
  {
    title: 'Aspiring Freelancers',
    desc: 'Understand AI-assisted service delivery for Indian and global clients.',
    useCase: 'Package high-demand deliverables like pitch decks, content systems, and no-code workflows.',
    icon: Laptop,
    iconWrapClass: 'bg-indigo-50 text-subtle-violet border border-indigo-200',
  },
  {
    title: 'Aspiring Entrepreneurs & Founders',
    desc: 'Explore how to turn ideas into digital products and lean operations without a large tech team.',
    useCase: 'Launch MVPs faster, automate lead intake, and test ideas before heavy spending.',
    icon: Rocket,
    iconWrapClass: 'bg-warm-amber-soft text-warm-amber border border-amber-200',
  },
];

const FAQS: FaqItem[] = [
  {
    q: 'Is this suitable for complete beginners?',
    a: 'Yes. Everything is explained from the ground up with practical examples. You do not need prior experience with AI tools, prompting, or software development to follow along.',
    defaultOpen: true,
  },
  {
    q: 'Do I need coding experience?',
    a: 'No advanced coding experience is needed to start. We focus on natural-language prompting, no-code automation platforms, and AI-assisted product builders designed for non-programmers.',
  },
  {
    q: 'Is a laptop needed to attend?',
    a: 'You can watch the live session comfortably from a smartphone, though having a laptop is helpful when practising workflows and building your own projects right after the workshop.',
  },
  {
    q: 'Is this a live workshop or pre-recorded?',
    a: 'It is a live, instructor-led 90-minute workshop with real-time demonstrations and interactive Q&A.',
  },
  {
    q: 'What exactly will I learn in 90 minutes?',
    a: 'You will cover five structured parts: understanding modern AI tools, faster research and content workflows, a live digital product build, freelancing & client delivery concepts, and a 30-day practice roadmap.',
  },
  {
    q: 'Will it cover freelancing and client acquisition?',
    a: 'Yes. Module 04 walks through real AI-assisted freelance services, how to identify client bottlenecks, how to build proof-of-work projects, and how to pitch ethically without spam.',
  },
  {
    q: 'Is ₹9 the full payment?',
    a: 'Yes, ₹9 is a one-time registration payment for access to the live workshop, with no hidden charges or recurring subscription.',
  },
  {
    q: 'How do I get the workshop joining link?',
    a: 'Immediately after completing your ₹9 registration, your joining link, calendar invite, and batch reminders are sent to your registered email and WhatsApp.',
  },
  {
    q: 'Are there live practical demos?',
    a: 'Yes. Live demonstrations of real AI prompts, digital product creation, and client workflow delivery are the core of the session—not slide theory.',
  },
  {
    q: 'Is income or a job guaranteed?',
    a: 'No. This workshop provides structured learning, practical demonstrations, and clear direction on how to apply AI skills—it does not guarantee income, freelance clients, or employment. Your results depend on your own practice and execution.',
  },
];

function getNextSundayInfo() {
  const now = new Date();
  const daysUntilSunday = (7 - now.getDay()) % 7 || 7;
  const nextSunday = new Date(now);
  nextSunday.setDate(now.getDate() + daysUntilSunday);

  const dateStr = nextSunday.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  const deadlineDate = new Date(nextSunday);
  deadlineDate.setDate(nextSunday.getDate() - 1);
  const deadlineStr = deadlineDate.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  return {
    batchLabel: `${dateStr} · 7:30 PM IST`,
    fullSchedule: `${dateStr} · 7:30 PM IST · 90 Mins · Live in English`,
    deadlineLabel: `${deadlineStr}, 11:59 PM IST`,
  };
}

export default function BsiaiWorkshopLanding() {
  const mobileNav = useMobileMenu();
  const fallback = getNextSundayInfo();
  const [batchDateLabel, setBatchDateLabel] = useState('Upcoming Batch');
  const [batchTimeLabel, setBatchTimeLabel] = useState('7:30 PM IST');
  const [durationLabel, setDurationLabel] = useState('90 Mins');
  const [languageLabel, setLanguageLabel] = useState('English');
  const [deadlineLabel, setDeadlineLabel] = useState(fallback.deadlineLabel);

  const batchLabel = `${batchDateLabel} · ${batchTimeLabel}`;
  const fullSchedule = `${batchDateLabel} · ${batchTimeLabel} · ${durationLabel} · Live in ${languageLabel}`;

  useEffect(() => {
    trackEvent('PageView');

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, '');
    if (!backendUrl) return;

    fetch(`${backendUrl}/cms/public/bsiai`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            workshop?: {
              batchDateLabel?: string;
              batchTimeLabel?: string;
              durationLabel?: string;
              language?: string;
              deadlineLabel?: string;
            } | null;
          } | null
        ) => {
          const w = data?.workshop;
          if (!w) return;
          if (w.batchDateLabel) setBatchDateLabel(w.batchDateLabel);
          if (w.batchTimeLabel) setBatchTimeLabel(w.batchTimeLabel);
          if (w.durationLabel) setDurationLabel(w.durationLabel);
          if (w.language) setLanguageLabel(w.language);
          if (w.deadlineLabel) setDeadlineLabel(w.deadlineLabel);
        }
      )
      .catch(() => {
        // Keep fallback if backend is offline
      });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased pb-24 md:pb-0">
      {/* 1. SLIM STICKY NAV (Same as Homepage) */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 md:h-16 max-w-7xl items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center shrink-0" aria-label="EduLama Home">
            <img
              src="/edulama-logo.png"
              alt="EduLama"
              className="h-6 md:h-7 w-auto object-contain"
            />
          </Link>

          <nav
            className="hidden items-center gap-6 text-sm font-medium text-slate-600 lg:flex"
            aria-label="Primary navigation"
          >
            {BSIAI_NAV_LINKS.map((item) =>
              item.href.startsWith('/') ? (
                <Link key={item.label} href={item.href} className="transition hover:text-[#06123D]">
                  {item.label}
                </Link>
              ) : (
                <a key={item.label} href={item.href} className="transition hover:text-[#06123D]">
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/checkout"
              onClick={() => trackEvent('InitiateCheckout', { value: 49, currency: 'INR', source: 'navbar' })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#06123D] px-3.5 py-2 md:px-4 md:py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#040B29]"
            >
              <span>Register Now</span>
              <ArrowRight size={13} />
            </Link>

            <AnimatedMenuButton isOpen={mobileNav.isOpen} onClick={mobileNav.toggle} />
          </div>
        </div>

        <AnimatedMobileDrawer
          isOpen={mobileNav.isOpen}
          onClose={mobileNav.close}
          links={BSIAI_NAV_LINKS}
          ctaHref="/checkout"
          ctaLabel="Register Now · ₹49 + GST"
          onCtaClick={() =>
            trackEvent('InitiateCheckout', { value: 49, currency: 'INR', source: 'mobile_nav' })
          }
          variant="indigo"
        />
      </header>

      <main className="flex-1">
        {/* 2. PROFESSIONAL MINIMALISTIC HERO */}
        <section className="relative overflow-hidden bg-white text-slate-900 px-4 sm:px-8 pt-0 pb-10 md:py-24 border-b border-slate-200">
          <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14 items-center">
            {/* LEFT COLUMN (Below visual on mobile, Left on desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col items-start text-left">
              <h1 className="font-display text-[28px] leading-[1.12] tracking-[-0.03em] sm:text-5xl lg:text-[54px] font-extrabold text-[#030A21] text-balance">
                AI will not replace you.
                <br />
                <span className="text-[#312E81]">
                  A person using AI will.
                </span>
              </h1>

              <p className="mt-3.5 sm:mt-5 max-w-xl font-body text-sm sm:text-lg leading-relaxed text-slate-600">
                <span className="text-[#030A21] font-semibold">
                  Build side-income with AI, complete your IT work instantly, become top 1% Excel
                  user and automation expert
                </span>{' '}
                and save your job and hours of time on a daily basis.
              </p>

              {/* Minimal 2x2 Checklist on all screens */}
              <div className="mt-4 sm:mt-6 grid w-full max-w-lg grid-cols-2 gap-x-3 sm:gap-x-6 gap-y-2 sm:gap-y-2.5 text-xs sm:text-sm text-slate-700">
                {[
                  '90-min live practical workshop',
                  'Build a digital product live',
                  'AI freelance & client roadmap',
                  'Prompt & workflow starter pack',
                ].map((pt) => (
                  <div key={pt} className="flex items-start sm:items-center gap-1.5 sm:gap-2">
                    <CheckCircle2
                      size={14}
                      className="mt-0.5 sm:mt-0 text-emerald-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{pt}</span>
                  </div>
                ))}
              </div>

              {/* Primary & Secondary Pill CTAs */}
              <div className="mt-6 sm:mt-8 flex w-full sm:w-auto flex-col sm:flex-row items-center gap-3">
                <Link
                  href="/checkout"
                  onClick={() =>
                    trackEvent('InitiateCheckout', { value: 49, currency: 'INR', source: 'hero' })
                  }
                  className="w-full sm:w-auto inline-flex h-12 sm:h-13 items-center justify-center gap-2 rounded-full bg-[#06123D] px-7 text-sm font-semibold text-white shadow-lg transition hover:bg-[#040B29] active:scale-[0.98]"
                >
                  <span>Reserve My Seat — ₹49 + GST</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href="#who-for"
                  className="hidden sm:inline-flex w-full sm:w-auto h-13 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-800 transition hover:border-[#06123D]"
                >
                  <span>Who Is This For</span>
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN (Full-bleed top visual on mobile, Framed on desktop) */}
            <div className="order-1 lg:order-2 lg:col-span-6 -mx-4 sm:-mx-8 lg:mx-0">
              <div className="overflow-hidden lg:rounded-2xl lg:border lg:border-slate-200 lg:bg-slate-50 lg:p-2.5 lg:shadow-[0_24px_60px_-15px_rgba(6,18,61,0.18)]">
                <Link
                  href="/checkout"
                  className="group relative block aspect-video w-full overflow-hidden lg:rounded-xl bg-[#06123D]"
                >
                  <img
                    src="/bsiai-hero.jpg"
                    alt="Boost Your Career & Income Using AI in 90 Minutes — EduLama Live Workshop"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                  />
                </Link>

                {/* Minimal 3-Cell Schedule Bar */}
                <div className="grid grid-cols-3 divide-x divide-slate-200 border-b border-slate-200 bg-slate-50/70 py-2.5 text-center lg:mt-2 lg:rounded-xl lg:border lg:bg-white">
                  <div className="px-2">
                    <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400">
                      Date
                    </div>
                    <div className="mt-0.5 text-[11px] sm:text-xs font-bold text-[#030A21]">
                      {batchDateLabel}
                    </div>
                  </div>
                  <div className="px-2">
                    <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400">
                      Time
                    </div>
                    <div className="mt-0.5 text-[11px] sm:text-xs font-bold text-[#030A21]">
                      {batchTimeLabel}
                    </div>
                  </div>
                  <div className="px-2">
                    <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-slate-400">
                      Registration
                    </div>
                    <div className="mt-0.5 text-[11px] sm:text-xs font-bold text-[#312E81]">
                      ₹49 + GST
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2.1 FEATURED IN — MOBILE GRID + DESKTOP MARQUEE */}
        <section className="border-b border-slate-200 bg-white py-5 sm:py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-3.5 sm:space-y-3">
            <div className="text-center font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400">
              FEATURED IN
            </div>

            {/* Mobile: Clean centered wrap grid (all 7 logos visible, zero clipping) */}
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 py-1 md:hidden">
              {[
                { name: 'The Hindu', src: '/press/the-hindu.png' },
                { name: 'ThePrint', src: '/press/the-print.png' },
                { name: 'Moneycontrol', src: '/press/moneycontrol.png' },
                { name: 'ET CIO.com', src: '/press/et-cio.png' },
                { name: 'YourStory', src: '/press/yourstory.png' },
                { name: 'ET Insights', src: '/press/et-insights.png' },
                { name: 'Forbes India', src: '/press/forbes-india.png' },
              ].map((pub) => (
                <img
                  key={pub.name}
                  src={pub.src}
                  alt={pub.name}
                  className="h-5 w-auto object-contain"
                  loading="lazy"
                />
              ))}
            </div>

            {/* Desktop: Smooth Horizontal Marquee */}
            <div className="relative hidden overflow-hidden bg-white py-1 md:block">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />
              <div className="animate-marquee items-center !gap-16">
                {[
                  ...[
                    { name: 'The Hindu', src: '/press/the-hindu.png' },
                    { name: 'ThePrint', src: '/press/the-print.png' },
                    { name: 'Moneycontrol', src: '/press/moneycontrol.png' },
                    { name: 'ET CIO.com', src: '/press/et-cio.png' },
                    { name: 'YourStory', src: '/press/yourstory.png' },
                    { name: 'ET Insights', src: '/press/et-insights.png' },
                    { name: 'Forbes India', src: '/press/forbes-india.png' },
                  ],
                  ...[
                    { name: 'The Hindu', src: '/press/the-hindu.png' },
                    { name: 'ThePrint', src: '/press/the-print.png' },
                    { name: 'Moneycontrol', src: '/press/moneycontrol.png' },
                    { name: 'ET CIO.com', src: '/press/et-cio.png' },
                    { name: 'YourStory', src: '/press/yourstory.png' },
                    { name: 'ET Insights', src: '/press/et-insights.png' },
                    { name: 'Forbes India', src: '/press/forbes-india.png' },
                  ],
                ].map((pub, idx) => (
                  <img
                    key={`${pub.name}-${idx}`}
                    src={pub.src}
                    alt={pub.name}
                    className="h-7 w-auto shrink-0 object-contain"
                    loading="lazy"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2.2 WHO IS THIS FOR? — PRIMARY BRAND COLOR SECTION */}
        <section
          id="who-for"
          className="border-b border-white/10 bg-[#06123D] px-4 sm:px-8 py-10 sm:py-20 text-white"
        >
          <div className="mx-auto max-w-7xl space-y-6 sm:space-y-10">
            <div className="max-w-2xl space-y-1.5 sm:space-y-2">
              <div className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-indigo-200/80">
                BUILT FOR ACTION-TAKERS
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Who is this for?
              </h2>
              <p className="text-xs sm:text-base text-indigo-100/75 leading-relaxed">
                Designed for ambitious learners who want practical AI execution—not theory.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {AUDIENCE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="flex h-full flex-row items-start gap-3.5 sm:gap-0 sm:flex-col bg-white p-4 sm:p-8 text-[#030A21]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#F4F5FA] sm:h-auto sm:w-auto sm:rounded-none sm:bg-transparent">
                      <Icon
                        size={20}
                        strokeWidth={1.6}
                        className="text-[#06123D] sm:h-6 sm:w-6"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-display text-base sm:mt-8 sm:text-lg font-bold text-[#030A21] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 sm:mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.desc} {item.useCase}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2.3 PHASE-BY-PHASE EXECUTION ROADMAP */}
        <section className="border-b border-slate-200 bg-white py-10 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <div className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-widest text-[#06123D]">
                STRUCTURED ROADMAP
              </div>
              <h2 className="mt-1.5 sm:mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Phase-by-Phase Execution Roadmap.
              </h2>
              <p className="mt-2 sm:mt-3 text-xs sm:text-base leading-relaxed text-slate-600">
                Follow each execution phase from foundational automation to client delivery.
              </p>
            </div>

            <div className="mt-7 sm:mt-12">
              <TrackExplorer />
            </div>
          </div>
        </section>

        {/* 2.4 WHY JOIN THIS WORKSHOP? — PRIMARY BG */}
        <section className="border-b border-white/10 bg-[#06123D] px-4 sm:px-8 py-12 sm:py-20 text-white">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <div className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-200/80">
                TANGIBLE WORKSHOP OUTCOMES
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                Why Join This Workshop?
              </h2>
              <p className="mt-2.5 text-xs sm:text-base text-indigo-100/75">
                Six practical AI capabilities and measurable output results you can apply from day
                one.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  metric: '24/7 FREE',
                  title: 'Create your AI employee that works 24/7 — for free.',
                  result: 'Automate daily tasks, outreach, and follow-ups around the clock without manual effort.',
                },
                {
                  metric: 'UNDER 30 MINS',
                  title: 'Complete deep research & client reports within half an hour.',
                  result: 'Cut 6-hour research and drafting sprints down to 25 minutes with structured AI prompts.',
                },
                {
                  metric: '60 SECONDS',
                  title: 'Create any kind of presentation deck within a minute.',
                  result: 'Generate client-ready pitch decks and executive slides on demand in under a minute.',
                },
                {
                  metric: '0 CODING',
                  title: 'Learn to code & build apps using AI with zero technical knowledge.',
                  result: 'Turn plain-English ideas into working web prototypes and deployable digital products.',
                },
                {
                  metric: 'TOP 1% EXCEL',
                  title: 'Use all Excel formulas with AI without remembering a single one.',
                  result: 'Generate instant formulas, clean messy spreadsheets, and build automated dashboards.',
                },
                {
                  metric: 'CAREER GROWTH',
                  title: 'Master AI-powered LinkedIn workflows that accelerate your career.',
                  result: 'Build a higher-converting profile, attract inbound leads, and boost recruiter reach.',
                },
              ].map((item) => (
                <article
                  key={item.metric}
                  className="flex h-full flex-col bg-white p-6 sm:p-8 text-[#030A21]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <CheckCircle2
                      size={22}
                      strokeWidth={1.7}
                      className="text-[#06123D] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-lg font-bold text-[#030A21] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {item.result}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 2.45 ABOUT TRAINER — MINIMALISTIC EDITORIAL PROFILE (Above Ticket CTA) */}
        <section id="about" className="border-b border-slate-200 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="grid items-center gap-8 sm:gap-12 md:grid-cols-12">
              {/* Clean Studio Portrait (Zero overlay clutter) */}
              <div className="md:col-span-5">
                <div className="aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-md">
                  <img
                    src="/mentor-rohan.jpg"
                    alt="Kirti Patel — Bachelors in Artificial Intelligence"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Minimal Editorial Bio */}
              <div className="md:col-span-7 space-y-5">
                <div>
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#312E81]">
                    LEAD MENTOR
                  </div>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#030A21]">
                    Kirti Patel
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base font-medium text-[#312E81]">
                    Bachelors in Artificial Intelligence · Applied AI Systems Architect
                  </p>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                  With formal academic training in Artificial Intelligence and years of hands-on
                  product delivery, Kirti builds production AI workflows and autonomous systems.
                  Every EduLama session skips slide theory in favor of transparent, step-by-step
                  live execution.
                </p>

                <div className="grid grid-cols-2 gap-6 border-t border-slate-200 pt-5">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      DEGREE
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#030A21]">
                      Bachelors in Artificial Intelligence
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      FOCUS
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#030A21]">
                      Live End-to-End Execution
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2.5 CONVERSION & PRESS CREDIBILITY BAND */}
        <section className="bg-[#06123D] px-5 sm:px-8 py-14 sm:py-16 text-white border-b border-white/10">
          <div className="mx-auto max-w-6xl space-y-10">
            {/* Big Headline Before CTA Card */}
            <div className="text-center space-y-2.5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-300">
                #1 RATED PROGRAM IN THE WORLD
              </div>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-4xl font-extrabold tracking-tight text-white">
                Accelerate Your Career at Less Than the Price of a Coffee
              </h2>
            </div>

            {/* Real Physical VIP Event / Boarding-Pass Ticket */}
            <div className="relative mx-auto max-w-5xl drop-shadow-[0_28px_60px_rgba(0,0,0,0.55)]">
              <div className="relative grid md:grid-cols-12 rounded-sm bg-white text-[#06123D] overflow-hidden">
                {/* Top & Bottom Semi-Circle Tear Cutouts (Desktop 7/12 seam) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden md:block absolute left-[58.3333%] -top-4 -translate-x-1/2 z-30 h-8 w-8 rounded-full bg-[#06123D]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden md:block absolute left-[58.3333%] -bottom-4 -translate-x-1/2 z-30 h-8 w-8 rounded-full bg-[#06123D]"
                />

                {/* Left & Right Outer Edge Ticket Corner Punches */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -left-3 top-1/2 -translate-y-1/2 z-30 h-6 w-6 rounded-full bg-[#06123D]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute -right-3 top-1/2 -translate-y-1/2 z-30 h-6 w-6 rounded-full bg-[#06123D]"
                />

                {/* LEFT: Main Ticket Body (Deep Navy Editorial Ticket Face) */}
                <div className="relative md:col-span-7 bg-[#09184D] text-white p-6 sm:p-8 flex flex-col justify-between gap-5 border-b-2 md:border-b-0 md:border-r-2 border-dashed border-slate-300/40">
                  {/* Mobile Tear Cutouts */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none md:hidden absolute -left-4 -bottom-4 z-30 h-8 w-8 rounded-full bg-[#06123D]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none md:hidden absolute -right-4 -bottom-4 z-30 h-8 w-8 rounded-full bg-[#06123D]"
                  />

                  {/* Ticket Top Boarding-Pass Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded-[2px] bg-amber-300 px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#06123D]">
                        ADMIT ONE
                      </span>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-200">
                        EDULAMA · VIP PASS
                      </span>
                    </div>
                    <span className="font-mono text-[10px] tracking-widest text-emerald-300">
                      NO. EDU-90M-2026
                    </span>
                  </div>

                  {/* Ticket Headline & Bonus Value */}
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-300">
                      BONUSES WORTH RS. 10,500 · FREE BEFORE MIDNIGHT
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                      Become a super working professional now!
                    </h3>
                  </div>

                  {/* Ticket Metadata Cells (Date / Time / Bonus) */}
                  <div className="grid grid-cols-2 gap-2 rounded-sm border border-white/15 bg-white/[0.05] p-3 font-mono">
                    <div>
                      <div className="text-[9px] uppercase text-indigo-200/70">DATE</div>
                      <div className="mt-0.5 text-[11px] font-bold text-white truncate">
                        {batchDateLabel}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] uppercase text-indigo-200/70">TIME</div>
                      <div className="mt-0.5 text-[11px] font-bold text-white truncate">
                        {batchTimeLabel}
                      </div>
                    </div>
                  </div>

                  {/* Included Bonus Items */}
                  <div className="space-y-1.5 text-xs">
                    {[
                      { name: 'AI Prompt & Automation Vault', val: 'Rs. 4,500' },
                      { name: 'No-Code Product Build Templates', val: 'Rs. 3,500' },
                      { name: 'Freelance & Client Pitch Kit', val: 'Rs. 2,500' },
                    ].map((b) => (
                      <div key={b.name} className="flex items-center justify-between text-indigo-100">
                        <span className="flex items-center gap-2">
                          <CheckCircle2 size={13} className="text-emerald-400 shrink-0" />
                          <span>{b.name}</span>
                        </span>
                        <span className="font-mono text-[11px] text-indigo-200/70 line-through">
                          {b.val}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* RIGHT: Tear-Off White Ticket Stub */}
                <div className="relative md:col-span-5 bg-[#FAFAFA] text-[#06123D] p-6 sm:p-8 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                        ENTRY STUB · {durationLabel}
                      </span>
                      <span className="rounded-[2px] bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-extrabold text-emerald-800">
                        95% OFF
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-2.5">
                      <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#030A21]">
                        ₹49
                      </span>
                      <span className="font-mono text-xs font-bold text-slate-600">+ GST</span>
                      <span className="font-mono text-sm text-slate-400 line-through">₹929</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-500">
                      Valid for 1 live seat + Rs. 10,500 bonus pack
                    </p>
                  </div>

                  <div className="space-y-4">
                    <Link
                      href="/checkout"
                      onClick={() =>
                        trackEvent('InitiateCheckout', {
                          value: 49,
                          currency: 'INR',
                          source: 'bonus_band',
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-2 rounded-sm bg-[#06123D] px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#040B29] active:scale-[0.99]"
                    >
                      <span>Only Rs. 49 + GST · Reserve Now</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>

                    {/* Realistic Ticket Barcode */}
                    <div className="border-t border-dashed border-slate-300 pt-3">
                      <div className="flex h-8 w-full items-stretch justify-between gap-[2px] opacity-85" aria-hidden="true">
                        {[
                          3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2, 2,
                          1, 3, 1, 2, 1, 3, 2, 1,
                        ].map((w, i) => (
                          <span
                            key={i}
                            className="bg-[#06123D]"
                            style={{ width: `${w * 1.8}px` }}
                          />
                        ))}
                      </div>
                      <div className="mt-1 flex items-center justify-between font-mono text-[9px] font-semibold tracking-[0.22em] text-slate-500">
                        <span>EDU-BSIAI</span>
                        <span>VERIFIED PASS</span>
                        <span>₹49+GST</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2.7 WAITING HAS A COST — EDITORIAL COMPARISON (Above News) */}
        <section className="border-b border-slate-200 bg-white px-4 sm:px-8 py-10 sm:py-16">
          <div className="mx-auto max-w-6xl space-y-6 sm:space-y-8">
            <div className="flex flex-col gap-1.5 sm:gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#312E81]">
                  THE DECISION
                </div>
                <h2 className="mt-1 sm:mt-1.5 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#030A21]">
                  Waiting has a cost.
                </h2>
              </div>
              <p className="max-w-md text-xs sm:text-sm text-slate-500">
                Compare staying in passive trial-and-error versus spending 90 focused minutes
                building real AI workflows.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12 items-stretch">
              {/* Left on Desktop, Second on Mobile: Start later */}
              <article className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between rounded-md border border-slate-200 bg-slate-50/80 p-4 sm:p-8">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 sm:pb-4">
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-600">
                      Start later
                    </h3>
                    <span className="font-mono text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      STATUS QUO
                    </span>
                  </div>

                  <ul className="mt-3.5 sm:mt-5 space-y-2.5 sm:space-y-3.5 text-xs sm:text-sm text-slate-600">
                    {[
                      'Still guessing which of the 1,000+ AI tools actually matter',
                      'Watching short reels with no structured hands-on practice',
                      'No real digital product or workflow artifact to show clients',
                      'Falling behind peers who already automate weekly tasks',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 sm:gap-2.5">
                        <Minus size={15} className="mt-0.5 shrink-0 text-slate-400 sm:h-4 sm:w-4" aria-hidden="true" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              {/* Right on Desktop, First on Mobile: Start now (Primary #06123D Card) */}
              <article className="order-1 lg:order-2 lg:col-span-7 flex flex-col justify-between rounded-md bg-[#06123D] p-5 sm:p-8 text-white shadow-lg">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3 sm:pb-4">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      Start now
                    </h3>
                    <span className="rounded-sm border border-emerald-400/25 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                      RECOMMENDED PATH
                    </span>
                  </div>

                  <ul className="mt-4 sm:mt-5 space-y-2.5 sm:space-y-3.5 text-xs sm:text-sm text-indigo-100/90">
                    {[
                      'Guided 90-minute first step with a focused 4-tool stack',
                      'Live demonstrations building real workflows & products',
                      'Understand how freelance services & client projects are packaged',
                      'A clear 30-day roadmap of exactly what to practise next',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 sm:gap-2.5">
                        <CheckCircle2
                          size={15}
                          className="mt-0.5 shrink-0 text-emerald-400 sm:h-4 sm:w-4"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 sm:mt-6 flex flex-col gap-2.5 sm:gap-3 border-t border-white/10 pt-4 sm:pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="font-mono text-[11px] sm:text-xs text-indigo-200/80">
                    ₹49 + GST · Instant Seat Confirmation
                  </div>
                  <Link
                    href="/checkout"
                    onClick={() => trackEvent('InitiateCheckout', { value: 49, currency: 'INR', source: 'waiting_cost' })}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-white px-5 font-display text-sm font-bold text-[#06123D] shadow-sm transition hover:bg-slate-100"
                  >
                    <span>Reserve Your Seat · ₹49 + GST</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 2.75 FREE VERIFIED CERTIFICATE SECTION */}
        <section className="border-b border-slate-200 bg-slate-50 px-4 sm:px-8 py-10 sm:py-16">
          <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            {/* Left Copy (Below certificate on mobile, Left on desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-5 space-y-4 sm:space-y-5">
              <div>
                <div className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#312E81]">
                  FREE VERIFIED CREDENTIAL
                </div>
                <h2 className="mt-1 sm:mt-1.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#030A21]">
                  Get a Free Certificate of Completion
                </h2>
                <p className="mt-2 sm:mt-2.5 text-xs sm:text-base text-slate-600 leading-relaxed">
                  Complete the 90-minute live AI Income &amp; Career Accelerator and unlock an
                  official EduLama certificate to showcase on your LinkedIn and resume.
                </p>
              </div>

              <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm text-slate-700">
                {[
                  'Included free with your ₹49 + GST workshop registration',
                  'Signed by Mohammad Nawed Arshad — Director, EduLama',
                  'Shareable on LinkedIn, portfolios, and job applications',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 sm:gap-2.5">
                    <CheckCircle2
                      size={15}
                      className="mt-0.5 shrink-0 text-emerald-600 sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div>
                <Link
                  href="/checkout"
                  onClick={() =>
                    trackEvent('InitiateCheckout', {
                      value: 49,
                      currency: 'INR',
                      source: 'certificate_section',
                    })
                  }
                  className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#06123D] px-6 font-display text-sm font-bold text-white shadow-sm transition hover:bg-[#040B29]"
                >
                  <span>Reserve Seat &amp; Claim Certificate</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right Certificate Preview (Top on mobile, Right on desktop) */}
            <div className="order-1 lg:order-2 lg:col-span-7">
              <div className="rounded-md border border-slate-200 bg-white p-2 sm:p-4 shadow-lg sm:shadow-xl">
                <div className="relative flex overflow-hidden border-2 border-[#06123D]/20 bg-white">
                  {/* Main Certificate Body */}
                  <div className="flex-1 px-4 py-5 sm:px-8 sm:py-8">
                    <div className="flex items-center justify-between gap-2">
                      <img
                        src="/edulama-logo.png"
                        alt="EduLama"
                        className="h-5 sm:h-7 w-auto object-contain"
                      />
                      <span className="sm:hidden rounded-full border border-dashed border-[#06123D]/30 bg-[#F4F5FA] px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-700">
                        Verified
                      </span>
                    </div>

                    <div className="mt-4 sm:mt-5 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#030A21]">
                      Certificate
                    </div>
                    <div className="mt-0.5 sm:mt-1 text-[11px] sm:text-sm text-slate-500">
                      of Completion Awarded to
                    </div>
                    <div className="mt-1 sm:mt-1.5 font-display text-lg sm:text-2xl font-extrabold text-[#312E81]">
                      Your Name
                    </div>

                    <p className="mt-2.5 sm:mt-3 text-[11px] sm:text-xs leading-relaxed text-slate-600">
                      on successful completion of the{' '}
                      <span className="font-semibold text-[#030A21]">
                        AI Income &amp; Career Accelerator
                      </span>{' '}
                      workshop. Holder of this certificate can:
                    </p>

                    <ul className="mt-2 sm:mt-2.5 space-y-1 sm:space-y-1.5 text-[11px] sm:text-xs text-slate-700 list-disc pl-4">
                      <li>Create presentations &amp; reports using AI in minutes</li>
                      <li>Analyse data &amp; automate Excel workflows with AI</li>
                      <li>Build &amp; deploy no-code AI products and workflows</li>
                    </ul>

                    {/* Signature */}
                    <div className="mt-4 sm:mt-6 inline-block">
                      <svg
                        viewBox="0 0 180 42"
                        className="h-7 sm:h-9 w-28 sm:w-36 text-[#06123D]"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M8 31 C18 10, 26 8, 28 28 C30 14, 42 10, 44 27 C48 20, 56 18, 62 24 C70 29, 82 14, 94 22 C104 28, 120 18, 138 22 C152 24, 164 20, 174 18"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M22 36 C60 32, 118 30, 168 33"
                          stroke="currentColor"
                          strokeWidth="1.1"
                          strokeLinecap="round"
                          opacity="0.55"
                        />
                      </svg>
                      <div className="border-t border-slate-300 pt-1 sm:pt-1.5 pr-4">
                        <div className="font-display text-[11px] sm:text-xs font-bold text-[#030A21]">
                          Mohammad Nawed Arshad
                        </div>
                        <div className="text-[10px] sm:text-[11px] text-slate-500">
                          Director, EduLama
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Vertical Ribbon */}
                  <div className="hidden sm:flex w-36 shrink-0 flex-col items-center justify-between border-l border-[#06123D]/10 bg-[#F4F5FA] px-3.5 py-6 text-center">
                    <div className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#06123D] leading-snug">
                      AI INCOME &amp; CAREER
                      <br />
                      WORKSHOP
                    </div>

                    <div className="flex flex-col items-center justify-center rounded-full border-2 border-dashed border-[#06123D]/30 bg-white h-24 w-24 p-2 shadow-xs">
                      <img
                        src="/edulama-logo.png"
                        alt="EduLama Verified"
                        className="h-4 w-auto object-contain"
                      />
                      <span className="mt-1.5 font-mono text-[9px] font-semibold uppercase tracking-widest text-emerald-700">
                        Verified
                      </span>
                    </div>

                    <div className="w-full text-left">
                      <div className="font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-500">
                        Issued on:
                      </div>
                      <div className="mt-1.5 border-b border-slate-300" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2.8 AI JOB MARKET RISING PANEL */}
        <AiJobMarketPanel />

        {/* 10. FAQ ACCORDION */}
        <section id="faqs" className="px-gutter-md md:px-gutter-xl py-section-sm md:py-section-xl">
          <div className="max-w-3xl mx-auto flex flex-col gap-gutter-lg md:gap-gutter-xl">
            <h2 className="font-display text-[28px] leading-[33px] sm:text-headline-lg font-extrabold text-light-on-surface md:text-center">
              Frequently asked questions
            </h2>

            <div className="divide-y divide-light-outline-variant rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
              {FAQS.map((faq) => (
                <details key={faq.q} className="group" open={faq.defaultOpen}>
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-md md:p-gutter-lg cursor-pointer list-none select-none">
                    <span className="font-display text-title-md text-light-on-surface">{faq.q}</span>
                    <ChevronDown
                      size={20}
                      className="text-light-on-surface-variant shrink-0 transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)] group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="px-gutter-md pb-gutter-md md:px-gutter-lg md:pb-gutter-lg">
                    <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                      {faq.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 11. MINIMALISTIC CLOSING CTA */}
        <section className="border-t border-white/10 bg-[#06123D] px-4 sm:px-8 py-10 sm:py-14 text-white">
          <div className="mx-auto max-w-5xl flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2 text-left">

              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
AI won't wait.              </h2>

              <p className="text-xs sm:text-sm text-indigo-100/75">
                Registration closes {deadlineLabel} · Instant seat confirmation.
              </p>
            </div>

            <Link
              href="/checkout"
              onClick={() =>
                trackEvent('InitiateCheckout', { value: 49, currency: 'INR', source: 'closing' })
              }
              className="inline-flex h-11 w-full sm:w-auto shrink-0 items-center justify-center gap-2 bg-white px-6 font-display text-sm font-bold text-[#06123D] shadow-sm transition hover:bg-slate-100"
            >
              <span>Reserve Your Seat · ₹49 + GST</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      {/* 12. FOOTER (Same as Homepage) */}
      <SiteFooter />

      {/* STICKY MOBILE BOTTOM BAR */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-light-surface/95 backdrop-blur-md border-t border-light-outline-variant px-gutter-md py-gutter-sm">
        <Link
          href="/checkout"
          onClick={() => trackEvent('InitiateCheckout', { value: 49, currency: 'INR', source: 'sticky_mobile' })}
          className="w-full h-14 inline-flex items-center justify-center gap-gutter-sm rounded bg-[#06123D] text-white font-semibold text-label-lg shadow-lg tabular-nums"
        >
          <span>Reserve My Seat — ₹49 + GST</span>
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
