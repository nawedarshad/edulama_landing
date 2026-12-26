'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Mail,
  MapPin,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  HOME_FAQS,
  INSTITUTIONAL_BENCHMARKS,
  LEARNING_TIERS,
} from '../data/homeData';
import Lightfall from './reactbits/Lightfall';
import AnimatedStoriesMasonry from './home/AnimatedStoriesMasonry';
import AlumniOutcomesStrip from './home/AlumniOutcomesStrip';
import ProofOutcomesSection from './home/ProofOutcomesSection';
import {
  AnimatedMenuButton,
  AnimatedMobileDrawer,
  useMobileMenu,
} from './AnimatedMobileNav';
import SiteFooter from './SiteFooter';

const WHY_EDULAMA_CARDS = [
  {
    title: 'AI-Integrated Curriculum',
    desc: 'Every phase is structured around how top builders and operators work today—with AI embedded in how problems are framed, automated, and shipped. Updated quarterly.',
  },
  {
    title: 'Live Execution Platform',
    desc: 'Hands-on no-code labs and real client deliverables built live on screen—not passive slides. Practice prompt architecture, automation, and product workflows end-to-end.',
  },
  {
    title: 'Lifelong Learning Access',
    desc: 'The curriculum moves as the market does. When new AI models and tools shift the landscape, your playbooks shift with it—so you never rely on an outdated snapshot.',
  },
  {
    title: 'Strong Foundations',
    desc: 'Tools change every month; problem-solving, systems thinking, and client delivery judgment do not. AI amplifies those fundamentals—not the other way around.',
  },
];

const COMPANY_LOGOS = [
  { name: 'Google', logo: 'https://cdn.simpleicons.org/google/ffffff' },
  { name: 'Meta', logo: 'https://cdn.simpleicons.org/meta/0081FB' },
  { name: 'NVIDIA', logo: 'https://cdn.simpleicons.org/nvidia/76B900' },
  { name: 'Anthropic', logo: 'https://cdn.simpleicons.org/anthropic/ffffff' },
  { name: 'Perplexity', logo: 'https://cdn.simpleicons.org/perplexity/20B2AA' },
  { name: 'Stripe', logo: 'https://cdn.simpleicons.org/stripe/635BFF' },
  { name: 'Uber', logo: 'https://cdn.simpleicons.org/uber/ffffff' },
  { name: 'Razorpay', logo: 'https://cdn.simpleicons.org/razorpay/3395FF' },
];

