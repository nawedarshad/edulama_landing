'use client';

import { useState } from 'react';
import { ArrowRight, ChevronDown, Mail, ShieldCheck } from 'lucide-react';
import { FAQS } from '../data/workshopData';

interface FaqAndFinalCtaProps {
  onReserveClick: (source: string) => void;
}

export default function FaqAndFinalCta({ onReserveClick }: FaqAndFinalCtaProps) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <>
      <section id="faq" className="section theme-light">
        <div className="container">
          <div className="faq-layout">
            <div>
              <div className="kicker">
                <span className="kicker-line" />
                FAQS &amp; POLICIES
              </div>
              <h2 className="section-title" style={{ marginTop: '14px' }}>
                Clear Answers. No Hidden Terms.
              </h2>
              <p className="section-lead">
                We believe trust starts before registration—no fabricated screenshots, no
                artificial urgency, and clear disclaimers on what the workshop covers.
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
                  <ShieldCheck size={16} color="#10b981" />
                  Participant Support &amp; Refund Policy
                </div>
                <p>
                  Full refund or free batch transfer if a session is rescheduled or you experience a
                  verified joining issue.
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)' }}>
                  <Mail size={15} />
                  <span>contact@edulama.com</span>
                </div>
              </div>
            </div>

            <div className="faq-list">
              {FAQS.map((item, index) => {
                const isOpen = openIdx === index;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-question"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIdx(isOpen ? -1 : index)}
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

      <section className="section theme-dark">
        <div className="container">
          <div className="final-cta-box">
            <div className="kicker" style={{ justifyContent: 'center' }}>
              <span className="kicker-line" />
              EDULAMA LIVE WORKSHOP
            </div>
            <h2 className="section-title" style={{ margin: '18px auto 0' }}>
              Don&apos;t just watch AI change the world. Learn how to use it.
            </h2>

            <p className="positioning-quote">
              &ldquo;The future belongs to people who know how to use AI — not just people who know
              AI exists.&rdquo;
            </p>

            <div style={{ marginTop: '30px' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onReserveClick('final_cta')}
              >
                Reserve Your Seat · ₹9 + GST
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
