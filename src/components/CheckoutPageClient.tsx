'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Script from 'next/script';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Globe,
  Loader2,
  Lock,
  Mail,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayFailureResponse {
  error?: {
    code?: string;
    description?: string;
    reason?: string;
  };
}

interface RazorpayInstance {
  open: () => void;
  on: (event: 'payment.failed', cb: (response: RazorpayFailureResponse) => void) => void;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  notes?: Record<string, string>;
  theme?: {
    color?: string;
  };
  handler: (response: RazorpaySuccessResponse) => void | Promise<void>;
  modal?: {
    ondismiss?: () => void;
  };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

const BASE_AMOUNT = 49;
const GST_RATE = 0.18;
const GST_AMOUNT = Number((BASE_AMOUNT * GST_RATE).toFixed(2)); // ₹8.82
const TOTAL_AMOUNT = Number((BASE_AMOUNT + GST_AMOUNT).toFixed(2)); // ₹57.82
const TOTAL_PAISE = Math.round(TOTAL_AMOUNT * 100); // 5782 paise (₹49 + 18% GST)
const WORKSHOP_DESCRIPTION = 'AI Income & Career Accelerator';

function getUpcomingBatchLabel() {
  const now = new Date();
  const daysUntilSunday = (7 - now.getDay()) % 7 || 7;
  const nextSunday = new Date(now);
  nextSunday.setDate(now.getDate() + daysUntilSunday);

  const dateStr = nextSunday.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return `${dateStr} · 7:30 PM IST`;
}

export default function CheckoutPageClient() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('Working Professional');
  const [needsGstInvoice, setNeedsGstInvoice] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [gstin, setGstin] = useState('');
  const [agreed, setAgreed] = useState(true);

  const [error, setError] = useState('');
  const [canRetry, setCanRetry] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [confirmingOrderId, setConfirmingOrderId] = useState('');

  const [batchLabel, setBatchLabel] = useState(() => getUpcomingBatchLabel());

