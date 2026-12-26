'use client';

import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import ResearchSection from './ResearchSection';
import OpportunitySection from './OpportunitySection';
import ToolsAndToolkitSection from './ToolsAndToolkitSection';
import CurriculumSection from './CurriculumSection';
import AudienceAndOfferSection from './AudienceAndOfferSection';
import FaqAndFinalCta from './FaqAndFinalCta';
import CertificateSection from './CertificateSection';
import StickyMobileCta from './StickyMobileCta';
import CheckoutModal from './CheckoutModal';
import DemoVideoModal from './DemoVideoModal';
import { trackEvent } from '../utils/analytics';
import type { HeadlineVariantId } from '../data/workshopData';

export default function EduLamaLanding() {
  const [variantKey, setVariantKey] = useState<HeadlineVariantId>('C');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qVariant = params.get('variant')?.toUpperCase();
    const resolved: HeadlineVariantId =
      qVariant === 'A' || qVariant === 'B' || qVariant === 'C' ? qVariant : 'C';
    setVariantKey(resolved);
    trackEvent('landing_page_view', { variant: resolved });
  }, []);

  const handleReserveClick = (source: string) => {
    trackEvent('register_click', { source, variant: variantKey });
    setCheckoutOpen(true);
  };

  return (
    <div className="bsiai-minimal">
      <Navbar onReserveClick={handleReserveClick} />

      <main>
        <HeroSection
          variantKey={variantKey}
          onReserveClick={handleReserveClick}
          onOpenDemoVideo={() => setDemoModalOpen(true)}
        />
        <ResearchSection onReserveClick={handleReserveClick} />
        <OpportunitySection />
        <ToolsAndToolkitSection onReserveClick={handleReserveClick} />
        <CurriculumSection />
        <AudienceAndOfferSection onReserveClick={handleReserveClick} />
        <CertificateSection onReserveClick={handleReserveClick} />
        <FaqAndFinalCta onReserveClick={handleReserveClick} />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong style={{ color: '#ffffff' }}>EDULAMA</strong> · Practical AI Skills
            &amp; Side-Income Education
          </div>
          <div>Support: contact@edulama.com · All figures cited from original public reports.</div>
        </div>
      </footer>

      <StickyMobileCta onReserveClick={handleReserveClick} />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        variantKey={variantKey}
      />

      <DemoVideoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        onReserveClick={handleReserveClick}
      />
    </div>
  );
}
