'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart2,
  Bot,
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  FileBarChart2,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  Mail,
  Monitor,
  Play,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Terminal,
  TrendingUp,
  Users,
  Video,
  type LucideIcon,
} from 'lucide-react';
import AuroraBackground from './reactbits/AuroraBackground';
import ParticlesBackground from './reactbits/ParticlesBackground';
import SpotlightCard from './reactbits/SpotlightCard';

interface LearnCard {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface CarouselTrack {
  tag: string;
  headline: string;
  title: string;
  desc: string;
}

interface HomeAudienceItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

interface HomeFaqItem {
  q: string;
  a: string;
}

const LEARN_CARDS: LearnCard[] = [
  {
    icon: Bot,
    title: 'Build AI workflows',
    desc: 'Deploy a digital assistant that handles repetitive client work.',
  },
  {
    icon: RefreshCw,
    title: 'Automate business ops',
    desc: 'Connect everyday apps into no-code workflows businesses pay for.',
  },
  {
    icon: Terminal,
    title: 'Prompt engineering',
    desc: 'Get expert-level client output with frameworks, not guesswork.',
  },
  {
    icon: BarChart2,
    title: 'Analyze data & research',
    desc: 'Turn raw briefs into competitor audits & insights in plain English.',
  },
  {
    icon: Monitor,
    title: 'Create pitch decks fast',
    desc: 'Turn a prompt into a polished, client-ready presentation deck.',
  },
  {
    icon: Code2,
    title: 'Package AI services',
    desc: 'Structure clear freelance scopes & retainers—without writing code.',
  },
  {
    icon: ImageIcon,
    title: 'Generate ad creatives',
    desc: 'Create professional brand visuals & social assets from plain prompts.',
  },
  {
    icon: TrendingUp,
    title: 'Land your first client',
    desc: 'LinkedIn outreach workflows & lean proof-of-work portfolio setup.',
  },
];

const LIVE_TOOLS_CHIPS: string[] = ['ChatGPT', 'Claude', 'Make', 'Gamma', 'Canva AI'];

const CAROUSEL_TRACKS: CarouselTrack[] = [
  {
    tag: 'FREELANCE TRACK 01',
    headline: '“AUTOMATE CLIENT WORKFLOWS”',
    title: 'No-Code AI Automation',
    desc: 'Build automated lead capture, CRM updates & WhatsApp follow-ups for small businesses.',
  },
  {
    tag: 'FREELANCE TRACK 02',
    headline: '“DELIVER CLIENT COPY 5X FASTER”',
    title: 'AI Content & Script Systems',
    desc: 'Package ad copy, reels scripts, and newsletters into repeatable monthly retainers.',
  },
  {
    tag: 'FREELANCE TRACK 03',
    headline: '“PITCH DECKS IN MINUTES”',
    title: 'Presentations & Lead Research',
    desc: 'Turn rough client briefs into polished sales decks and competitor audits using AI.',
  },
];

const HOME_AUDIENCE: HomeAudienceItem[] = [
  {
    icon: Briefcase,
    title: 'Working Professionals',
    desc: 'Automate repetitive tasks, sharpen your career edge, and build a parallel AI skillset.',
  },
  {
    icon: Sparkles,
    title: 'Freelancers & Creators',
    desc: 'Deliver content, pitch decks, and automation retainers faster for global & Indian clients.',
  },
  {
    icon: GraduationCap,
    title: 'Students & Graduates',
    desc: 'Build practical proof-of-work projects and freelance skills before entering the job market.',
  },
  {
    icon: Users,
    title: 'Business Owners',
    desc: 'Streamline lead research, customer follow-ups, and operations with no-code AI workflows.',
  },
];

const HOME_FAQS: HomeFaqItem[] = [
  {
    q: 'What is EduLama?',
    a: 'EduLama is a practical AI skills and freelancing education platform. We focus on real-world, no-code AI execution—helping professionals, students, and freelancers turn AI tools into marketable skills and side-income opportunities.',
  },
  {
    q: 'Where should I start as a beginner?',
    a: 'Start with our flagship 90-minute Live AI Freelancing & Automation Workshop (₹9 + applicable GST). It gives you a live practical demonstration, a clear overview of freelance services, and a roadmap for what to learn next.',
  },
  {
    q: 'Do I need coding or technical experience?',
    a: 'No. Every EduLama workshop and workflow is designed for non-technical learners. You do not need to be a programmer or data scientist to build and offer AI-assisted services.',
  },
  {
    q: 'Does EduLama guarantee jobs or freelance income?',
    a: 'No. We never fabricate earnings screenshots or guarantee income. Clients, execution quality, consistency, and market demand determine your results. Our commitment is transparent, practical training.',
  },
];

export default function EduLamaHome() {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [activeSlide, setActiveSlide] = useState<number>(1);

  const prevSlide = () =>
    setActiveSlide((prev) => (prev - 1 + CAROUSEL_TRACKS.length) % CAROUSEL_TRACKS.length);
  const nextSlide = () =>
    setActiveSlide((prev) => (prev + 1) % CAROUSEL_TRACKS.length);

  return (
    <div className="home-blue-theme">
      {/* Dark Brand Navbar matching screenshot */}
      <header className="home-navbar">
        <div className="container navbar-inner">
          <Link href="/" className="home-brand" aria-label="EduLama Home">
            <span className="home-brand-edu">edu</span>
            <span className="home-brand-lama">LAMA</span>
          </Link>

          <div className="home-nav-right">
            <nav className="nav-links" aria-label="Homepage sections">
              <Link href="/bsiai-workshop">Workshop</Link>
              <a href="#programs">Programs</a>
              <a href="#who-for">Who It&apos;s For</a>
              <a href="#about">About</a>
            </nav>

            <Link href="/bsiai-workshop" className="home-blue-btn">
              Reserve my Seat
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Be10X-Style Midnight Hero with ReactBits Aurora Background */}
        <section className="home-hero-be10x">
          <AuroraBackground />
          <div className="home-hero-dots" aria-hidden="true" />
          <div className="container home-hero-container">
            <div className="home-hero-grid">
              <div className="home-hero-copy">
                <h1 className="home-hero-title">
                  <span className="home-title-top">Transforming</span>
                  <span className="home-title-blue">1 billion+</span>
                  <span className="home-title-mid">
                    working professionals by
                    <br />
                    making them <span className="home-title-accent">AI-powered</span>
                  </span>
                </h1>

                <p className="home-hero-sub">
                  Practical AI upskilling &amp; freelancing for Everyone
                </p>

                <Link href="/bsiai-workshop" className="home-pill-cta">
                  <span>Reserve my seat</span>
                  <span className="home-pill-circle">
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              </div>

              <div className="home-hero-media-col">
                <Link href="/bsiai-workshop" className="home-video-card">
                  <div className="home-video-top">
                    <span className="home-video-series">
                      EDULAMA <em>LIVE</em>
                    </span>
                  </div>

                  <div className="home-video-center">
                    <div className="home-video-avatars">
                      <span className="home-avatar-badge">AI Workflows</span>
                      <span className="home-avatar-badge">No-Code</span>
                      <span className="home-avatar-badge">Freelancing</span>
                    </div>
                    <div className="home-video-brand">
                      <span className="home-brand-edu">edu</span>
                      <span className="home-brand-lama">LAMA</span>
                    </div>
                  </div>

                  <div className="home-video-bottom">
                    <span>Explore the ₹9 Live Workshop</span>
                    <span className="home-play-circle">
                      <Play size={14} fill="currentColor" />
                    </span>
                  </div>
                </Link>

                <div className="home-stats-3col">
                  <div className="home-stat-cell">
                    <strong>90 Mins</strong>
                    <span>Live Practical Workshop</span>
                  </div>
                  <div className="home-stat-cell">
                    <strong>₹9 + GST</strong>
                    <span>Introductory Registration</span>
                  </div>
                  <div className="home-stat-cell">
                    <strong>Zero Code</strong>
                    <span>Beginner-Friendly Format</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Below Hero: Our Impact / Focus Bento + Interactive 3-Card Carousel (Light Section) */}
        <section className="section theme-light impact-light-section">
          <div className="container">
            <div className="impact-header-row">
              <span className="impact-kicker">— OUR FOCUS</span>
              <p className="impact-header-sub">
                Practical workflows, credible research &amp; real-world execution
                <br />
                that build an AI-powered career.
              </p>
            </div>

