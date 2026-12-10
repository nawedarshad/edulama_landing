'use client';

import { CheckCircle2, ExternalLink } from 'lucide-react';
import { RESEARCH_REPORTS } from '../data/workshopData';

const WHY_JOIN_CARDS: string[] = [
  'Build AI workflows that draft client deliverables faster.',
  'Complete client research & competitor audits in 30 mins.',
  'Create client-ready pitch decks & proposals in minutes.',
  'Launch no-code AI automations with 0 technical knowledge.',
];

interface ResearchSectionProps {
  onReserveClick?: (source: string) => void;
}

export default function ResearchSection(_props: ResearchSectionProps) {
  return (
    <section id="research" className="section theme-light">
      <div className="container">
        <div className="why-join-block">
          <h2 className="why-join-title">Why join this workshop?</h2>

          <div className="why-join-grid">
            {WHY_JOIN_CARDS.map((text) => (
              <div key={text} className="why-join-card">
                <CheckCircle2 size={17} className="why-join-icon" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="research-centered-head">
          <h2 className="research-banner-title">
            The Future of Work Is Changing. Are Your Skills Keeping Up?
          </h2>
        </div>

        <div className="org-stats-row">
          {RESEARCH_REPORTS.map((item) => (
            <div key={item.id} className="org-stat-item">
              <div className="org-wordmark">{item.org}</div>
              <div className="org-red-stat">{item.figure}</div>
              <p className="org-stat-desc">{item.headline}</p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="org-report-link"
              >
                Read report
                <ExternalLink size={12} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