  useEffect(() => {
    trackEvent('checkout_page_view', {
      total: TOTAL_AMOUNT,
      currency: 'INR',
      workshop: WORKSHOP_DESCRIPTION,
    });

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, '');
    if (!backendUrl) return;

    fetch(`${backendUrl}/cms/public/bsiai`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            workshop?: {
              batchDateLabel?: string;
              batchTimeLabel?: string;
            } | null;
          } | null
        ) => {
          const w = data?.workshop;
          if (w?.batchDateLabel && w?.batchTimeLabel) {
            setBatchLabel(`${w.batchDateLabel} · ${w.batchTimeLabel}`);
          } else if (w?.batchDateLabel) {
            setBatchLabel(w.batchDateLabel);
          }
        }
      )
      .catch(() => {
        // Keep fallback if backend is offline
      });
  }, []);

  const initiateRazorpayPayment = async () => {
    setError('');
    setCanRetry(false);

    const cleanPhone = phone.replace(/\D/g, '');
    if (fullName.trim().length < 2) {
      setError('Please enter your full name as you want it on your certificate.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address to receive your workshop link and GST invoice.');
      return;
    }
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit WhatsApp / mobile number.');
      return;
    }
    if (needsGstInvoice) {
      if (!companyName.trim()) {
        setError('Please enter your company or billing name for the GST invoice.');
        return;
      }
      if (gstin.trim().length !== 15) {
        setError('Please enter a valid 15-character GSTIN (or uncheck the GST invoice option).');
        return;
      }
    }
    if (!agreed) {
      setError('Please accept the workshop communication & refund policy to proceed.');
      return;
    }

    const razorpayKeyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    if (!razorpayKeyId) {
      setError('Payment gateway key is missing. Please contact contact@edulama.com.');
      return;
    }

    if (typeof window === 'undefined' || !window.Razorpay) {
      setError(
        'Razorpay checkout script is still loading or blocked by browser settings. Disable ad-blockers/popup blockers and click Retry Payment.'
      );
      setCanRetry(true);
      return;
    }

    setIsProcessing(true);
    trackEvent('checkout_order_creating', {
      amount_paise: TOTAL_PAISE,
      currency: 'INR',
      role,
    });

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, '');
      const createOrderEndpoint = backendUrl
        ? `${backendUrl}/payments/create-order`
        : '/api/create-order';
      const verifyEndpoint = backendUrl
        ? `${backendUrl}/payments/verify`
        : '/api/verify-payment';

      const orderRes = await fetch(createOrderEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: TOTAL_PAISE,
          currency: 'INR',
          receipt: `bsiai_${Date.now()}`,
          workshopSlug: 'bsiai',
          customer: {
            fullName: fullName.trim(),
            email: email.trim(),
            phone: cleanPhone,
            role,
            ...(needsGstInvoice ? { companyName: companyName.trim(), gstin: gstin.trim() } : {}),
          },
          notes: {
            workshop: WORKSHOP_DESCRIPTION,
            attendee_name: fullName.trim(),
            attendee_email: email.trim(),
            role,
            ...(needsGstInvoice ? { company_name: companyName.trim(), gstin: gstin.trim() } : {}),
          },
        }),
      });

      const orderData = (await orderRes.json()) as {
        order_id?: string;
        amount?: number;
        currency?: string;
        error?: string;
      };

      if (!orderRes.ok || !orderData.order_id) {
        setError(orderData.error || 'Unable to create payment order. Please retry.');
        setCanRetry(true);
        setIsProcessing(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: razorpayKeyId,
        amount: orderData.amount ?? TOTAL_PAISE,
        currency: orderData.currency ?? 'INR',
        name: 'EduLama',
        description: WORKSHOP_DESCRIPTION,
        order_id: orderData.order_id,
        prefill: {
          name: fullName.trim(),
          email: email.trim(),
          contact: `+91${cleanPhone}`,
        },
        notes: {
          workshop: WORKSHOP_DESCRIPTION,
          role,
          ...(needsGstInvoice ? { gstin: gstin.trim() } : {}),
        },
        theme: {
          color: '#06123D',
        },
        handler: async (response: RazorpaySuccessResponse) => {
          setIsConfirming(true);
          setConfirmingOrderId(response.razorpay_order_id);

          try {
            sessionStorage.setItem(
              `edulama_order_${response.razorpay_order_id}`,
              JSON.stringify({
                paymentId: response.razorpay_payment_id,
                customerName: fullName.trim(),
                customerEmail: email.trim(),
                customerPhone: cleanPhone,
                companyName: needsGstInvoice ? companyName.trim() : null,
                gstin: needsGstInvoice ? gstin.trim() : null,
              })
            );
          } catch {
            // Non-fatal if sessionStorage is unavailable
          }

          try {
            const verifyRes = await fetch(verifyEndpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = (await verifyRes.json()) as {
              verified?: boolean;
              order_id?: string;
              payment_id?: string;
              error?: string;
            };

            if (!verifyRes.ok || !verifyData.verified) {
              setIsConfirming(false);
              setError(
                verifyData.error ||
                'Payment signature verification failed. You can retry or contact contact@edulama.com.'
              );
              setCanRetry(true);
              setIsProcessing(false);
              return;
            }

            trackEvent('payment_success', {
              order_id: response.razorpay_order_id,
              payment_id: response.razorpay_payment_id,
              amount: TOTAL_AMOUNT,
              currency: 'INR',
            });

            router.push(
              `/checkout/success?order_id=${encodeURIComponent(
                verifyData.order_id || response.razorpay_order_id
              )}`
            );
          } catch {
            // On network blip after Razorpay callback, hand off to /checkout/success which polls backend
            router.push(
              `/checkout/success?order_id=${encodeURIComponent(response.razorpay_order_id)}`
            );
          }
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
            setCanRetry(true);
            setError(
              'Checkout was closed safely—no amount was charged. Click Retry Payment whenever you are ready.'
            );
            trackEvent('checkout_dismissed', { order_id: orderData.order_id });
          },
        },
      });

      rzp.on('payment.failed', (failureResp: RazorpayFailureResponse) => {
        setIsProcessing(false);
        setCanRetry(true);
        setError(
          `${failureResp?.error?.description || 'Payment failed.'} You can retry using UPI, Card, NetBanking, or Wallet.`
        );
        trackEvent('payment_failed', {
          code: failureResp?.error?.code,
          reason: failureResp?.error?.reason,
        });
      });

      try {
        rzp.open();
      } catch {
        setIsProcessing(false);
        setCanRetry(true);
        setError(
          'Your browser blocked the payment popup. Please allow popups for this site and click Retry Payment.'
        );
      }
    } catch {
      setIsProcessing(false);
      setCanRetry(true);
      setError('Unable to reach checkout server. Please check your connection and retry.');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await initiateRazorpayPayment();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-[#030A21] font-body antialiased">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

      {/* Minimal Distraction-Free Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/bsiai"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-500 transition hover:text-[#06123D]"
            >
              <ArrowLeft size={15} />
              <span className="hidden sm:inline">Back to Workshop</span>
              <span className="sm:hidden">Back</span>
            </Link>

            <span className="h-4 w-px bg-slate-200" aria-hidden="true" />

            <Link href="/" className="inline-flex items-center" aria-label="EduLama Home">
              <img
                src="/edulama-logo.png"
                alt="EduLama"
                className="h-5 sm:h-6 w-auto object-contain"
              />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 py-4 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          {!isConfirming ? (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-10 items-start">
              {/* MOBILE TOP PRICE + GST SUMMARY (Cream, No Border) */}
              <div className="lg:hidden rounded-md bg-[#EEF1FA] p-4 text-[#030A21] space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#312E81]">
                      ORDER SUMMARY
                    </div>
                    <div className="mt-0.5 font-display text-sm font-bold text-[#030A21] leading-snug">
                      {WORKSHOP_DESCRIPTION}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-slate-600">
                      {batchLabel} · 90 Mins
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-display text-xl font-extrabold text-[#06123D] tabular-nums">
                      ₹{TOTAL_AMOUNT.toFixed(2)}
                    </div>
                    <div className="font-mono text-[10px] text-slate-500">
                      Total Payable
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 font-mono text-[11px] text-slate-700">
                  <span>
                    Price: ₹{BASE_AMOUNT.toFixed(2)} + 18% GST (₹{GST_AMOUNT.toFixed(2)})
                  </span>
                  <span className="font-bold text-[#06123D]">₹{TOTAL_AMOUNT.toFixed(2)}</span>
                </div>
              </div>

              {/* LEFT COLUMN: SINGLE CLEAN FORM SURFACE */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  className="rounded-md border border-slate-200 bg-white p-4 sm:p-8 shadow-xs space-y-5 sm:space-y-6"
                >
                  <div className="border-b border-slate-100 pb-4 sm:pb-5">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#312E81]">
                      INSTANT SEAT RESERVATION
                    </div>
                    <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#030A21]">
                      Complete your registration
                    </h1>
                    <p className="mt-1 text-xs sm:text-sm text-slate-500">
                      Your workshop joining link and tax invoice are delivered immediately after
                      verification.
                    </p>
                  </div>

                  {/* Attendee Fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="checkout-name"
                          className="text-xs font-semibold text-[#030A21]"
                        >
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <span className="text-[11px] text-slate-400">
                          Printed on certificate
                        </span>
                      </div>
                      <input
                        id="checkout-name"
                        type="text"
                        required
                        placeholder="e.g. Aarav Sharma"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 text-sm text-[#030A21] placeholder:text-slate-400 transition focus:border-[#06123D] focus:outline-none focus:ring-2 focus:ring-[#06123D]/10"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-email"
                        className="block text-xs font-semibold text-[#030A21]"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="checkout-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 text-sm text-[#030A21] placeholder:text-slate-400 transition focus:border-[#06123D] focus:outline-none focus:ring-2 focus:ring-[#06123D]/10"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="checkout-phone"
                        className="block text-xs font-semibold text-[#030A21]"
                      >
                        WhatsApp / Mobile <span className="text-red-500">*</span>
                      </label>
                      <div className="flex">
                        <span className="inline-flex h-11 items-center rounded-l-sm border border-r-0 border-slate-300 bg-slate-50 px-3 font-mono text-xs font-medium text-slate-600">
                          +91
                        </span>
                        <input
                          id="checkout-phone"
                          type="tel"
                          required
                          maxLength={10}
                          placeholder="9876543210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                          className="h-11 w-full rounded-r-sm border border-slate-300 bg-white px-3.5 text-sm text-[#030A21] placeholder:text-slate-400 transition focus:border-[#06123D] focus:outline-none focus:ring-2 focus:ring-[#06123D]/10"
                        />
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Please enter your active WhatsApp number — all workshop links and reminders will be sent here.
                      </p>
                    </div>

                    <div className="sm:col-span-2 space-y-1.5">
                      <label
                        htmlFor="checkout-role"
                        className="block text-xs font-semibold text-[#030A21]"
                      >
                        Current Background
                      </label>
                      <select
                        id="checkout-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="h-11 w-full rounded-sm border border-slate-300 bg-white px-3.5 text-sm text-[#030A21] transition focus:border-[#06123D] focus:outline-none focus:ring-2 focus:ring-[#06123D]/10"
                      >
                        <option value="Working Professional">Working Professional</option>
                        <option value="Student / Recent Graduate">
                          Student / Recent Graduate
                        </option>
                        <option value="Freelancer / Consultant">Freelancer / Consultant</option>
                        <option value="Founder / Business Owner">
                          Founder / Business Owner
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Optional Business GST Invoice */}
                  <div className="border-t border-slate-100 pt-4">
                    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={needsGstInvoice}
                        onChange={(e) => setNeedsGstInvoice(e.target.checked)}
                        className="h-4 w-4 rounded-sm border-slate-300 text-[#06123D] focus:ring-[#06123D]"
                      />
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-700">
                        <Building2 size={14} className="text-[#06123D]" />
                        <span>I need a GST Tax Invoice with company GSTIN</span>
                      </span>
                    </label>

                    {needsGstInvoice && (
                      <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 rounded-sm border border-slate-200 bg-slate-50 p-4">
                        <div className="space-y-1">
                          <label
                            htmlFor="gst-company"
                            className="block text-xs font-medium text-slate-700"
                          >
                            Company Legal Name
                          </label>
                          <input
                            id="gst-company"
                            type="text"
                            placeholder="Acme Labs Pvt Ltd"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            className="h-10 w-full rounded-sm border border-slate-300 bg-white px-3 text-sm text-[#030A21] focus:border-[#06123D] focus:outline-none"
                          />
                        </div>
                        <div className="space-y-1">
                          <label
                            htmlFor="gst-number"
                            className="block text-xs font-medium text-slate-700"
                          >
                            15-Digit GSTIN
                          </label>
                          <input
                            id="gst-number"
                            type="text"
                            maxLength={15}
                            placeholder="27ABCDE1234F1Z5"
                            value={gstin}
                            onChange={(e) => setGstin(e.target.value.toUpperCase())}
                            className="h-10 w-full rounded-sm border border-slate-300 bg-white px-3 font-mono text-sm text-[#030A21] uppercase focus:border-[#06123D] focus:outline-none"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Consent + Payment Action */}
                  <div className="border-t border-slate-100 pt-5 space-y-4">
                    <label className="flex items-start gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded-sm border-slate-300 text-[#06123D] focus:ring-[#06123D]"
                      />
                      <span className="text-xs text-slate-500 leading-relaxed">
                        I agree to receive my workshop joining link via email &amp; WhatsApp and
                        accept EduLama&apos;s refund &amp; participation policy.
                      </span>
                    </label>

                    {error && (
                      <div
                        role="alert"
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-medium text-red-700"
                      >
                        <span>{error}</span>
                        {canRetry && (
                          <button
                            type="button"
                            onClick={initiateRazorpayPayment}
                            disabled={isProcessing}
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-[#06123D] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#040B29]"
                          >
                            <RefreshCw size={12} />
                            <span>Retry Payment</span>
                          </button>
                        )}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="inline-flex h-12 sm:h-13 w-full items-center justify-center gap-2 rounded-sm bg-[#06123D] px-6 font-display text-sm sm:text-base font-bold text-white shadow-sm transition hover:bg-[#040B29] active:scale-[0.99] disabled:opacity-60 tabular-nums"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Connecting to Razorpay...</span>
                        </>
                      ) : (
                        <>
                          <Lock size={15} />
                          <span>Pay ₹{TOTAL_AMOUNT.toFixed(2)} Securely</span>
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>

                    {/* Payment Partner Strip */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1 text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <CreditCard size={13} className="text-slate-500" />
                        <span>UPI · Cards · NetBanking · Wallets</span>
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="uppercase tracking-wider text-[10px]">Secured by</span>
                        <img
                          src="/razorpay-logo.svg"
                          alt="Razorpay"
                          className="h-4 w-auto object-contain"
                        />
                      </div>
                    </div>
                  </div>
                </form>

                {/* MOBILE BOTTOM: INCLUDED WITH YOUR SEAT + GUARANTEE (No BG, No Border) */}
                <div className="lg:hidden mt-5 space-y-5 px-1">
                  <div className="text-[#030A21] space-y-2.5">
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#312E81]">
                      INCLUDED WITH YOUR SEAT
                    </div>
                    <div className="space-y-2">
                      {[
                        '90-minute live instructor-led session + Q&A',
                        'Live digital product & workflow build',
                        'Prompt framework & automation starter pack',
                        'Free EduLama completion certificate',
                      ].map((item) => (
                        <div key={item} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 size={14} className="mt-0.5 text-emerald-600 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-4 text-xs text-slate-600 space-y-1.5">
                    <div className="flex items-center gap-2 font-semibold text-[#030A21]">
                      <ShieldCheck size={15} className="text-emerald-600 shrink-0" />
                      <span>100% Transparent Registration Guarantee</span>
                    </div>
                    <p className="leading-relaxed text-slate-600">
                      One-time payment of ₹{TOTAL_AMOUNT.toFixed(2)} with no recurring charges.
                      Full refund or free batch transfer if rescheduled.
                    </p>
                    <div className="flex items-center gap-1.5 pt-0.5 font-mono text-[11px] text-[#06123D]">
                      <Mail size={12} />
                      <span>contact@edulama.com</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: STICKY DESKTOP ORDER SUMMARY (Cream, No Border) */}
              <aside className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24 space-y-4">
                <div className="rounded-md bg-[#EEF1FA] p-5 sm:p-7 text-[#030A21] space-y-5">
                  <div className="space-y-2 border-b border-[#06123D]/10 pb-4">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#312E81]">
                      <Sparkles size={11} className="text-[#06123D]" />
                      <span>ORDER SUMMARY</span>
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#030A21]">
                      {WORKSHOP_DESCRIPTION}
                    </h2>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1 font-mono text-[11px] text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={12} className="text-[#06123D]" />
                        {batchLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={12} className="text-[#06123D]" />
                        90 Mins
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Globe size={12} className="text-[#06123D]" />
                        English
                      </span>
                    </div>
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-2.5 border-b border-[#06123D]/10 pb-4 text-xs sm:text-sm">
                    <div className="flex items-center justify-between text-slate-600">
                      <span>{WORKSHOP_DESCRIPTION}</span>
                      <span className="font-mono text-[#030A21] tabular-nums">
                        ₹{BASE_AMOUNT.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-600">
                      <span>GST (18%)</span>
                      <span className="font-mono text-[#030A21] tabular-nums">
                        ₹{GST_AMOUNT.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between pt-2.5 border-t border-[#06123D]/10">
                      <div>
                        <span className="font-display text-sm sm:text-base font-bold text-[#030A21]">
                          Total Payable
                        </span>
                        <div className="font-mono text-[10px] text-slate-500">
                          ₹{BASE_AMOUNT} + 18% GST · One-time
                        </div>
                      </div>
                      <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#06123D] tabular-nums">
                        ₹{TOTAL_AMOUNT.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Included Highlights */}
                  <div className="space-y-2">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      INCLUDED WITH YOUR SEAT
                    </div>
                    {[
                      '90-minute live instructor-led session + Q&A',
                      'Live digital product & workflow build',
                      'Prompt framework & automation starter pack',
                      'Free EduLama completion certificate',
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 size={14} className="mt-0.5 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Minimal Trust Note (No Border) */}
                <div className="hidden lg:flex flex-col gap-1.5 rounded-md bg-[#EEF1FA] p-4 text-xs text-slate-600">
                  <div className="flex items-center gap-2 font-semibold text-[#030A21]">
                    <ShieldCheck size={15} className="text-emerald-600" />
                    <span>100% Transparent Registration Guarantee</span>
                  </div>
                  <p className="leading-relaxed text-slate-500">
                    One-time payment of ₹{TOTAL_AMOUNT.toFixed(2)} with no recurring charges. Full
                    refund or free batch transfer if rescheduled.
                  </p>
                  <div className="flex items-center gap-1.5 pt-0.5 font-mono text-[11px] text-[#06123D]">
                    <Mail size={12} />
                    <span>contact@edulama.com</span>
                  </div>
                </div>
              </aside>
            </div>
          ) : (
            /* CONFIRMING PAYMENT VIEW (NEVER SHOWS SUCCESS UNTIL BACKEND VERIFIES) */
            <div className="mx-auto max-w-md rounded-md border border-slate-200 bg-white p-8 shadow-lg flex flex-col items-center gap-3.5 text-center">
              <Loader2 size={36} className="animate-spin text-[#06123D]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#312E81]">
                Verifying Payment
              </span>
              <h1 className="font-display text-2xl font-extrabold text-[#030A21]">
                Confirming your payment...
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Please wait while we verify your Razorpay payment signature and confirm your seat.
              </p>
              {confirmingOrderId && (
                <div className="rounded-sm border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-[11px] text-slate-600">
                  Order ID: {confirmingOrderId}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