            <div className="impact-bento-grid">
              {/* Left Large Feature Card */}
              <Link href="/bsiai-workshop" className="impact-main-card">
                <div className="impact-main-visual">
                  <div className="impact-visual-badge">EDULAMA · INDIA</div>
                  <div className="impact-visual-text">
                    Practical AI &amp; Freelancing Adoption
                  </div>
                </div>
                <div className="impact-tag">LIVE METHODOLOGY</div>
                <h3 className="impact-main-title">
                  Hands-on AI adoption for India&apos;s workforce
                </h3>
                <p className="impact-main-desc">
                  Advancing practical AI workflows, automation, and side-income skills at scale—without coding.
                </p>
                <span className="impact-underline" />
              </Link>

              {/* Right 2 Stacked Cards */}
              <div className="impact-side-stack">
                <Link href="/bsiai-workshop#research" className="impact-side-card">
                  <div className="impact-side-thumb">
                    <FileBarChart2 size={26} color="#2563eb" />
                  </div>
                  <div>
                    <div className="impact-tag">CREDIBLE RESEARCH</div>
                    <h4 className="impact-side-title">
                      WEF, ILO &amp; NITI Aayog aligned curriculum
                    </h4>
                    <p className="impact-side-desc">
                      Grounded in 2025 workforce transformation reports, not hype.
                    </p>
                  </div>
                </Link>

