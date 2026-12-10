'use client';

import { ArrowRight, PlayCircle, X } from 'lucide-react';

interface DemoVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReserveClick: (source: string) => void;
}

export default function DemoVideoModal({
  isOpen,
  onClose,
  onReserveClick,
}: DemoVideoModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card" style={{ maxWidth: '560px' }}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close preview modal"
        >
          <X size={18} />
        </button>

        <div className="eyebrow" style={{ marginBottom: '12px' }}>
          <PlayCircle size={13} />
          WORKSHOP PREVIEW
        </div>

        <h2
          id="demo-modal-title"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.35rem',
            fontWeight: 700,
            marginBottom: '12px',
          }}
        >
          Inside the 25-Min Live Practical Demonstration
        </h2>

        <div
          style={{
            borderRadius: '14px',
            background: 'var(--light-surface)',
            border: '1px solid var(--light-border)',
            padding: '24px',
            marginBottom: '18px',
          }}
        >
          <p
            style={{
              fontSize: '0.94rem',
              color: 'var(--light-ink-secondary)',
              marginBottom: '12px',
            }}
          >
            Instead of slides and hype, Part 3 of the live workshop walks step-by-step through
            building a real client-ready deliverable:
          </p>
          <ul className="discover-list">
            <li>1. Taking a real small-business brief (content + lead research + workflow).</li>
            <li>2. Combining AI tools to produce the deliverable in under 20 minutes.</li>
            <li>3. Packaging, pricing, and pitching it as a repeatable freelance service.</li>
          </ul>
        </div>

        <button
          type="button"
          className="btn-primary"
          style={{ width: '100%' }}
          onClick={() => {
            onClose();
            onReserveClick('demo_video_modal');
          }}
        >
          Reserve Your Seat · ₹9 + GST
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}
