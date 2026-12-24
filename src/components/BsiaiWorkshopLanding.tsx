'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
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
import { trackEvent } from '../utils/analytics';

interface NewsClipping {
  id: string;
  date: string;
  tag: string;
  tagClass: string;
  borderClass: string;
  headline: string;
  summary: string;
  source: string;
  url: string;
  rotateClass: string;
}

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

const NEWS_CLIPPINGS: NewsClipping[] = [
  {
    id: 'source-1',
    date: 'Dec 2026',
    tag: 'DISRUPTION',
    tagClass: 'bg-red-50 text-warning-red border border-red-200',
    borderClass: 'border-t-warning-red',
    headline: 'India tech layoffs: 18,000+ roles restructured or impacted in 2026',
    summary:
      'Enterprise automation and AI-assisted delivery are compressing entry-level and repetitive roles across IT services. Figures are indicative from public industry trackers.',
    source: 'BusinessToday',
    url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025?cid=482',
    rotateClass: 'lg:-rotate-1',
  },
  {
    id: 'source-2',
    date: 'Dec 2026',
    tag: 'SKILL GAP',
    tagClass: 'bg-warm-amber-soft text-warm-amber-text border border-amber-200',
    borderClass: 'border-t-warm-amber',
    headline: "Only about 16% of India's IT workforce holds applied AI execution skills",
    summary:
      'While most professionals use basic chat prompts, fewer than 1 in 6 can connect AI into real product, research, or client-delivery workflows.',
    source: 'Deccan Herald',
    url: 'https://www.ilo.org/sites/default/files/2025-05/Research%20brief_FINAL_15May2025_21.05.25_1.pdf#page=1',
    rotateClass: 'lg:rotate-1',
  },
  {
    id: 'source-3',
    date: 'Aug 2026',
    tag: 'HIRING GROWTH',
    tagClass: 'bg-trust-emerald-soft text-trust-emerald-text border border-emerald-200',
    borderClass: 'border-t-trust-emerald',
    headline: 'Report: India saw more AI-skilled hires than AI-linked job reductions',
    summary:
      'New opportunities are expanding rapidly for professionals who combine domain context with practical AI workflows, automation, and product execution.',
    source: 'BusinessToday · Nomura Research',
    url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2177440&lang=1&reg=1',
    rotateClass: 'lg:-rotate-1',
  },
];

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
  const { batchLabel, fullSchedule, deadlineLabel } = getNextSundayInfo();

  useEffect(() => {
    trackEvent('PageView');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased pb-24 md:pb-0">
      {/* 1. SLIM STICKY NAV */}
      <header className="sticky top-0 z-50 w-full bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl h-14 md:h-16 flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
          <a href="#" className="inline-flex items-center gap-gutter-sm">
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="7" fill="#111318" />
              <path
                d="M8 9.5H20M8 14H16.5M8 18.5H20"
                stroke="#FAFAF8"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="19.5" cy="14" r="2" fill="#365CFF" />
            </svg>
            <span className="font-headline text-title-md md:text-title-lg text-light-on-surface">
              EduLama
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
            <a
              href="#learn"
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-150"
            >
              Curriculum
            </a>
            <a
              href="#demos"
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-150"
            >
              Live Demos
            </a>
            <a
              href="#who-for"
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-150"
            >
              Who it&apos;s for
            </a>
            <a
              href="#faqs"
              className="font-body text-body-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-150"
            >
              FAQs
            </a>
          </nav>

          <div className="flex items-center gap-gutter-sm">
            <a
              href="#faqs"
              className="md:hidden font-body text-body-sm text-light-on-surface-variant px-gutter-xs"
            >
              FAQs
            </a>
            <Link
              href="/checkout"
              onClick={() => trackEvent('InitiateCheckout', { value: 9, currency: 'INR', source: 'navbar' })}
              className="inline-flex items-center justify-center px-gutter-md md:px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-body-sm md:text-label-lg transition-transform duration-150 ease-out active:scale-95 tabular-nums"
            >
              <span className="md:hidden">Reserve — ₹9</span>
              <span className="hidden md:inline">Reserve My Seat — ₹9</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* 2. DARK HERO */}
        <section className="relative overflow-hidden bg-dark-surface text-dark-on-surface px-gutter-md md:px-gutter-xl py-gutter-xl md:py-section-lg border-b border-dark-outline-variant">
          <div
            className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[520px] rounded-full opacity-20 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(54,92,255,0.65) 0%, rgba(16,185,129,0.28) 60%, transparent 100%)',
            }}
          />
          <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-warning-red text-on-warning-red font-label text-label-sm uppercase shadow-sm">
                LIVE AI WORKSHOP • {batchLabel}
              </span>

              <h1 className="font-display text-[32px] leading-[42px] tracking-[-0.8px] sm:text-display-lg font-extrabold text-dark-on-surface text-balance">
                AI will not replace you.
                <br />
                A{' '}
                <span className="underline decoration-warning-red decoration-2 md:decoration-4 underline-offset-4 md:underline-offset-8 text-blue-200">
                  person using AI
                </span>{' '}
                will.
              </h1>

              <p className="font-body text-body-md md:text-body-lg text-dark-on-surface-variant text-pretty max-w-prose">
                Learn how to use AI to{' '}
                <span className="text-dark-on-surface font-medium">
                  build digital products, work faster, and explore freelancing
                </span>
                —with live demonstrations and zero advanced coding needed to start.
              </p>

              {/* Micro Key Takeaways */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm w-full">
                {[
                  '90-min live practical workshop',
                  'Build a digital product live on screen',
                  'AI freelance & client delivery roadmap',
                  'Includes prompt & workflow starter pack',
                ].map((pt) => (
                  <div
                    key={pt}
                    className="flex items-center gap-gutter-sm text-dark-on-surface/90 text-body-sm"
                  >
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" aria-hidden="true" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-start gap-gutter-sm w-full sm:max-w-sm">
                <a
                  href="#offer"
                  onClick={() => trackEvent('InitiateCheckout', { value: 9, currency: 'INR', source: 'hero' })}
                  className="w-full h-14 inline-flex items-center justify-center gap-gutter-sm px-gutter-xl rounded bg-gradient-to-r from-electric-blue to-subtle-violet text-dark-on-primary font-label text-label-lg transition-transform duration-150 ease-out hover:brightness-110 active:scale-95 tabular-nums shadow-[0_12px_30px_-8px_rgba(54,92,255,0.6)]"
                >
                  <span>Reserve My Seat — ₹9</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
                <p className="w-full text-center sm:text-left font-body text-body-sm text-dark-on-surface-variant tabular-nums flex items-center justify-center sm:justify-start gap-2">
                  <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                  <span>Live • Practical • Beginner-friendly • One-time ₹9</span>
                </p>
              </div>
            </div>

            {/* Right: Rich AI Workspace Mockup (Prompt Panel + Product Preview + Client Project Board) */}
            <div className="lg:col-span-6">
              <div className="rounded-xl bg-dark-surface-container border border-dark-outline-variant p-gutter-md md:p-gutter-lg shadow-2xl flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between pb-gutter-sm border-b border-dark-outline-variant">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                      edulama-ai-workspace
                    </span>
                  </div>
                  <span className="px-gutter-sm py-0.5 rounded-full bg-dark-primary-container text-dark-on-primary-container font-mono text-mono-sm">
                    Live Session Preview
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md">
                  <div className="sm:col-span-7 flex flex-col gap-gutter-md">
                    {/* Prompt Panel */}
                    <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                          01 / PROMPT PANEL
                        </span>
                        <Sparkles size={14} className="text-dark-primary" aria-hidden="true" />
                      </div>
                      <p className="font-mono text-mono-sm text-dark-on-surface leading-relaxed">
                        &ldquo;Generate a client-ready SaaS onboarding portal with automated lead
                        qualification and instant email handoff.&rdquo;
                      </p>
                    </div>

                    {/* Product Preview */}
                    <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-xs">
                        <span className="font-label text-label-sm text-light-on-surface">
                          PRODUCT PREVIEW
                        </span>
                        <span className="font-mono text-mono-sm text-light-primary">
                          Deployed · 18 mins
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-gutter-sm">
                        <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-gutter-xs flex flex-col gap-1">
                          <span className="font-mono text-[11px] text-light-on-surface-variant">
                            Hero UI
                          </span>
                          <span className="font-label text-[11px] text-light-on-surface">
                            Ready
                          </span>
                        </div>
                        <div className="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-gutter-xs flex flex-col gap-1">
                          <span className="font-mono text-[11px] text-light-on-surface-variant">
                            Intake Form
                          </span>
                          <span className="font-label text-[11px] text-light-on-surface">
                            Synced
                          </span>
                        </div>
                        <div className="rounded-sm bg-light-primary-container border border-light-outline-variant p-gutter-xs flex flex-col gap-1">
                          <span className="font-mono text-[11px] text-light-on-primary-container">
                            Workflow
                          </span>
                          <span className="font-label text-[11px] text-light-primary">
                            Active
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Client Project Board */}
                  <div className="sm:col-span-5 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-mono text-mono-sm text-dark-on-surface-variant">
                        PROJECT BOARD
                      </span>
                      <span className="font-title text-title-md text-dark-on-surface">
                        Client Delivery
                      </span>
                    </div>
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center justify-between p-gutter-sm rounded-sm bg-dark-surface-container border border-dark-outline-variant font-body text-body-sm text-dark-on-surface">
                        <span>1. Scope Brief</span>
                        <CheckCircle2 size={14} className="text-emerald-400" aria-hidden="true" />
                      </div>
                      <div className="flex items-center justify-between p-gutter-sm rounded-sm bg-dark-surface-container border border-dark-outline-variant font-body text-body-sm text-dark-on-surface">
                        <span>2. AI Prototype</span>
                        <CheckCircle2 size={14} className="text-emerald-400" aria-hidden="true" />
                      </div>
                      <div className="flex items-center justify-between p-gutter-sm rounded-sm bg-dark-primary-container border border-dark-primary font-body text-body-sm text-dark-on-primary-container">
                        <span>3. Final Handoff</span>
                        <ArrowRight size={14} className="text-dark-on-primary-container" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. THE SHIFT IS ALREADY IN THE NEWS (3 Torn-Edge Clippings) */}
        <section className="px-gutter-md md:px-gutter-xl py-section-sm md:py-section-xl border-b border-light-outline-variant">
          <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg md:gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-warning-red">
                MARKET REALITY
              </span>
              <h2 className="font-headline text-[28px] leading-[33px] sm:text-headline-lg font-extrabold text-light-on-surface text-balance">
                The shift is already in the news.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
              {NEWS_CLIPPINGS.map((clip) => (
                <article
                  key={clip.id}
                  className={`h-full p-gutter-lg lg:p-gutter-xl rounded-sm bg-light-surface-container-lowest border border-light-outline-variant border-t-4 ${clip.borderClass} shadow-sm flex flex-col justify-between gap-gutter-md ${clip.rotateClass}`}
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span
                        className={`px-2 py-0.5 rounded font-mono text-[11px] font-semibold ${clip.tagClass}`}
                      >
                        {clip.tag}
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {clip.date}
                      </span>
                    </div>
                    <h3 className="font-news-serif text-serif-headline text-light-on-surface">
                      {clip.headline}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {clip.summary}
                    </p>
                  </div>
                  <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-2">
                    <span className="font-body text-body-sm text-light-on-surface">
                      Source: {clip.source}
                    </span>
                    <a
                      href={clip.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-label text-body-sm text-light-primary underline underline-offset-2 shrink-0"
                    >
                      <span>Read source</span>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <p className="font-body text-body-md md:text-body-lg text-light-on-surface text-center font-medium">
              A workshop cannot protect any job. It can show you where to start and how to build
              real leverage.
            </p>
          </div>
        </section>

        {/* 4. WAITING HAS A COST */}
        <section className="px-gutter-md md:px-gutter-xl py-section-sm md:py-section-xl bg-light-surface-container-low border-b border-light-outline-variant">
          <div className="max-w-5xl mx-auto flex flex-col gap-gutter-lg md:gap-gutter-xl">
            <div className="text-center flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-primary">
                THE DECISION
              </span>
              <h2 className="font-headline text-[28px] leading-[33px] sm:text-headline-lg font-extrabold text-light-on-surface">
                Waiting has a cost.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
              <article className="h-full p-gutter-lg md:p-gutter-xl rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
                <h3 className="font-title text-title-lg text-light-on-surface-variant">
                  Start later
                </h3>
                <ul className="flex flex-col gap-gutter-md text-light-on-surface-variant">
                  {[
                    'Still guessing which of the 1,000+ AI tools actually matter',
                    'Watching short reels with no structured hands-on practice',
                    'No real digital product or workflow artifact to show clients',
                    'Falling behind peers who already automate weekly tasks',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-gutter-sm">
                      <Minus size={17} className="mt-1 shrink-0" aria-hidden="true" />
                      <span className="font-body text-body-md">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="h-full p-gutter-lg md:p-gutter-xl rounded-lg bg-light-surface-container-lowest border-2 border-trust-emerald flex flex-col gap-gutter-md shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-title text-title-lg text-light-on-surface">Start now</h3>
                  <span className="px-gutter-sm py-0.5 rounded-full bg-trust-emerald-soft text-trust-emerald-text border border-emerald-200 font-label text-label-sm">
                    Recommended Path
                  </span>
                </div>
                <ul className="flex flex-col gap-gutter-md text-light-on-surface">
                  {[
                    'Guided 90-minute first step with a focused 4-tool stack',
                    'Live demonstrations building real workflows & products',
                    'Understand how freelance services & client projects are packaged',
                    'A clear 30-day roadmap of exactly what to practise next',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-gutter-sm">
                      <CheckCircle2
                        size={17}
                        className="mt-1 text-trust-emerald shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-body text-body-md">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            <div className="flex justify-center">
              <a
                href="#offer"
                onClick={() => trackEvent('InitiateCheckout', { value: 9, currency: 'INR', source: 'waiting_cost' })}
                className="w-full sm:w-auto h-14 inline-flex items-center justify-center gap-gutter-sm px-gutter-xl rounded bg-light-primary text-light-on-primary font-label text-label-lg tabular-nums"
              >
                <span>Reserve My Seat — ₹9</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 5. FROM AI CURIOSITY TO PRACTICAL EXECUTION */}
        <section
          id="learn"
          className="px-gutter-md md:px-gutter-xl py-section-sm md:py-section-xl border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-gutter-md">
              <span className="font-label text-label-sm uppercase text-light-primary">
                90-MINUTE SYLLABUS
              </span>
              <h2 className="font-headline text-[28px] leading-[33px] sm:text-headline-lg font-extrabold text-light-on-surface text-balance">
                From AI curiosity to{' '}
                <span className="text-light-primary">practical execution.</span>
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                A clear five-step progression from understanding modern AI tools to building
                working digital products and delivering freelance client projects.
              </p>

              <div className="rounded-lg bg-trust-emerald-soft border border-emerald-200 border-l-4 border-l-trust-emerald p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-trust-emerald-text font-semibold">
                  INCLUDED TAKEAWAYS
                </span>
                <p className="font-body text-body-sm text-trust-emerald-text">
                  Prompt Framework Cheat Sheet · No-Code Workflow Blueprint · Freelance Service
                  Packaging Guide · Participation Certificate
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              {EXECUTION_STEPS.map((step) => {
                const isLiveBuild = step.num === '03';
                return (
                  <article
                    key={step.num}
                    className={`flex items-start gap-gutter-md md:gap-gutter-lg p-gutter-md md:p-gutter-lg rounded-lg bg-light-surface-container-lowest shadow-xs ${
                      isLiveBuild
                        ? 'border-2 border-warm-amber/40'
                        : 'border border-light-outline-variant'
                    }`}
                  >
                    <span
                      className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-mono text-mono-sm tabular-nums ${
                        isLiveBuild
                          ? 'bg-warm-amber-soft text-warm-amber-text border border-amber-200'
                          : 'bg-light-primary-container text-light-on-primary-container'
                      }`}
                    >
                      {step.num}
                    </span>
                    <div className="flex flex-col gap-gutter-sm flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface">
                          {step.title}
                        </h3>
                        <span
                          className={`font-mono text-[11px] px-2 py-0.5 rounded font-semibold ${
                            isLiveBuild
                              ? 'text-warm-amber-text bg-warm-amber-soft border border-amber-200'
                              : 'text-light-primary bg-light-primary-container'
                          }`}
                        >
                          {step.tag}
                        </span>
                      </div>
                    <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                      {step.desc}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-gutter-xs border-t border-light-outline-variant">
                      <div className="flex flex-wrap gap-1.5">
                        {step.tools.map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[11px] px-2 py-0.5 rounded bg-light-surface-container-low border border-light-outline-variant text-light-on-surface"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <span className="font-body text-[12px] text-light-on-surface-variant">
                        {step.outcome}
                      </span>
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. LESS THEORY. MORE DEMONSTRATION. */}
        <section
          id="demos"
          className="px-gutter-md md:px-gutter-xl py-section-sm md:py-section-xl bg-light-surface-container-low border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg md:gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-primary">
                LIVE ON SCREEN
              </span>
              <h2 className="font-headline text-[28px] leading-[33px] sm:text-headline-lg font-extrabold text-light-on-surface">
                Less theory. More demonstration.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-md lg:gap-gutter-lg items-stretch">
              {DEMO_CARDS.map((card) => (
                <article
                  key={card.code}
                  className="h-full p-gutter-lg lg:p-gutter-xl rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-md shadow-xs"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-primary">{card.code}</span>
                    <h3 className="font-title text-title-lg text-light-on-surface">{card.title}</h3>
                    <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                      {card.desc}
                    </p>
                    <ul className="flex flex-col gap-1.5 pt-gutter-xs">
                      {card.details.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2 font-body text-body-sm text-light-on-surface"
                        >
                          <CheckCircle2 size={14} className="text-light-primary shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`p-gutter-md rounded-md font-mono text-mono-sm ${
                      card.darkPipeline
                        ? 'bg-dark-surface text-dark-on-surface'
                        : 'bg-light-surface-container-low border border-light-outline-variant text-light-on-surface'
                    }`}
                  >
                    {card.pipeline}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. WHO IS THIS FOR? */}
        <section
          id="who-for"
          className="px-gutter-md md:px-gutter-xl py-section-sm md:py-section-xl border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto flex flex-col gap-gutter-lg md:gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-primary">
                BUILT FOR ACTION-TAKERS
              </span>
              <h2 className="font-headline text-[28px] leading-[33px] sm:text-headline-lg font-extrabold text-light-on-surface">
                Who is this for?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
              {AUDIENCE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="h-full p-gutter-lg md:p-gutter-xl rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex items-start gap-gutter-md shadow-xs"
                  >
                    <div
                      className={`shrink-0 w-11 h-11 rounded flex items-center justify-center ${item.iconWrapClass}`}
                    >
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-md md:text-title-lg text-light-on-surface">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                        {item.desc}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface pt-1">
                        {item.useCase}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div>
              <a
                href="#offer"
                onClick={() => trackEvent('InitiateCheckout', { value: 9, currency: 'INR', source: 'audience' })}
                className="w-full sm:w-auto h-14 inline-flex items-center justify-center gap-gutter-sm px-gutter-xl rounded bg-light-primary text-light-on-primary font-label text-label-lg tabular-nums"
              >
                <span>Reserve My Seat — ₹9</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 8. OFFER CARD (Strongest Element) */}
        <section id="offer" className="relative overflow-hidden px-gutter-md md:px-gutter-xl py-section-sm md:py-section-xl bg-dark-surface text-dark-on-surface">
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle, rgba(54,92,255,0.65) 0%, rgba(5,150,105,0.35) 60%, transparent 100%)',
            }}
          />
          <div className="relative max-w-xl mx-auto">
            <article className="relative overflow-hidden p-gutter-lg md:p-gutter-xl rounded-xl bg-dark-surface-container border border-dark-outline-variant shadow-2xl flex flex-col gap-gutter-lg">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-electric-blue via-subtle-violet to-emerald-400" />
              <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md pb-gutter-lg border-b border-dark-outline-variant">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="inline-flex w-fit items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 font-label text-label-sm uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    LIVE WORKSHOP · OPEN
                  </span>
                  <h2 className="font-headline text-headline-md text-dark-on-surface pt-1">
                    Your first practical step into AI.
                  </h2>
                </div>
                <div className="flex sm:flex-col items-baseline sm:items-end gap-gutter-sm sm:gap-0 shrink-0">
                  <span className="font-display text-display-lg text-amber-300 tabular-nums">
                    ₹9
                  </span>
                  <span className="font-body text-body-sm text-dark-on-surface-variant">
                    One-time payment
                  </span>
                </div>
              </header>

              <ul className="flex flex-col gap-gutter-md">
                {[
                  '90-minute live instructor-led workshop + Q&A',
                  'Structured introduction to the 4-tool AI stack',
                  'Live practical demos (product build + automation)',
                  'Freelancing concepts, pricing & client portfolio guide',
                  'Verifiable EduLama participation certificate',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-gutter-sm">
                    <CheckCircle2
                      size={18}
                      className="text-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-body text-body-md text-dark-on-surface">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="p-gutter-md rounded-md bg-dark-surface-container-low border border-dark-outline-variant flex flex-wrap items-center gap-gutter-md text-dark-on-surface-variant font-mono text-mono-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-dark-primary" />
                  {batchLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-dark-primary" />
                  90 Mins
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe size={14} className="text-dark-primary" />
                  English
                </span>
              </div>

              <footer className="flex flex-col gap-gutter-sm">
                <Link
                  href="/checkout"
                  id="razorpay-checkout-trigger"
                  onClick={() => trackEvent('InitiateCheckout', { value: 9, currency: 'INR', source: 'offer_card' })}
                  className="w-full h-14 inline-flex items-center justify-center gap-gutter-sm rounded bg-gradient-to-r from-electric-blue to-subtle-violet text-dark-on-primary font-label text-label-lg tabular-nums transition-transform duration-150 ease-out hover:brightness-110 active:scale-95 shadow-[0_12px_30px_-8px_rgba(54,92,255,0.6)]"
                >
                  <span>Reserve My Seat — ₹9 + GST</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <p className="text-center font-body text-body-sm text-dark-on-surface-variant flex items-center justify-center gap-1.5">
                  <Lock size={13} className="text-emerald-400 shrink-0" />
                  <span>Secure payment • Instant email &amp; WhatsApp link • No subscription</span>
                </p>
              </footer>
            </article>
          </div>
        </section>

        {/* 9. WHO IS TEACHING YOU? */}
        <section
          id="about"
          className="px-gutter-md md:px-gutter-xl py-section-sm md:py-section-xl border-b border-light-outline-variant"
        >
          <div className="max-w-4xl mx-auto flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-primary">
                ABOUT EDULAMA
              </span>
              <h2 className="font-headline text-[28px] leading-[33px] sm:text-headline-lg font-extrabold text-light-on-surface">
                Who is teaching you?
              </h2>
            </div>

            <article className="p-gutter-lg md:p-gutter-xl rounded-lg bg-light-surface-container-lowest border border-light-outline-variant grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
              <div className="md:col-span-3 flex flex-col items-center justify-center h-32 md:h-40 rounded-lg bg-dark-surface text-dark-on-surface border border-dark-outline-variant gap-2">
                <UserCheck size={32} className="text-dark-primary" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-dark-on-surface-variant">
                  EduLama Faculty
                </span>
              </div>
              <div className="md:col-span-9 flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    EduLama Applied AI Practitioners
                  </h3>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-trust-emerald-soft text-trust-emerald-text border border-emerald-200">
                    <ShieldCheck size={13} />
                    Verified · Live Execution First
                  </span>
                </div>
                <span className="font-body text-body-sm font-medium text-light-primary">
                  Product Builders, No-Code Automation Architects &amp; AI Workflow Mentors
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  EduLama is a modern AI education company built on a simple principle: teach real
                  workflows live instead of reading slides. Our mentors actively build AI-powered
                  digital products, client automation systems, and freelance deliverables—walking
                  you through the exact process step-by-step without hype or fabricated claims.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* 10. FAQ ACCORDION */}
        <section id="faqs" className="px-gutter-md md:px-gutter-xl py-section-sm md:py-section-xl">
          <div className="max-w-3xl mx-auto flex flex-col gap-gutter-lg md:gap-gutter-xl">
            <h2 className="font-headline text-[28px] leading-[33px] sm:text-headline-lg font-extrabold text-light-on-surface md:text-center">
              Frequently asked questions
            </h2>

            <div className="divide-y divide-light-outline-variant rounded-lg bg-light-surface-container-lowest border border-light-outline-variant">
              {FAQS.map((faq) => (
                <details key={faq.q} className="group" open={faq.defaultOpen}>
                  <summary className="flex items-center justify-between gap-gutter-md p-gutter-md md:p-gutter-lg cursor-pointer list-none select-none">
                    <span className="font-title text-title-md text-light-on-surface">{faq.q}</span>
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

        {/* 11. DARK CLOSING SECTION */}
        <section className="px-gutter-md md:px-gutter-xl py-section-sm md:py-section-xl bg-dark-surface text-dark-on-surface text-center">
          <div className="max-w-2xl mx-auto flex flex-col items-center gap-gutter-md md:gap-gutter-lg">
            <h2 className="font-headline text-[28px] leading-[33px] sm:text-headline-lg font-extrabold text-dark-on-surface">
              AI is moving. Start moving too.
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-dark-on-surface-variant">
              Next live batch: <strong className="text-dark-on-surface">{fullSchedule}</strong>.
              Registration closes {deadlineLabel}.
            </p>
            <a
              href="#offer"
              onClick={() => trackEvent('InitiateCheckout', { value: 9, currency: 'INR', source: 'closing' })}
              className="w-full sm:w-auto h-14 inline-flex items-center justify-center gap-gutter-sm px-gutter-xl rounded bg-dark-primary text-dark-on-primary font-label text-label-lg tabular-nums"
            >
              <span>Reserve My Seat — ₹9</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      {/* 12. FOOTER */}
      <footer className="bg-dark-surface-container-lowest text-dark-on-surface-variant px-gutter-md md:px-gutter-xl py-gutter-xl border-t border-dark-outline-variant">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md md:gap-gutter-lg">
          <span className="font-body text-body-sm">
            © 2026 EduLama. All rights reserved. · Practical AI &amp; Freelancing Education
          </span>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-lg">
            <a href="#about" className="font-body text-body-sm hover:text-dark-on-surface">
              About
            </a>
            <a
              href="mailto:support@edulama.in"
              className="font-body text-body-sm hover:text-dark-on-surface"
            >
              Contact
            </a>
            <a href="#faqs" className="font-body text-body-sm hover:text-dark-on-surface">
              Refund Policy
            </a>
            <a href="#learn" className="font-body text-body-sm hover:text-dark-on-surface">
              Syllabus
            </a>
            <a href="#offer" className="font-body text-body-sm hover:text-dark-on-surface">
              Register (₹9)
            </a>
          </nav>
        </div>
      </footer>

      {/* STICKY MOBILE BOTTOM BAR */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-light-surface/95 backdrop-blur-md border-t border-light-outline-variant px-gutter-md py-gutter-sm">
        <Link
          href="/checkout"
          onClick={() => trackEvent('InitiateCheckout', { value: 9, currency: 'INR', source: 'sticky_mobile' })}
          className="w-full h-14 inline-flex items-center justify-center gap-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg shadow-lg tabular-nums"
        >
          <span>Reserve My Seat — ₹9 + GST</span>
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
