'use client';

import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Hourglass,
  Lock,
  PlayCircle,
  ShieldCheck,
  Video,
} from 'lucide-react';
import type { HeadlineVariantId } from '../data/workshopData';

interface HeroSectionProps {
  variantKey?: HeadlineVariantId;
  onReserveClick: (source: string) => void;
  onOpenDemoVideo: () => void;
}

export default function HeroSection({
  onReserveClick,
  onOpenDemoVideo,
}: HeroSectionProps) {
  const nextSession = new Date();
  nextSession.setDate(nextSession.getDate() + 2);
  const formattedDate = nextSession.toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-asymmetric">
          <div className="hero-left-col">
            <div className="hero-live-pill">
              <span className="hero-live-dot" />
              <span>LIVE AI FREELANCING WORKSHOP</span>
            </div>

            <h1 className="hero-title-left">
              <span className="hero-accent-word">Earn Money Using</span>{' '}
              <span className="hero-underlined">AI Tools &amp; Freelancing</span>
            </h1>

            <p className="hero-sub-left">
              Learn how to build a side income with AI, deliver{' '}
              <span className="hero-highlight-pill">paid client work faster</span>{' '}
              and land freelance gigs—no coding required.
            </p>

            <ul className="hero-check-grid-2x2">
              <li>
                <Check size={15} strokeWidth={3} />
                <span>High-demand AI freelance gigs</span>
              </li>
              <li>
                <Check size={15} strokeWidth={3} />
                <span>Zero coding background needed</span>
              </li>
              <li>
                <Check size={15} strokeWidth={3} />
                <span>25-min live deliverable demo</span>
              </li>
              <li>
                <Check size={15} strokeWidth={3} />
                <span>Client outreach &amp; pricing guide</span>
              </li>
            </ul>

            <div className="hero-cta-box">
              <div className="hero-cta-price-row">
                <div>
                  <div className="hero-cta-price">
                    ₹9 <span className="strike-price">₹499</span>{' '}
                    <span className="hero-cta-gst">+ GST</span>
                  </div>
                  <div className="hero-cta-note">
                    One-time · Instant WhatsApp &amp; email details
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-primary hero-cta-btn"
                  onClick={() => onReserveClick('hero')}
                >
                  Reserve Your Seat
                  <ArrowRight size={17} />
                </button>
              </div>

              <div className="hero-micro-trust">
                <span>
                  <Lock size={13} color="#10b981" /> Secure checkout
                </span>
                <span>
                  <ShieldCheck size={13} color="#10b981" /> Certificate included
                </span>
              </div>
            </div>
          </div>

          <div className="hero-right-col">
            <div className="meta-box-2x2">
              <div className="meta-cell">
                <Calendar size={16} className="meta-icon" />
                <span>{formattedDate}</span>
              </div>
              <div className="meta-cell">
                <Clock size={16} className="meta-icon" />
                <span>7:30 PM IST</span>
              </div>
              <div className="meta-cell">
                <Hourglass size={16} className="meta-icon" />
                <span>90 Mins</span>
              </div>
              <div className="meta-cell">
                <Video size={16} className="meta-icon" />
                <span>Live Online</span>
              </div>
            </div>

            <div className="hero-visual-card">
              <div className="visual-top-row">
                <span className="visual-tool-chip">Claude · Make · Gamma</span>
                <span className="visual-brand-pill">EDULAMA</span>
              </div>

              <div className="visual-center-copy">
                <div className="visual-headline">
                  Don&apos;t Just Use AI.
                  <br />
                  <span className="visual-highlight-tag">Earn With AI</span>
                </div>
                <p className="visual-caption">
                  Watch a complete client-ready AI deliverable built &amp; packaged live.
                </p>
              </div>

              <div className="visual-bottom-row">
                <span className="visual-badge-pill">LIVE 90 Mins</span>
                <button
                  type="button"
                  className="visual-overview-btn"
                  onClick={onOpenDemoVideo}
                >
                  <PlayCircle size={15} />
                  Preview Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
