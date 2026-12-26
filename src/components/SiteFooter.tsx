import Link from 'next/link';
import { Mail } from 'lucide-react';

export default function SiteFooter() {
  return (
    <footer
      id="contact"
      className="border-t border-slate-200 bg-slate-50 text-slate-600 pt-16 pb-6 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Support Email */}
          <div className="space-y-4 md:col-span-5">
            <Link href="/" className="inline-flex items-center" aria-label="EduLama Home">
              <img
                src="/edulama-logo.png"
                alt="EduLama"
                className="h-7 w-auto object-contain"
              />
            </Link>

            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Mail size={14} className="shrink-0 text-[#06123D]" />
              <a
                href="mailto:contact@edulama.com"
                className="font-medium text-[#06123D] hover:underline"
              >
                contact@edulama.com
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="space-y-3 md:col-span-3">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900">
              Company
            </h3>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/#about" className="hover:text-[#06123D]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-[#06123D]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/bsiai" className="hover:text-[#06123D]">
                  BSIAI Live Workshop
                </Link>
              </li>
              <li>
                <Link href="/#curriculum" className="hover:text-[#06123D]">
                  What You Will Learn
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="font-semibold text-[#06123D] hover:underline">
                  Register Now (₹49)
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Policies */}
          <div className="space-y-3 md:col-span-4">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900">
              Legal &amp; Policies
            </h3>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link href="/privacy" className="hover:text-[#06123D]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#06123D]">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-[#06123D]">
                  Refund &amp; Cancellation Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-[#06123D]">
                  Earnings &amp; Educational Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright & Payment Partner Bar */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} EduLama Private Limited. All rights reserved.
          </span>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Payment Partner
            </span>
            <span className="h-3.5 w-px bg-slate-300" aria-hidden="true" />
            <img
              src="/razorpay-logo.svg"
              alt="Razorpay"
              className="h-5 w-auto object-contain"
              loading="lazy"
            />
          </div>
        </div>

        {/* BIG #CREATEIMPACT DISPLAY WORDMARK */}
        <div className="mt-8 overflow-hidden select-none text-center">
          <div className="font-display text-[clamp(1.75rem,9vw,8.75rem)] font-extrabold leading-none tracking-[-0.04em] text-[#06123D]/10 whitespace-nowrap">
            #CREATEIMPACT
          </div>
        </div>
      </div>
    </footer>
  );
}
