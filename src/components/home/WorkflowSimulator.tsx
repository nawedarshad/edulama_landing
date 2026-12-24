'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Cpu, Sparkles, Terminal } from 'lucide-react';
import { ROLE_WORKFLOWS } from '../../data/homeData';

export default function WorkflowSimulator() {
  const [activeId, setActiveId] = useState<string>(ROLE_WORKFLOWS[0].id);
  const current = ROLE_WORKFLOWS.find((w) => w.id === activeId) ?? ROLE_WORKFLOWS[0];

  return (
    <div className="relative rounded-2xl border border-white/10 bg-[#0d0f14]/90 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl overflow-hidden">
      {/* Top subtle specular line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />

      {/* Role Selector Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-white/[0.02] px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span>Interactive Workflow Lab</span>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select role workflow">
          {ROLE_WORKFLOWS.map((item) => {
            const isActive = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-200'
                }`}
              >
                {item.role}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Workbench Body */}
      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-12">
        {/* Left: Input + 3-Step Pipeline */}
        <div className="space-y-5 lg:col-span-7">
          <div className="rounded-xl border border-white/[0.08] bg-black/40 p-4">
            <div className="mb-2 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-zinc-500">
              <span className="flex items-center gap-1.5">
                <Terminal size={12} className="text-amber-400" />
                Objective Brief
              </span>
              <span className="text-amber-400/90">{current.tag}</span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-200">
              &ldquo;{current.promptInput}&rdquo;
            </p>
          </div>

          <div className="space-y-2.5">
            {current.pipelineSteps.map((ps) => (
              <div
                key={ps.step}
                className="flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-colors hover:border-white/15"
              >
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-amber-500/10 text-amber-400">
                  <Cpu size={13} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">{ps.step}</span>
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                      {ps.tool}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">{ps.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Time Compression + Output Card */}
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-transparent p-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Execution Telemetry
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400 border border-emerald-500/20">
                <Sparkles size={11} />
                {current.speedup}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-white/[0.07] bg-black/30 p-3">
                <div className="text-[11px] text-zinc-500">Manual Baseline</div>
                <div className="mt-1 font-mono text-sm font-medium text-zinc-400 line-through">
                  {current.beforeTime}
                </div>
              </div>
              <div className="rounded-lg border border-amber-500/25 bg-amber-500/[0.07] p-3">
                <div className="flex items-center gap-1 text-[11px] text-amber-300/90">
                  <Clock size={11} />
                  With EduLama Stack
                </div>
                <div className="mt-1 font-mono text-sm font-semibold text-white">
                  {current.afterTime}
                </div>
              </div>
            </div>

            <div>
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Tools Orchestrated
              </div>
              <div className="flex flex-wrap gap-1.5">
                {current.stack.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.05] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <CheckCircle2 size={14} />
              <span>{current.deliverableTitle}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
              {current.deliverableSummary}
            </p>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-zinc-400">
              <span>{current.marketValue}</span>
              <span className="inline-flex items-center gap-1 font-medium text-amber-300">
                Built live in 25 min <ArrowRight size={11} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
