import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import SiteFooter from './SiteFooter';

interface LegalPageShellProps {
  title: string;
  updatedAt: string;
  children: ReactNode;
}

export default function LegalPageShell({
  title,
  updatedAt,
  children,
}: LegalPageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-body antialiased">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
          <Link href="/" className="inline-flex items-center" aria-label="EduLama Home">
            <img
              src="/edulama-logo.png"
              alt="EduLama"
              className="h-6 w-auto object-contain"
            />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#06123D] hover:underline"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-4xl px-6 py-12 sm:py-16">
        <div className="border-b border-slate-200 pb-6">
          <div className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
            Last Updated: {updatedAt}
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {title}
          </h1>
        </div>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
          {children}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