const HOME_NAV_LINKS = [
  { label: 'Programs', href: '/bsiai' },
  { label: 'Success Stories', href: '#stories' },
  { label: 'Trainer', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function EduLamaHome() {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const mobileNav = useMobileMenu();

  return (
    <div className="min-h-screen bg-white text-slate-900 font-body antialiased pb-0">
      {/* Crisp White Sticky Navbar (Compact h-14 on Mobile, h-16 on Desktop) */}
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
            {HOME_NAV_LINKS.map((item) =>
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
              href="/bsiai"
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
          links={HOME_NAV_LINKS}
          ctaHref="/bsiai"
          ctaLabel="Register Now · ₹49"
          variant="indigo"
        />
      </header>

      <main>
        {/* 1. SCALER-LEVEL WHITE HERO WITH REACT BITS <Lightfall lightMode /> */}
        <section
          id="workflows"
          className="relative flex min-h-[82vh] items-center justify-center overflow-hidden border-b border-slate-200 bg-white py-20 sm:py-28"
        >
          {/* Lightfall Interactive WebGL2 Streak Tunnel in Royal Blue */}
          <div className="pointer-events-auto absolute inset-0 z-0">
            <Lightfall
              colors={['#1E1B4B', '#4338CA']}
              backgroundColor="#ffffff"
              speed={-1.0}
              streakCount={3}
              streakWidth={0.75}
              density={0.55}
              zoom={2.6}
              twinkle={0.25}
              backgroundGlow={0}
              headGlow={0.6}
              bloom={0.35}
              opacity={0.30}
              mouseInteraction
              holdToWarp
              intro
              lightMode
            />
          </div>

          {/* Subtle radial readability veil behind centered copy */}
          <div
            className="pointer-events-none absolute inset-0 z-[1]"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.52) 42%, rgba(255,255,255,0) 76%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
            <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#312E81]">
              &lt; THE MARKET HAS ALREADY CHANGED &gt;
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[#030A21] sm:text-6xl sm:leading-[1.12]">
              Become the Operator{' '}
              <span className="inline-block rounded-md bg-[#EEF0FF] px-3 py-0.5 text-[#06123D]">
                Built
              </span>
              <br />
              for the{' '}
              <span className="bg-gradient-to-r from-[#1E1B4B] to-[#4F46E5] bg-clip-text text-transparent">
                Next Decade in AI.
              </span>
            </h1>

            <p className="mt-6 font-display text-base font-medium text-slate-900 sm:text-lg">
              Skills that compound.
            </p>
            <p className="mx-auto mt-1.5 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-[17px]">
              Practical AI foundations, real workflow automation at every stage, and live execution
              that evolves as the market does
            </p>

            {/* Sharp Rectangular Scaler-Style Dual CTAs */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/bsiai"
                className="inline-flex min-w-[220px] items-center justify-center bg-[#1E1B4B] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#06123D]"
              >
                EXPLORE LIVE WORKSHOP · ₹49
              </Link>

              <a
                href="#curriculum"
                className="inline-flex min-w-[220px] items-center justify-center border border-[#030A21] bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#030A21] transition hover:bg-slate-50"
              >
                VIEW CURRICULUM
              </a>
            </div>
          </div>
        </section>

        {/* 2. INSTITUTIONAL WORKFORCE RESEARCH STRIP */}
        <section className="border-b border-white/10 bg-gradient-to-b from-[#040B29] via-[#06123D] to-[#040B29] py-16 sm:py-20 text-white">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-indigo-200/90">
                  WHY AI SKILLS MATTER NOW
                </div>
                <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Grounded in Global Workforce Research
                </h2>
              </div>
              <p className="max-w-md text-sm text-indigo-200/85">
                Every EduLama track maps directly to verified 2025–2030 workforce reports—never
                fabricated hype.
              </p>
            </div>

            <div className="mt-8 sm:mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {INSTITUTIONAL_BENCHMARKS.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl sm:rounded-2xl border border-white/15 bg-white/[0.06] p-4 sm:p-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-white/35 hover:bg-white/[0.12] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] active:bg-white/[0.15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <div>
                    <div className="flex items-start justify-between gap-1.5 text-[11px] sm:text-xs font-semibold text-indigo-200">
                      <span className="leading-tight">{item.org}</span>
                      <ExternalLink
                        size={12}
                        className="mt-0.5 shrink-0 text-indigo-300 transition-colors group-hover:text-white"
                      />
                    </div>
                    <div className="mt-3 sm:mt-4 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                      {item.metric}
                    </div>
                    <p className="mt-2 sm:mt-2.5 text-[11px] sm:text-xs leading-snug sm:leading-relaxed text-indigo-100/85">
                      {item.summary}
                    </p>
                  </div>
                  <div className="mt-3 sm:mt-4 border-t border-white/15 pt-2.5 sm:pt-3 font-mono text-[10px] sm:text-[11px] font-medium text-emerald-300 truncate">
                    {item.report}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 4. LIVE FOUNDATIONS WORKSHOP */}
        <section id="programs" className="border-y border-slate-200 bg-slate-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#06123D]">
                LEARNING PROGRESSION
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                Start With a 90-Minute Live Class. Scale at Your Pace.
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Evaluate our teaching live before committing to deeper cohorts. Every tier is
                centered on tangible deliverables.
              </p>
            </div>

            <div className="mt-8 sm:mt-12 w-full">
              {LEARNING_TIERS.slice(0, 1).map((tier) => (
                <div
                  key={tier.name}
                  className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#06123D] via-[#1E1B4B] to-[#312E81] p-6 sm:p-10 lg:p-12 text-white shadow-xl lg:shadow-2xl"
                >
                  <div className="pointer-events-none hidden lg:block absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />

                  <div className="relative z-10 grid gap-7 lg:grid-cols-12 lg:items-center lg:gap-8">
                    {/* Left Column */}
                    <div className="lg:col-span-7">
                      <div className="mt-3 lg:mt-4 flex flex-wrap items-baseline justify-between gap-3 lg:block">
                        <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                          {tier.name}
                        </h3>
                        <div className="hidden lg:block mt-1.5 text-sm font-medium text-indigo-200">
                          {tier.format}
                        </div>

                        <div className="flex items-baseline gap-1.5 lg:mt-5">
                          <span className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                            {tier.pricing}
                          </span>
                          <span className="font-mono text-xs sm:text-sm font-semibold text-indigo-200">
                            + 18% GST
                          </span>
                        </div>
                      </div>

                      <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-indigo-100">
                        {tier.summary}
                      </p>

                      <Link
                        href={tier.href}
                        className="mt-6 lg:mt-7 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 lg:py-4 text-sm font-bold text-[#06123D] shadow-lg transition hover:bg-indigo-50"
                      >
                        <span>Reserve Your Seat</span>
                        <ArrowRight size={16} />
                      </Link>
                    </div>

                    {/* Right Column: Minimal hairline on mobile, frosted card on desktop */}
                    <div className="border-t border-white/15 pt-6 lg:col-span-5 lg:rounded-2xl lg:border lg:border-white/15 lg:bg-white/10 lg:p-7 lg:backdrop-blur-md">
                      <div className="font-mono text-[10px] lg:text-[11px] font-bold uppercase tracking-wider text-indigo-200">
                        WHAT YOU GET IN THIS WORKSHOP
                      </div>
                      <ul className="mt-4 space-y-3">
                        {tier.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[13px] sm:text-sm text-white/95"
                          >
                            <CheckCircle2
                              size={16}
                              className="mt-0.5 shrink-0 text-emerald-300"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. WHY EDULAMA — DEEP ROYAL NAVY 4-CARD SECTION (MATCHING SCALER) */}
        <section
          id="standards"
          className="bg-gradient-to-b from-[#040B29] via-[#06123D] to-[#040B29] py-20 text-white sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-indigo-200/80">
                WHY EDULAMA
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built Different, Designed to Last
              </h2>
              <p className="mt-2.5 text-base text-slate-300">
                Four things no other program gives you
              </p>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_EDULAMA_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col justify-between bg-white p-7 text-[#030A21] shadow-lg"
                >
                  <div>
                    <div className="text-[#1E1B4B]">
                      <Sparkles size={26} strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-8 font-display text-xl font-bold leading-snug tracking-tight text-[#030A21]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Single-Row Horizontal Scrolling Top Companies Strip (Matching Screenshot) */}
            <div className="mt-14 flex flex-col gap-5 pt-6 md:flex-row md:items-center md:gap-8">
              <p className="shrink-0 font-display text-sm font-medium text-slate-200 sm:text-base">
                AI-first curriculum built by 100+ engineers from
              </p>

              <div
                className="relative min-w-0 flex-1 overflow-hidden"
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent 0%, black 6%, black 92%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, black 6%, black 92%, transparent 100%)',
                }}
              >
                <div className="animate-marquee items-center">
                  {[...COMPANY_LOGOS, ...COMPANY_LOGOS].map((company, idx) => (
                    <div
                      key={`${company.name}-${idx}`}
                      className="flex shrink-0 items-center gap-2 opacity-95 transition hover:opacity-100"
                    >
                      <img
                        src={company.logo}
                        alt={company.name}
                        width={22}
                        height={22}
                        className="h-5 w-5 object-contain"
                        loading="lazy"
                      />
                      <span className="font-display text-lg font-bold tracking-tight text-white">
                        {company.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5.5 ANIMATED 3-COLUMN WORKFLOW STORIES MASONRY */}
        <AnimatedStoriesMasonry />

        {/* 5.6 3-ROW HORIZONTAL ALUMNI PLACEMENTS & SALARY HIKES */}
        <AlumniOutcomesStrip />

        {/* 5.65 PROOF & OUTCOMES KPI BANNER */}
        <ProofOutcomesSection />

        {/* 5.7 ABOUT TRAINER — MINIMALISTIC EDITORIAL PROFILE */}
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
                  product delivery, Rohan builds production AI workflows and autonomous systems.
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

        {/* 6. FAQ ACCORDION */}
        <section id="faq" className="border-t border-slate-200 bg-slate-50 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#06123D]">
                  FREQUENTLY ASKED
                </div>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950">
                  Clarity Before You Join
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Direct answers about prerequisites, curriculum depth, and our refund policy.
                </p>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Mail size={15} className="text-[#06123D]" />
                    <span>contact@edulama.com</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600">
                    Full refund or free batch transfer if a session is rescheduled or you face a
                    verified joining issue.
                  </p>
                </div>
              </div>

              <div className="space-y-3 lg:col-span-7">
                {HOME_FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="rounded-xl border border-slate-200 bg-white transition hover:border-slate-300"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-bold text-slate-900"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={17}
                          className={`shrink-0 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#06123D]' : ''
                            }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. SCALER-STYLE ROYAL BLUE FINAL CTA BANNER */}
        <section className="bg-[#06123D] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to See Practical AI Execution Live?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-indigo-200">
              Join our 90-minute Live Foundations Workshop for ₹49 + GST and watch a complete
              client-ready AI workflow built from scratch.
            </p>
            <div className="mt-8">
              <Link
                href="/bsiai"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#06123D] shadow-lg transition hover:bg-indigo-50"
              >
                <span>Explore BSIAI Workshop · ₹49 + GST</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
