import { Bot, Briefcase, Info, Palette, PenTool, Sparkles, type LucideIcon } from 'lucide-react';
import { OPPORTUNITY_PILLARS } from '../data/workshopData';

const ICON_MAP: Record<string, LucideIcon> = {
  content: PenTool,
  automation: Bot,
  design: Palette,
  support: Briefcase,
};

interface EarningRate {
  service: string;
  badge: string;
  rate: string;
  detail: string;
}

const GLOBAL_EARNING_RATES: EarningRate[] = [
  {
    service: 'AI Content & Copywriting',
    badge: 'Non-Technical',
    rate: '₹15k – ₹60k / mo',
    detail: 'Typical freelance retainers for ad scripts, blogs & email sequences',
  },
  {
    service: 'AI Pitch Decks & Design',
    badge: 'Non-Technical',
    rate: '$200 – $1,200',
    detail: 'Per-project rates on global marketplaces for decks & brand visuals',
  },
  {
    service: 'No-Code AI Automation',
    badge: 'Zero Coding',
    rate: '$500 – $2,500',
    detail: 'One-time setup fees for lead capture & business workflow automations',
  },
  {
    service: 'AI Lead Research & Ops',
    badge: 'Beginner-Friendly',
    rate: '₹25k – ₹80k / mo',
    detail: 'Ongoing prospect research & reporting support for B2B founders',
  },
];

export default function OpportunitySection() {
  return (
    <section id="opportunity" className="section theme-dark">
      <div className="container">
        {/* Global AI Earning Potential Row matching uploaded layout */}
        <div className="earning-showcase-block">
          <h2 className="earning-showcase-title">
            What people charge for AI freelance services worldwide
            <span className="earning-showcase-sub">
              {' '}
              — technical or non-technical doesn&apos;t matter
            </span>
          </h2>

          <div className="earning-stats-row">
            {GLOBAL_EARNING_RATES.map((item) => (
              <div key={item.service} className="earning-stat-item">
                <span className="earning-badge">{item.badge}</span>
                <div className="earning-service-name">{item.service}</div>
                <div className="earning-figure">{item.rate}</div>
                <p className="earning-detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="kicker">
          <span className="kicker-line" />
          THE OPPORTUNITY SHIFT
        </div>

        <h2 className="section-title">
          AI isn&apos;t just changing jobs. It&apos;s changing what&apos;s possible.
        </h2>

        <p className="section-lead">
          You don&apos;t necessarily need to become a programmer, data scientist or AI engineer to
          benefit from AI.
        </p>

        <div className="bridge-statement">
          &ldquo;What if I could use the same technology to create opportunities?&rdquo;
        </div>

        <div className="pillars-grid">
          {OPPORTUNITY_PILLARS.map((pillar) => {
            const Icon = ICON_MAP[pillar.id] || Sparkles;
            return (
              <div key={pillar.id} className="pillar-card">
                <div className="pillar-icon">
                  <Icon size={20} />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            );
          })}
        </div>

        <div className="transparency-note" role="note">
          <Info size={18} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--accent)' }} />
          <div>
            <strong>The opportunity is learning to solve real problems using AI.</strong> Figures
            above reflect typical freelance market ranges and are not guaranteed income. Finding
            clients, quality of execution, consistency, and market demand determine whether someone
            earns.
          </div>
        </div>
      </div>
    </section>
  );
}
