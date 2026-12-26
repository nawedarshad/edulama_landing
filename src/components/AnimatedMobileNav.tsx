'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface MobileNavLink {
  label: string;
  href: string;
}

interface AnimatedMobileNavProps {
  links: MobileNavLink[];
  ctaHref: string;
  ctaLabel?: string;
  onCtaClick?: () => void;
  variant?: 'indigo' | 'blue';
}

export function AnimatedMenuButton({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={isOpen}
      className="relative inline-flex lg:hidden h-9 w-9 flex-col items-center justify-center gap-[5px] rounded-lg border border-slate-200 bg-white/90 transition-colors hover:bg-slate-50 active:scale-95"
    >
      <span
        className={`block h-[1.5px] w-4 rounded-full bg-slate-900 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-y-[3.25px] rotate-45' : ''
        }`}
      />
      <span
        className={`block h-[1.5px] w-4 rounded-full bg-slate-900 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? '-translate-y-[3.25px] -rotate-45' : ''
        }`}
      />
    </button>
  );
}

export function AnimatedMobileDrawer({
  isOpen,
  onClose,
  links,
  ctaHref,
  ctaLabel = 'Register Now',
  onCtaClick,
  variant = 'indigo',
}: AnimatedMobileNavProps & { isOpen: boolean; onClose: () => void }) {
  const accentBg =
    variant === 'indigo'
      ? 'bg-[#06123D] hover:bg-[#040B29]'
      : 'bg-[#365CFF] hover:opacity-95';

  return (
    <div
      className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isOpen
          ? 'grid-rows-[1fr] opacity-100 border-t border-slate-200/80'
          : 'grid-rows-[0fr] opacity-0 pointer-events-none'
      }`}
    >
      <div className="overflow-hidden bg-white/95 backdrop-blur-xl">
        <nav
          aria-label="Mobile navigation"
          className="mx-auto max-w-7xl px-4 pt-3 pb-4 flex flex-col gap-1"
        >
          {links.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              style={{ transitionDelay: isOpen ? `${idx * 35}ms` : '0ms' }}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-all duration-300 hover:bg-slate-50 hover:text-slate-950 ${
                isOpen ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
              }`}
            >
              <span>{item.label}</span>
              <span className="text-[11px] text-slate-400">↗</span>
            </a>
          ))}

          <div
            style={{ transitionDelay: isOpen ? `${links.length * 35}ms` : '0ms' }}
            className={`mt-2 pt-2 border-t border-slate-100 transition-all duration-300 ${
              isOpen ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'
            }`}
          >
            <Link
              href={ctaHref}
              onClick={() => {
                onClose();
                onCtaClick?.();
              }}
              className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold text-white transition ${accentBg}`}
            >
              <span>{ctaLabel}</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}

export function useMobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  return {
    isOpen,
    toggle: () => setIsOpen((prev) => !prev),
    close: () => setIsOpen(false),
  };
}
