'use client';

import { ArrowRight } from 'lucide-react';

interface StickyMobileCtaProps {
  onReserveClick: (source: string) => void;
}

export default function StickyMobileCta({ onReserveClick }: StickyMobileCtaProps) {
  return (
    <div className="sticky-mobile-cta" role="region" aria-label="Quick workshop registration">
      <div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            color: '#f97316',
            fontSize: '1.15rem',
            lineHeight: 1.1,
          }}
        >
          ₹9 <span style={{ fontSize: '0.78rem', color: '#d4d4d8', fontWeight: 500 }}>+ GST</span>
        </div>
        <div style={{ fontSize: '0.72rem', color: '#a1a1aa' }}>Live 90-min AI Workshop</div>
      </div>

      <button
        type="button"
        className="btn-primary"
        style={{ padding: '12px 18px', fontSize: '0.88rem' }}
        onClick={() => onReserveClick('sticky_mobile')}
      >
        Reserve Seat
        <ArrowRight size={15} />
      </button>
    </div>
  );
}
