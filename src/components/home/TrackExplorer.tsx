'use client';

import { useEffect, useRef, useState } from 'react';
import { APPLIED_TRACKS } from '../../data/homeData';

export default function TrackExplorer() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-4xl pl-8 sm:pl-12">
      {/* Hairline Vertical Timeline Rail — draws downward smoothly */}
      <div
        aria-hidden="true"
        className={`absolute left-[11px] sm:left-[17px] top-3 bottom-3 w-px bg-gradient-to-b from-[#06123D] via-indigo-300 to-slate-200 origin-top transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          revealed ? 'scale-y-100' : 'scale-y-0'
        }`}
      />

      <div className="divide-y divide-slate-200/80">
        {APPLIED_TRACKS.map((track, idx) => {
          const phaseNum = String(idx + 1).padStart(2, '0');
          const delayMs = idx * 240;

          return (
            <div
              key={track.id}
              style={{ transitionDelay: `${delayMs}ms` }}
              className={`relative py-5 sm:py-8 first:pt-1 sm:first:pt-2 last:pb-1 sm:last:pb-2 transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {/* Minimalist Phase Node */}
              <div
                style={{ transitionDelay: `${delayMs + 100}ms` }}
                className={`absolute -left-8 sm:-left-12 top-5 sm:top-8 first:top-1 sm:first:top-2 flex h-6 w-6 sm:h-9 sm:w-9 items-center justify-center rounded-full border bg-white font-mono text-[10px] sm:text-xs font-semibold transition-all duration-700 ${
                  revealed
                    ? 'border-[#06123D] text-[#06123D] scale-100'
                    : 'border-slate-300 text-slate-400 scale-75'
                }`}
              >
                {phaseNum}
              </div>

              <div className="grid gap-3 sm:gap-4 md:grid-cols-12 md:items-start md:gap-8">
                {/* Left: Phase Title & Summary */}
                <div className="md:col-span-5">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#312E81]">
                    Phase {phaseNum}
                  </div>
                  <h3 className="mt-1 sm:mt-1.5 font-display text-base sm:text-xl font-bold tracking-tight text-slate-950">
                    {track.title}
                  </h3>
                  <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-500">
                    {track.subtitle}
                  </p>
                </div>

                {/* Right: Minimal Modules + Outcome */}
                <div className="md:col-span-7 space-y-2.5 sm:space-y-3">
                  <ul className="space-y-1.5 sm:space-y-2">
                    {track.modules.map((mod) => (
                      <li
                        key={mod}
                        className="flex items-start gap-2 sm:gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <span className="mt-1.5 sm:mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#312E81]/60" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-sm border border-slate-200/80 bg-slate-50/80 px-3 py-2 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:pt-2 text-xs sm:text-sm text-slate-900">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#312E81]">
                      Result:{' '}
                    </span>
                    <span className="font-medium">{track.outcome}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