                <Link href="/bsiai-workshop#curriculum" className="impact-side-card">
                  <div className="impact-side-thumb impact-thumb-dark">
                    <span className="impact-thumb-score">90 Min</span>
                    <span className="impact-thumb-sub">Live Demo</span>
                  </div>
                  <div>
                    <div className="impact-tag">WORKSHOP FORMAT</div>
                    <h4 className="impact-side-title">
                      Live practical deliverable demonstration
                    </h4>
                    <p className="impact-side-desc">
                      Watch a real client deliverable get built &amp; packaged live.
                    </p>
                  </div>
                </Link>
              </div>
            </div>

            <div className="impact-divider" />

            {/* Bottom Carousel Block matching screenshot */}
            <div className="outcomes-carousel-block">
              <h2 className="outcomes-heading">
                From <span className="text-blue">stuck</span> to{' '}
                <span className="text-blue">skilled.</span>
                <br />
                From observer to <span className="text-blue">earner.</span>
              </h2>
              <p className="outcomes-sub">
                Practical AI freelance tracks you can explore in our ₹9 live workshop.
              </p>

              <div className="carousel-stage">
                {CAROUSEL_TRACKS.map((track, idx) => {
                  const isCenter = idx === activeSlide;
                  return (
                    <div
                      key={track.title}
                      className={`carousel-card ${isCenter ? 'is-center' : 'is-side'}`}
                      onClick={() => setActiveSlide(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setActiveSlide(idx);
                      }}
                    >
                      <div className="carousel-thumb">
                        <span className="carousel-thumb-brand">eduLAMA</span>
                        <div className="carousel-thumb-quote">{track.headline}</div>
                        <span className="carousel-thumb-play">
                          <Play size={13} fill="currentColor" />
                        </span>
                      </div>
                      <div className="carousel-body">
                        <div className="carousel-meta">{track.tag}</div>
                        <h4>{track.title}</h4>
                        <p>{track.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="carousel-controls">
                <button
                  type="button"
                  className="carousel-arrow"
                  onClick={prevSlide}
                  aria-label="Previous track"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="carousel-dots">
                  {CAROUSEL_TRACKS.map((t, i) => (
                    <button
                      key={t.title}
                      type="button"
                      className={`carousel-dot ${i === activeSlide ? 'active' : ''}`}
                      onClick={() => setActiveSlide(i)}
                      aria-label={`Select ${t.title}`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="carousel-arrow"
                  onClick={nextSlide}
                  aria-label="Next track"
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="outcomes-cta-pair">
                <Link href="/bsiai-workshop" className="outcomes-btn-solid">
                  Join ₹9 live workshop
                  <ArrowRight size={15} />
                </Link>
                <a href="#programs" className="outcomes-btn-outline">
                  Explore programs
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Be10X-Style Dark 4x2 Workshop Bento Section with ReactBits Particles & Spotlight Cards */}
        <section id="programs" className="home-workshop-dark">
          <ParticlesBackground />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="home-ws-head">
              <div className="home-ws-kicker">START HERE · LIVE UPCOMING BATCH</div>
              <h2 className="home-ws-title">
                The AI Freelancing Workshop.
                <br />
                90 minutes that <span className="text-blue-bright">change how you earn.</span>
              </h2>
              <p className="home-ws-sub">
                No technical background needed — just show up and leave with practical AI
                workflows &amp; freelance deliverables you can use right away.
              </p>
            </div>

            <div className="home-ws-panel">
              <div className="home-ws-panel-top">
                <div>
                  <h3 className="home-ws-panel-title">What you&apos;ll learn</h3>
                  <p className="home-ws-panel-desc">
                    Not theory. Live demos and hands-on builds, covering the exact workflows
                    freelancers and AI professionals use every day.
                  </p>

                  <div className="home-ws-meta-grid">
                    <span>
                      <Calendar size={14} color="#60a5fa" /> Upcoming Batch · 7:30 PM IST
                    </span>
                    <span>
                      <Clock size={14} color="#60a5fa" /> 90 mins, fully live
                    </span>
                    <span>
                      <Award size={14} color="#60a5fa" /> EduLama certificate
                    </span>
                    <span>
                      <Video size={14} color="#60a5fa" /> Live practical demo included
                    </span>
                  </div>
                </div>

                <div className="home-ws-price-box">
                  <div className="home-ws-strike">₹499</div>
                  <div className="home-ws-price">₹9</div>
                  <div className="home-ws-price-note">ONE-TIME · CERTIFICATE INCLUDED</div>
                </div>
              </div>

              <div className="home-ws-grid-4x2">
                {LEARN_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <SpotlightCard key={card.title} className="home-ws-card">
                      <Icon size={18} className="home-ws-card-icon" />
                      <h4>{card.title}</h4>
                      <p>{card.desc}</p>
                    </SpotlightCard>
                  );
                })}
              </div>

              <div className="home-ws-tools-row">
                <div className="home-ws-tools-label">TOOLS COVERED LIVE</div>
                <div className="home-ws-tools-chips">
                  {LIVE_TOOLS_CHIPS.map((tool) => (
                    <span key={tool} className="home-ws-tool-pill">
                      {tool}
                    </span>
                  ))}
                  <span className="home-ws-tool-pill muted">and many more tools</span>
                </div>
              </div>

              <div className="home-ws-cta-wrap">
                <Link href="/bsiai-workshop" className="home-ws-blue-cta">
                  Join Workshop for ₹9
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="home-ws-about-strip">
              <h4>About the AI Freelancing Workshop</h4>
              <p>
                A 90-minute live AI workshop online for beginners, freelancers, and working
                professionals. No technical background is needed. You practise prompt engineering,
                no-code automation, client pitch decks, and service packaging with tools like
                ChatGPT, Claude, Make, and Gamma—and leave with an EduLama certificate.
              </p>
              <Link href="/bsiai-workshop" className="home-ws-about-link">
                See what you&apos;ll learn in the workshop →
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Who EduLama Is Built For (Light Section) */}
        <section id="who-for" className="section theme-light">
          <div className="container">
            <div className="kicker">
              <span className="kicker-line" />
              WHO IT&apos;S FOR
            </div>
            <h2 className="section-title">Built for Non-Technical Action-Takers</h2>
            <p className="section-lead">
              Whether you want to freelance on the side, automate business tasks, or stay ahead in
              your current career, EduLama focuses on applied execution.
            </p>

            <div className="pillars-grid">
              {HOME_AUDIENCE.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="pillar-card">
                    <div className="pillar-icon">
                      <Icon size={20} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. About EduLama (Dark Section) */}
        <section id="about" className="section theme-dark">
          <div className="container">
            <div className="about-grid">
              <div>
                <div className="kicker">
                  <span className="kicker-line" />
                  ABOUT EDULAMA
                </div>
                <h2 className="section-title">Practical AI Education Built on Trust</h2>
                <p className="section-lead">
                  Most AI courses sell hype, overnight riches, or complex code you never use.
                  EduLama was built around a simpler principle: teach real workflows live, show
                  honest expectations, and let results speak.
                </p>
              </div>

              <div className="about-card">
                <div className="about-item">
                  <Layers size={20} color="#3b82f6" />
                  <div>
                    <h4>Live Practical Demonstrations</h4>
                    <p>Every workshop includes a real, end-to-end deliverable built live on screen.</p>
                  </div>
                </div>
                <div className="about-item">
                  <ShieldCheck size={20} color="#10b981" />
                  <div>
                    <h4>Zero Fabricated Claims</h4>
                    <p>No fake income screenshots, no artificial countdown pressure, and clear terms.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Homepage FAQs (Light Section) */}
        <section id="home-faq" className="section theme-light">
          <div className="container">
            <div className="faq-layout">
              <div>
                <div className="kicker">
                  <span className="kicker-line" />
                  FREQUENTLY ASKED QUESTIONS
                </div>
                <h2 className="section-title">Questions About EduLama</h2>
                <p className="section-lead">
                  Have questions before joining? Reach out anytime or start with our ₹9 live
                  workshop.
                </p>

                <div className="faq-support-box">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontWeight: 600,
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <Mail size={15} color="#2563eb" />
                    <span>support@edulama.in</span>
                  </div>
                  <Link href="/bsiai-workshop" className="research-link">
                    Go to ₹9 Workshop Registration →
                  </Link>
                </div>
              </div>

              <div className="faq-list">
                {HOME_FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="faq-item">
                      <button
                        type="button"
                        className="faq-question"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={18}
                          style={{
                            flexShrink: 0,
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s ease',
                          }}
                        />
                      </button>
                      {isOpen && <div className="faq-answer">{item.a}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 7. Final CTA Banner (Dark Section) */}
        <section className="section theme-dark">
          <div className="container">
            <div className="final-cta-box">
              <div className="kicker" style={{ justifyContent: 'center' }}>
                <span className="kicker-line" />
                START TODAY
              </div>
              <h2 className="section-title" style={{ margin: '16px auto 0' }}>
                Ready to See How AI Freelancing Works Live?
              </h2>
              <p className="positioning-quote">
                Reserve your seat in the upcoming 90-minute live workshop for just ₹9 + GST.
              </p>
              <div style={{ marginTop: '28px' }}>
                <Link href="/bsiai-workshop" className="btn-primary">
                  Register for ₹9 Live Workshop
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong style={{ color: '#ffffff' }}>EDULAMA</strong> · Practical AI Skills &amp;
            Freelancing Education
          </div>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <Link href="/bsiai-workshop" style={{ color: '#3b82f6', fontWeight: 600 }}>
              ₹9 AI Workshop
            </Link>
            <span>support@edulama.in</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
