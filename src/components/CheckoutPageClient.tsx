'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Globe,
  Lock,
  Mail,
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

const BASE_PRICE = 9;
const GST_RATE = 0.18;
const GST_AMOUNT = Number((BASE_PRICE * GST_RATE).toFixed(2)); // 1.62
const TOTAL_AMOUNT = Number((BASE_PRICE + GST_AMOUNT).toFixed(2)); // 10.62
const TOTAL_PAISE = Math.round(TOTAL_AMOUNT * 100); // 1062 paise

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
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('Working Professional');
  const [needsGstInvoice, setNeedsGstInvoice] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [gstin, setGstin] = useState('');
  const [agreed, setAgreed] = useState(true);

  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [paymentId, setPaymentId] = useState('');
  const [orderId, setOrderId] = useState('');

  const batchLabel = getUpcomingBatchLabel();

  useEffect(() => {
    trackEvent('checkout_page_view', {
      base_price: BASE_PRICE,
      gst: GST_AMOUNT,
      total: TOTAL_AMOUNT,
      currency: 'INR',
    });
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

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
      setError('Payment gateway key is missing. Please contact support@edulama.in.');
      return;
    }

    if (typeof window === 'undefined' || !window.Razorpay) {
      setError('Razorpay checkout script is still loading. Please try again in a moment.');
      return;
    }

    setIsProcessing(true);
    trackEvent('checkout_order_creating', {
      amount_paise: TOTAL_PAISE,
      currency: 'INR',
      role,
    });

    try {
      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: TOTAL_PAISE,
          currency: 'INR',
          receipt: `bsiai_${Date.now()}`,
          notes: {
            workshop: 'BSIAI Live Workshop',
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
        setError(orderData.error || 'Unable to create payment order. Please try again.');
        setIsProcessing(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: razorpayKeyId,
        amount: orderData.amount ?? TOTAL_PAISE,
        currency: orderData.currency ?? 'INR',
        name: 'EduLama',
        description: 'BSIAI Live Workshop (₹9 + 18% GST)',
        order_id: orderData.order_id,
        prefill: {
          name: fullName.trim(),
          email: email.trim(),
          contact: `+91${cleanPhone}`,
        },
        notes: {
          role,
          ...(needsGstInvoice ? { gstin: gstin.trim() } : {}),
        },
        theme: {
          color: '#365CFF',
        },
        handler: async (response: RazorpaySuccessResponse) => {
          try {
            const verifyRes = await fetch('/api/verify-payment', {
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
              setError(
                verifyData.error ||
                  'Payment signature verification failed. If debited, contact support@edulama.in.'
              );
              setIsProcessing(false);
              return;
            }

            setOrderId(verifyData.order_id || response.razorpay_order_id);
            setPaymentId(verifyData.payment_id || response.razorpay_payment_id);
            setIsConfirmed(true);
            setIsProcessing(false);

            trackEvent('payment_success', {
              order_id: response.razorpay_order_id,
              payment_id: response.razorpay_payment_id,
              amount: TOTAL_AMOUNT,
              currency: 'INR',
            });
          } catch {
            setError('Network error while verifying payment. Please contact support@edulama.in.');
            setIsProcessing(false);
          }
        },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
            setError('Payment window was closed before completing checkout.');
            trackEvent('checkout_dismissed', { order_id: orderData.order_id });
          },
        },
      });

      rzp.on('payment.failed', (failureResp: RazorpayFailureResponse) => {
        setIsProcessing(false);
        setError(
          failureResp?.error?.description ||
            'Payment failed. Please try again or use another payment method.'
        );
        trackEvent('payment_failed', {
          code: failureResp?.error?.code,
          reason: failureResp?.error?.reason,
        });
      });

      rzp.open();
    } catch {
      setIsProcessing(false);
      setError('Unable to reach checkout server. Please check your connection and try again.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

      {/* Minimal Distraction-Free Checkout Header */}
      <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-md border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-gutter-md">
            <Link
              href="/bsiai"
              className="inline-flex items-center gap-1.5 text-body-sm font-medium text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              <ArrowLeft size={16} />
              <span>Back to Workshop</span>
            </Link>

            <span className="h-5 w-px bg-light-outline-variant" aria-hidden="true" />

            <Link href="/" className="inline-flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect width="28" height="28" rx="7" fill="#111318" />
                <path
                  d="M8 9.5H20M8 14H16.5M8 18.5H20"
                  stroke="#FAFAF8"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="19.5" cy="14" r="2" fill="#365CFF" />
              </svg>
              <span className="font-headline text-title-md text-light-on-surface">EduLama</span>
            </Link>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-trust-emerald-soft text-trust-emerald-text border border-emerald-200 font-mono text-[11px] font-semibold">
            <Lock size={12} />
            <span className="hidden sm:inline">256-BIT SSL · RAZORPAY SECURE</span>
            <span className="sm:hidden">SECURE</span>
          </div>
        </div>
      </header>

      <main className="flex-1 py-gutter-xl md:py-section-sm">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl">
          {!isConfirmed ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              {/* LEFT COLUMN: CHECKOUT FORM */}
              <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
                <div>
                  <span className="font-mono text-mono-sm text-light-primary uppercase">
                    STEP 1 OF 1 · INSTANT SEAT RESERVATION
                  </span>
                  <h1 className="mt-1 font-headline text-[28px] leading-[34px] sm:text-headline-lg font-extrabold text-light-on-surface">
                    Complete Your Registration
                  </h1>
                  <p className="mt-1 font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                    Your live workshop joining link and tax invoice will be sent immediately after
                    Razorpay payment verification.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
                  {/* Card 1: Attendee Information */}
                  <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-xs flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                      <h2 className="font-title text-title-md text-light-on-surface">
                        1. Attendee Details
                      </h2>
                      <span className="font-mono text-[11px] text-light-on-surface-variant">
                        Used for certificate &amp; joining link
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <div className="sm:col-span-2 flex flex-col gap-1.5">
                        <label
                          htmlFor="checkout-name"
                          className="font-label text-body-sm text-light-on-surface"
                        >
                          Full Name <span className="text-warning-red">*</span>
                        </label>
                        <input
                          id="checkout-name"
                          type="text"
                          required
                          placeholder="e.g. Aarav Sharma"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full rounded-lg border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="checkout-email"
                          className="font-label text-body-sm text-light-on-surface"
                        >
                          Email Address <span className="text-warning-red">*</span>
                        </label>
                        <input
                          id="checkout-email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full rounded-lg border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="checkout-phone"
                          className="font-label text-body-sm text-light-on-surface"
                        >
                          WhatsApp / Mobile <span className="text-warning-red">*</span>
                        </label>
                        <div className="flex">
                          <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-light-outline-variant bg-light-surface-container-low font-mono text-body-sm text-light-on-surface-variant">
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
                            className="w-full rounded-r-lg border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-2 flex flex-col gap-1.5">
                        <label
                          htmlFor="checkout-role"
                          className="font-label text-body-sm text-light-on-surface"
                        >
                          Current Background
                        </label>
                        <select
                          id="checkout-role"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          className="w-full rounded-lg border border-light-outline-variant bg-light-surface px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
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

                    {/* Optional Business GST Invoice Toggle */}
                    <div className="pt-gutter-sm border-t border-light-outline-variant">
                      <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={needsGstInvoice}
                          onChange={(e) => setNeedsGstInvoice(e.target.checked)}
                          className="h-4 w-4 rounded border-light-outline text-light-primary focus:ring-light-primary"
                        />
                        <span className="inline-flex items-center gap-1.5 font-body text-body-sm text-light-on-surface">
                          <Building2 size={15} className="text-light-primary" />
                          <span>I need a GST Tax Invoice with my company GSTIN</span>
                        </span>
                      </label>

                      {needsGstInvoice && (
                        <div className="mt-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-md rounded-lg bg-light-surface-container-low p-gutter-md border border-light-outline-variant">
                          <div className="flex flex-col gap-1">
                            <label
                              htmlFor="gst-company"
                              className="font-label text-[13px] text-light-on-surface"
                            >
                              Company Legal Name
                            </label>
                            <input
                              id="gst-company"
                              type="text"
                              placeholder="Acme Labs Pvt Ltd"
                              value={companyName}
                              onChange={(e) => setCompanyName(e.target.value)}
                              className="w-full rounded-md border border-light-outline-variant bg-white px-3 py-2 text-body-sm text-light-on-surface focus:border-light-primary focus:outline-none"
                            />
                          </div>
                          <div className="flex flex-col gap-1">
                            <label
                              htmlFor="gst-number"
                              className="font-label text-[13px] text-light-on-surface"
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
                              className="w-full rounded-md border border-light-outline-variant bg-white px-3 py-2 font-mono text-body-sm text-light-on-surface uppercase focus:border-light-primary focus:outline-none"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </section>

                  {/* Card 2: Razorpay Standard Checkout */}
                  <section className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-xs flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                      <h2 className="font-title text-title-md text-light-on-surface">
                        2. Secure Payment via Razorpay
                      </h2>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-trust-emerald-text bg-trust-emerald-soft px-2.5 py-0.5 rounded border border-emerald-200">
                        <CreditCard size={12} />
                        UPI · Cards · NetBanking
                      </span>
                    </div>

                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Clicking pay below creates a verified Razorpay order and opens the encrypted
                      Razorpay checkout modal supporting UPI (GPay, PhonePe, Paytm), Debit/Credit
                      Cards, NetBanking, and Wallets.
                    </p>

                    <label className="flex items-start gap-2.5 cursor-pointer select-none pt-1">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-light-outline text-light-primary focus:ring-light-primary"
                      />
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        I agree to receive the workshop joining link via email &amp; WhatsApp, and I
                        accept EduLama&apos;s transparent refund &amp; participation policy.
                      </span>
                    </label>

                    {error && (
                      <div
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-body-sm font-medium text-warning-red"
                      >
                        {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full h-14 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-electric-blue to-subtle-violet text-white font-label text-label-lg shadow-[0_12px_28px_-8px_rgba(54,92,255,0.55)] transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-60 tabular-nums"
                    >
                      {isProcessing ? (
                        <span>Connecting to Razorpay...</span>
                      ) : (
                        <>
                          <Lock size={16} />
                          <span>Pay ₹{TOTAL_AMOUNT.toFixed(2)} Securely</span>
                          <ArrowRight size={17} />
                        </>
                      )}
                    </button>

                    <p className="text-center font-mono text-[11px] text-light-on-surface-variant">
                      Powered by Razorpay Standard Checkout · Server-side HMAC-SHA256 verification
                    </p>
                  </section>
                </form>
              </div>

              {/* RIGHT COLUMN: STICKY ORDER SUMMARY */}
              <aside className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-gutter-md">
                <div className="relative overflow-hidden rounded-xl bg-dark-surface text-dark-on-surface border border-dark-outline-variant p-gutter-lg md:p-gutter-xl shadow-xl flex flex-col gap-gutter-lg">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-electric-blue via-subtle-violet to-emerald-400" />

                  <div className="flex flex-col gap-gutter-xs border-b border-dark-outline-variant pb-gutter-md">
                    <span className="inline-flex w-fit items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 font-mono text-[11px] font-semibold">
                      <Sparkles size={11} />
                      ORDER SUMMARY
                    </span>
                    <h2 className="mt-2 font-headline text-title-lg text-dark-on-surface">
                      Build Your Side Income Using AI — Live Workshop
                    </h2>
                    <div className="mt-2 flex flex-wrap gap-3 text-body-sm text-dark-on-surface-variant font-mono">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={13} className="text-dark-primary" />
                        {batchLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={13} className="text-dark-primary" />
                        90 Mins
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Globe size={13} className="text-dark-primary" />
                        English
                      </span>
                    </div>
                  </div>

                  {/* Price Breakdown (₹49 + 18% GST) */}
                  <div className="flex flex-col gap-3 border-b border-dark-outline-variant pb-gutter-md text-body-sm">
                    <div className="flex items-center justify-between text-dark-on-surface-variant">
                      <span>Live Workshop Registration</span>
                      <span className="font-mono text-dark-on-surface tabular-nums">
                        ₹{BASE_PRICE.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-dark-on-surface-variant">
                      <span>Applicable GST (18%)</span>
                      <span className="font-mono text-dark-on-surface tabular-nums">
                        ₹{GST_AMOUNT.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-dark-outline-variant">
                      <span className="font-title text-title-md text-dark-on-surface">
                        Total Payable
                      </span>
                      <span className="font-display text-2xl font-bold text-amber-300 tabular-nums">
                        ₹{TOTAL_AMOUNT.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Included Highlights */}
                  <div className="flex flex-col gap-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-dark-on-surface-variant">
                      INCLUDED WITH YOUR SEAT
                    </span>
                    {[
                      '90-minute live instructor-led session + Q&A',
                      '25-minute live digital product & workflow build',
                      'Prompt framework & automation starter pack',
                      'Verifiable EduLama participation certificate',
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2 text-body-sm">
                        <CheckCircle2 size={15} className="mt-0.5 text-emerald-400 shrink-0" />
                        <span className="text-dark-on-surface/90">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trust & Refund Policy Card */}
                <div className="rounded-xl bg-trust-emerald-soft border border-emerald-200 p-gutter-md flex flex-col gap-2">
                  <div className="flex items-center gap-2 font-label text-body-sm text-trust-emerald-text">
                    <ShieldCheck size={17} />
                    <span>100% Transparent Registration Guarantee</span>
                  </div>
                  <p className="text-body-sm text-trust-emerald-text/90">
                    One-time payment of ₹{TOTAL_AMOUNT.toFixed(2)} with no recurring subscription.
                    Full refund or free batch transfer if a session is rescheduled or you face a
                    verified technical issue joining.
                  </p>
                  <div className="flex items-center gap-1.5 text-[12px] font-mono text-trust-emerald-text pt-1">
                    <Mail size={13} />
                    <span>Support: support@edulama.in</span>
                  </div>
                </div>
              </aside>
            </div>
          ) : (
            /* CONFIRMED RECEIPT VIEW */
            <div className="max-w-2xl mx-auto rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-lg flex flex-col gap-gutter-lg text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-trust-emerald-soft border border-emerald-200 flex items-center justify-center text-trust-emerald">
                <CheckCircle2 size={34} />
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-trust-emerald-soft text-trust-emerald-text font-mono text-[11px] font-semibold">
                  PAYMENT VERIFIED &amp; SEAT CONFIRMED
                </span>
                <h1 className="mt-3 font-headline text-headline-md sm:text-headline-lg font-extrabold text-light-on-surface">
                  Your Workshop Seat Is Reserved!
                </h1>
                <p className="mt-2 font-body text-body-md text-light-on-surface-variant">
                  Thank you, <strong className="text-light-on-surface">{fullName}</strong>. Your
                  joining link and GST receipt have been prepared for{' '}
                  <strong className="text-light-on-surface">{email}</strong> and WhatsApp{' '}
                  <strong className="text-light-on-surface">+91 {phone}</strong>.
                </p>
              </div>

              <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-gutter-lg text-left flex flex-col gap-3 text-body-sm">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-light-on-surface-variant">
                    <FileText size={14} className="text-light-primary" />
                    Payment ID
                  </span>
                  <span className="font-mono font-semibold text-light-on-surface">{paymentId}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-light-on-surface-variant">Order ID</span>
                  <span className="font-mono text-light-on-surface">{orderId}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-light-on-surface-variant">Workshop Batch</span>
                  <span className="font-medium text-light-on-surface">{batchLabel}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-light-on-surface-variant">Base Fee</span>
                  <span className="font-mono text-light-on-surface">₹{BASE_PRICE.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-light-on-surface-variant">GST (18%)</span>
                  <span className="font-mono text-light-on-surface">₹{GST_AMOUNT.toFixed(2)}</span>
                </div>
                {needsGstInvoice && companyName && (
                  <div className="flex items-center justify-between">
                    <span className="text-light-on-surface-variant">GST Invoice Entity</span>
                    <span className="font-mono text-light-on-surface">
                      {companyName} ({gstin})
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between border-t border-light-outline-variant pt-2 font-semibold">
                  <span className="text-light-on-surface">Total Paid</span>
                  <span className="font-mono text-trust-emerald">₹{TOTAL_AMOUNT.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-gutter-md">
                <Link
                  href="/bsiai"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-light-primary text-white font-label text-label-lg"
                >
                  <ArrowLeft size={16} />
                  <span>Back to Workshop</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
