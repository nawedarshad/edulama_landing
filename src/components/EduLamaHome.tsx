'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Compass,
  ExternalLink,
  Mail,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  HOME_FAQS,
  INSTITUTIONAL_BENCHMARKS,
  LEARNING_TIERS,
} from '../data/homeData';
import WorkflowSimulator from './home/WorkflowSimulator';
import TrackExplorer from './home/TrackExplorer';

export default function EduLamaHome() {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <div className="min-h-screen bg-[#07080a] text-zinc-100 pb-0">
      {/* Precision Glassmorphic Header */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#07080a]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="EduLama Home">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-orange-600 font-display text-xs font-bold tracking-tight text-zinc-950 shadow-sm">
              EL
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              edu<span className="text-amber-400">LAMA</span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-7 text-sm font-medium text-zinc-400 md:flex"
            aria-label="Primary navigation"
          >
            <a href="#workflows" className="transition hover:text-white">
              Workflows
            </a>
            <a href="#curriculum" className="transition hover:text-white">
              Curriculum
            </a>
            <a href="#programs" className="transition hover:text-white">
              Programs
            </a>
            <a href="#standards" className="transition hover:text-white">
              Standards
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/bsiai"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              <span>Live Workshop · ₹9</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Flagship Hero + Interactive AI Workflow Workbench */}
        <section id="workflows" className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="pointer-events-none absolute inset-0 bg-arch-grid opacity-60" />
          <div
            className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
            style={{
              background:
                'radial-gradient(circle, rgba(245,158,11,0.55) 0%, rgba(59,130,246,0.22) 55%, transparent 100%)',
            }}
          />

          <div className="relative mx-auto max-w-6xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                <span>Applied AI School · Next Live Cohort Open</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
                Master the AI Economy.
                <br />
                <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 bg-clip-text text-transparent">
                  Build Real Leverage.
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                Hands-on AI workflows, no-code automation systems, and client-ready execution—taught
                live by practitioners, without slide-deck fluff or coding prerequisites.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/bsiai"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_12px_32px_-8px_rgba(245,158,11,0.55)] transition hover:brightness-105"
                >
                  <span>Explore BSIAI Live Workshop · ₹9</span>
                  <ArrowUpRight size={16} />
                </Link>

                <a
                  href="#curriculum"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/[0.07]"
                >
                  <span>Explore Curriculum</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Interactive Product-Grade Workbench */}
            <div className="mt-14 sm:mt-16">
              <WorkflowSimulator />
            </div>
          </div>
        </section>

        {/* 2. Institutional Research & Macroeconomic Grounding */}
        <section className="border-y border-white/[0.08] bg-[#0b0d11] py-16">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
                  MACROECONOMIC REALITY
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Grounded in Global Workforce Research
                </h2>
              </div>
              <p className="max-w-md text-sm text-zinc-400">
                Every EduLama track maps directly to verified 2025–2030 workforce shifts—never
                fabricated hype.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {INSTITUTIONAL_BENCHMARKS.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition hover:border-white/20 hover:bg-white/[0.04]"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-medium text-zinc-400">
                      <span>{item.org}</span>
                      <ExternalLink
                        size={13}
                        className="text-zinc-500 transition group-hover:text-amber-400"
                      />
                    </div>
                    <div className="mt-4 font-display text-4xl font-bold tracking-tight text-white">
                      {item.metric}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">{item.summary}</p>
                  </div>
                  <div className="mt-4 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-zinc-500 group-hover:text-zinc-300">
                    {item.report}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Interactive Applied Curriculum & Leverage Estimator */}
        <section id="curriculum" className="relative py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
                APPLIED ARCHITECTURE
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Four Core Tracks. Zero Abstract Theory.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-400">
                Inspect each execution track below and estimate how many hours per week you can
                reclaim with structured AI systems.
              </p>
            </div>

            <div className="mt-12">
              <TrackExplorer />
            </div>
          </div>
        </section>

        {/* 4. Crisp Light Editorial Section: 3-Tier Learning Progression */}
        <section id="programs" className="relative bg-zinc-50 py-20 text-zinc-900 sm:py-28">
          <div className="pointer-events-none absolute inset-0 bg-arch-grid-light opacity-70" />
          <div className="relative mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-orange-600">
                LEARNING PROGRESSION
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
                Start With a 90-Minute Live Build. Scale at Your Pace.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-600">
                Evaluate our methodology live before committing to deeper cohorts. Every tier is
                built around real deliverables.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {LEARNING_TIERS.map((tier) => (
                <div
                  key={tier.name}
                  className={`flex flex-col justify-between rounded-2xl border p-7 transition ${
                    tier.featured
                      ? 'border-zinc-950 bg-zinc-950 text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.3)]'
                      : 'border-zinc-200 bg-white text-zinc-900 shadow-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                          tier.featured ? 'text-amber-400' : 'text-orange-600'
                        }`}
                      >
                        {tier.tier}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                          tier.featured
                            ? 'bg-amber-400/15 text-amber-300'
                            : 'bg-zinc-100 text-zinc-600'
                        }`}
                      >
                        {tier.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight">
                      {tier.name}
                    </h3>
                    <div
                      className={`mt-1 text-xs font-medium ${
                        tier.featured ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      {tier.format}
                    </div>

                    <div className="mt-5 font-display text-3xl font-bold tracking-tight">
                      {tier.pricing}
                    </div>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        tier.featured ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {tier.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-current/10 pt-5">
                      {tier.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            size={16}
                            className={`mt-0.5 shrink-0 ${
                              tier.featured ? 'text-emerald-400' : 'text-emerald-600'
                            }`}
                          />
                          <span className={tier.featured ? 'text-zinc-200' : 'text-zinc-700'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={tier.href}
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                      tier.featured
                        ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-zinc-950 hover:brightness-105'
                        : 'border border-zinc-300 bg-zinc-50 text-zinc-900 hover:bg-zinc-100'
                    }`}
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. EduLama Standards & Trust Architecture */}
        <section id="standards" className="border-t border-white/[0.08] bg-[#07080a] py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
                  OUR OPERATING PRINCIPLES
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Built on Execution, Not Hype.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-400">
                  The AI education space is noisy. EduLama sets a higher bar: transparent
                  expectations, live tool execution, and zero fabricated claims.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                  <Terminal size={20} className="text-amber-400" />
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    Live Builds Over Slides
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    Every workshop includes a 25-minute unscripted build of a real client
                    deliverable.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                  <ShieldCheck size={20} className="text-emerald-400" />
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    Zero Income Guarantees
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    No fake payout screenshots or countdown timers. Execution and market fit drive
                    results.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
                  <Award size={20} className="text-sky-400" />
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    Verified Credentials
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    Earn an EduLama completion certificate backed by tangible workflow artifacts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. FAQ Accordion */}
        <section id="faq" className="border-t border-white/[0.08] bg-[#0b0d11] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
                  FREQUENTLY ASKED
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                  Clarity Before You Join
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Direct answers about prerequisites, curriculum depth, and our refund policy.
                </p>

                <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
                  <div className="flex items-center gap-2 text-sm font-medium text-white">
                    <Mail size={15} className="text-amber-400" />
                    <span>support@edulama.in</span>
                  </div>
                  <p className="mt-1.5 text-xs text-zinc-400">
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
                      className="rounded-2xl border border-white/[0.08] bg-white/[0.02] transition hover:border-white/15"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-white"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={17}
                          className={`shrink-0 text-zinc-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-amber-400' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-white/[0.06] px-6 py-4 text-sm leading-relaxed text-zinc-400">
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

        {/* 7. Final Flagship CTA */}
        <section className="relative overflow-hidden border-t border-white/[0.08] bg-[#07080a] py-20 sm:py-28">
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-72 opacity-25 blur-[120px]"
            style={{
              background:
                'radial-gradient(circle at 50% 100%, rgba(245,158,11,0.5) 0%, transparent 70%)',
            }}
          />
          <div className="relative mx-auto max-w-4xl px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest text-amber-300">
              <Sparkles size={12} />
              <span>UPCOMING LIVE SESSION</span>
            </div>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              See Practical AI Execution Live.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-zinc-400">
              Join the 90-minute Live Foundations Workshop for ₹9 + GST and watch a complete
              client-ready AI workflow built from scratch.
            </p>
            <div className="mt-8">
              <Link
                href="/bsiai"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg transition hover:bg-zinc-200"
              >
                <span>Explore BSIAI Workshop · ₹9 + GST</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Flagship Multi-Column Footer */}
      <footer className="border-t border-white/[0.08] bg-[#050608] py-12">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Compass size={16} className="text-amber-400" />
              <span className="font-display text-base font-bold tracking-tight text-white">
                edu<span className="text-amber-400">LAMA</span>
              </span>
            </div>
            <p className="mt-2 text-xs text-zinc-500">
              Applied AI Skills, Automation &amp; Freelancing Education.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a href="#workflows" className="hover:text-white">
              Workflows
            </a>
            <a href="#curriculum" className="hover:text-white">
              Curriculum
            </a>
            <a href="#programs" className="hover:text-white">
              Programs
            </a>
            <Link href="/bsiai" className="font-semibold text-amber-400 hover:text-amber-300">
              BSIAI Live Workshop
            </Link>
            <Link href="/checkout" className="hover:text-white">
              Checkout
            </Link>
            <span className="text-zinc-500">support@edulama.in</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
