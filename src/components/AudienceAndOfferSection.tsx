import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Laptop,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { AUDIENCE_GROUPS } from '../data/workshopData';

interface AudienceAndOfferSectionProps {
  onReserveClick: (source: string) => void;
}

export default function AudienceAndOfferSection({
  onReserveClick,
}: AudienceAndOfferSectionProps) {
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + 2);
  const dateLabel = nextDate.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="section theme-dark">
      <div className="container">
        <div className="kicker">
          <span className="kicker-line" />
          WHO SHOULD ATTEND
        </div>

        <h2 className="section-title">Designed for Practical Learners Across Roles</h2>

        <div className="audience-grid">
          {AUDIENCE_GROUPS.map((group) => (
            <div key={group.title} className="audience-card">
              <h3>{group.title}</h3>
              <p>{group.desc}</p>
            </div>
          ))}
        </div>

        <div className="details-offer-grid">
          <div className="details-card">
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700 }}>Session Logistics</h3>
            <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem', marginTop: '6px' }}>
              Everything you need to attend comfortably from anywhere.
            </p>

            <div className="details-grid">
              <div className="detail-item">
                <div className="detail-icon">
                  <Calendar size={18} />
                </div>
                <div>
                  <div className="detail-label">Date</div>
                  <div className="detail-value">{dateLabel}</div>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <Clock size={18} />
                </div>
                <div>
                  <div className="detail-label">Time &amp; Duration</div>
                  <div className="detail-value">7:30 PM IST · 90 Minutes</div>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <Video size={18} />
                </div>
                <div>
                  <div className="detail-label">Format</div>
                  <div className="detail-value">Live Online Interactive Session</div>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <Laptop size={18} />
                </div>
                <div>
                  <div className="detail-label">Requirements</div>
                  <div className="detail-value">Laptop / Phone + Internet</div>
                </div>
              </div>
            </div>
          </div>

          <div className="offer-card">
            <div>
              <div className="kicker">
                <span className="kicker-line" />
                REGISTRATION FEE
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '10px',
                  marginTop: '14px',
                }}
              >
                <span className="hero-price" style={{ fontSize: '2.4rem' }}>
                  ₹9
                </span>
                <span className="hero-price-gst">+ applicable GST (one-time)</span>
              </div>

              <ul className="offer-includes">
                <li>
                  <CheckCircle2 size={16} />
                  <span>90-minute live AI Side Income Masterclass</span>
                </li>
                <li>
                  <CheckCircle2 size={16} />
                  <span>25-minute live practical deliverable demonstration</span>
                </li>
                <li>
                  <CheckCircle2 size={16} />
                  <span>Client-finding &amp; portfolio roadmap walkthrough</span>
                </li>
                <li>
                  <CheckCircle2 size={16} />
                  <span>WhatsApp &amp; email joining reminders</span>
                </li>
              </ul>
            </div>

            <div>
              <button
                type="button"
                className="btn-primary"
                style={{ width: '100%' }}
                onClick={() => onReserveClick('offer_card')}
              >
                Reserve Your Seat · ₹9
                <ArrowRight size={17} />
              </button>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  fontSize: '0.8rem',
                  color: 'var(--ink-muted)',
                  marginTop: '12px',
                }}
              >
                <ShieldCheck size={15} color="#059669" />
                Transparent pricing · Razorpay / Cashfree verified checkout flow
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
