'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Layers, SlidersHorizontal } from 'lucide-react';
import { APPLIED_TRACKS } from '../../data/homeData';

export default function TrackExplorer() {
  const [selectedTrackId, setSelectedTrackId] = useState<string>(APPLIED_TRACKS[0].id);
  const [manualHoursPerWeek, setManualHoursPerWeek] = useState<number>(12);

  const selectedTrack =
    APPLIED_TRACKS.find((t) => t.id === selectedTrackId) ?? APPLIED_TRACKS[0];

  const hoursSavedPerWeek = Math.round(manualHoursPerWeek * 0.72);
  const hoursSavedPerYear = hoursSavedPerWeek * 50;

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Interactive Track Selector */}
      <div className="space-y-3 lg:col-span-5">
        {APPLIED_TRACKS.map((track) => {
          const isSelected = track.id === selectedTrack.id;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => setSelectedTrackId(track.id)}
              className={`w-full rounded-2xl border p-5 text-left transition-all ${
                isSelected
                  ? 'border-amber-500/40 bg-white/[0.06] shadow-[0_0_0_1px_rgba(245,158,11,0.18)]'
                  : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
                  {track.code}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  {track.tools.length} tools
                </span>
              </div>
              <h3 className="mt-1.5 font-display text-lg font-semibold text-white">
                {track.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">{track.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Right: Track Blueprint + Leverage Calculator */}
      <div className="flex flex-col justify-between gap-6 lg:col-span-7">
        <div className="rounded-2xl border border-white/10 bg-[#0d0f14] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-amber-300">
              <Layers size={12} />
              {selectedTrack.code} · SYLLABUS BLUEPRINT
            </span>
            <div className="flex flex-wrap gap-1.5">
              {selectedTrack.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-300"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-white">
            {selectedTrack.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{selectedTrack.subtitle}</p>

          <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Core Execution Modules
            </div>
            {selectedTrack.modules.map((mod) => (
              <div key={mod} className="flex items-start gap-3 text-sm text-zinc-200">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                <span>{mod}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                Tangible Track Outcome
              </div>
              <div className="mt-0.5 text-sm font-medium text-white">{selectedTrack.outcome}</div>
            </div>
            <Link
              href="/bsiai"
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              Preview Live
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* Interactive Weekly Leverage Estimator */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-[#0d0f14] to-[#12151d] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                <SlidersHorizontal size={13} className="text-amber-400" />
                <span>Personal Leverage Estimator</span>
              </div>
              <p className="mt-1 text-sm text-zinc-300">
                Weekly hours spent on repetitive research, drafting, or ops:{' '}
                <strong className="font-mono text-white">{manualHoursPerWeek} hrs/wk</strong>
              </p>
            </div>

            <div className="text-right">
              <div className="font-mono text-2xl font-bold text-amber-400">
                ~{hoursSavedPerYear} hrs/yr
              </div>
              <div className="text-xs text-zinc-400">
                Reclaimed ({hoursSavedPerWeek} hrs/wk at 72% automation)
              </div>
            </div>
          </div>

          <input
            type="range"
            min={4}
            max={30}
            step={1}
            value={manualHoursPerWeek}
            onChange={(e) => setManualHoursPerWeek(Number(e.target.value))}
            aria-label="Weekly repetitive hours"
            className="mt-4 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-white/10 accent-amber-400"
          />
          <div className="mt-2 flex justify-between font-mono text-[10px] text-zinc-500">
            <span>4 hrs/wk</span>
            <span>15 hrs/wk</span>
            <span>30 hrs/wk</span>
          </div>
        </div>
      </div>
    </div>
  );
}
