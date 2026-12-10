'use client';

import { Award, ChevronsRight } from 'lucide-react';

interface CertificateSectionProps {
  onReserveClick: (source: string) => void;
}

export default function CertificateSection({ onReserveClick }: CertificateSectionProps) {
  return (
    <section className="section theme-dark certificate-section">
      <div className="container">
        <div className="certificate-head">
          <h2 className="certificate-title">Get a certification of the workshop</h2>
          <p className="certificate-sub">
            Yes! You will be certified by{' '}
            <span className="certificate-accent">AI Tools &amp; Freelancing Mentors</span> which
            brings credibility to your certificate, resume &amp; client portfolio.
          </p>
        </div>

        <div className="certificate-frame">
          <div className="certificate-paper">
            <div className="certificate-main">
              <div className="cert-logo">
                <span className="cert-logo-text">EDU</span>
                <span className="cert-logo-badge">LAMA</span>
              </div>

              <div className="cert-heading">Certificate</div>
              <div className="cert-awarded">of Completion Awarded to</div>
              <div className="cert-name">Your Name</div>

              <p className="cert-desc">
                on successful completion of AI Freelancing &amp; Automation Workshop.
                <br />
                Holder of this certificate can:
              </p>

              <ul className="cert-bullets">
                <li>Build no-code AI workflows &amp; client automations</li>
                <li>Create client-ready pitch decks, copy &amp; research deliverables</li>
                <li>Package and pitch freelance AI services to businesses</li>
              </ul>

              <div className="cert-signatures">
                <div className="cert-sig-block">
                  <div className="cert-sig-script">EduLama Faculty</div>
                  <div className="cert-sig-line" />
                  <div className="cert-sig-label">Workshop Mentor</div>
                </div>
                <div className="cert-sig-block">
                  <div className="cert-sig-script">Verified</div>
                  <div className="cert-sig-line" />
                  <div className="cert-sig-label">EduLama Academic Team</div>
                </div>
              </div>
            </div>

            <div className="certificate-ribbon">
              <div className="cert-ribbon-title">
                AI FREELANCING &amp;
                <br />
                TOOLS WORKSHOP
              </div>

              <div className="cert-seal">
                <Award size={20} color="#f97316" />
                <div className="cert-seal-brand">EDULAMA</div>
                <div className="cert-seal-verified">Verified</div>
              </div>

              <div className="cert-issued">
                Issued on:
                <span>Live Batch Date</span>
              </div>
            </div>
          </div>
        </div>

        <div className="midpage-cta-wrap" style={{ marginTop: '36px' }}>
          <button
            type="button"
            className="btn-orange-wide"
            onClick={() => onReserveClick('certificate_cta')}
          >
            <ChevronsRight size={24} className="wide-btn-icon" />
            <span className="wide-btn-text">
              <strong>Start Your AI Freelancing Journey Now!</strong>
              <small>
                (Only <span className="strike-white">₹499</span> ₹9 + GST)
              </small>
            </span>
          </button>

          <div className="zigzag-divider-dark" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
