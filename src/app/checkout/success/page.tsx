'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, ArrowLeft, Loader2, Lock, RefreshCw } from 'lucide-react';
import DopamineCelebration from '../../../components/DopamineCelebration';
import PaymentSuccessView, { type ConfirmedRegistrationData } from '../../../components/PaymentSuccessView';

interface StatusApiResponse {
  verified?: boolean;
  status?: 'CREATED' | 'PAID' | 'FAILED' | 'REFUNDED';
  registrationId?: string;
  orderId?: string;
  paymentId?: string | null;
  receipt?: string | null;
  amountPaise?: number;
  currency?: string;
  paidAt?: string | null;
  paymentMethod?: string | null;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  companyName?: string | null;
  gstin?: string | null;
  workshopName?: string;
  workshopDate?: string;
  workshopTime?: string;
  workshopDuration?: string;
  emailStatus?: string;
  whatsappStatus?: string;
  error?: string;
}

const MAX_POLL_ATTEMPTS = 12;
const POLL_INTERVAL_MS = 2500;

function SuccessPageInner() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id')?.trim() || '';

  const [phase, setPhase] = useState<'confirming' | 'confirmed' | 'failed'>('confirming');
  const [showCelebration, setShowCelebration] = useState(true);
  const [pollCount, setPollCount] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedData, setConfirmedData] = useState<ConfirmedRegistrationData | null>(null);

  const fetchStatus = useCallback(async () => {
    if (!orderId) {
      setPhase('failed');
      setErrorMsg('Missing order ID. Please complete checkout to receive a verified registration.');
      return true;
    }

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, '');
    const statusEndpoint = backendUrl
      ? `${backendUrl}/payments/status/${encodeURIComponent(orderId)}`
      : `/api/payment-status?orderId=${encodeURIComponent(orderId)}`;

    try {
      const res = await fetch(statusEndpoint, { cache: 'no-store' });
      const data = (await res.json()) as StatusApiResponse;

      if (!res.ok) {
        setErrorMsg(data.error || 'Unable to verify payment status.');
        return false;
      }

      if (data.verified && data.status === 'PAID') {
        let cachedCustomer: Partial<ConfirmedRegistrationData> = {};
        try {
          const raw = sessionStorage.getItem(`edulama_order_${orderId}`);
          if (raw) cachedCustomer = JSON.parse(raw) as Partial<ConfirmedRegistrationData>;
        } catch {
          // Ignore storage errors
        }

        setConfirmedData({
          registrationId:
            data.registrationId ||
            `EDU-${orderId.replace(/^order_/, '').slice(0, 8).toUpperCase()}`,
          orderId: data.orderId || orderId,
          paymentId: data.paymentId || cachedCustomer.paymentId || 'Verified',
          receipt: data.receipt || cachedCustomer.receipt || `rcpt_${orderId}`,
          amountPaise: data.amountPaise ?? 5782,
          currency: data.currency || 'INR',
          paidAt: data.paidAt || null,
          paymentMethod: data.paymentMethod || null,
          customerName: data.customerName || cachedCustomer.customerName || 'Participant',
          customerEmail: data.customerEmail || cachedCustomer.customerEmail || '',
          customerPhone: data.customerPhone || cachedCustomer.customerPhone || '',
          companyName: data.companyName ?? cachedCustomer.companyName ?? null,
          gstin: data.gstin ?? cachedCustomer.gstin ?? null,
          workshopName: data.workshopName || 'AI Income & Career Accelerator',
          workshopDate: data.workshopDate || 'This Sunday',
          workshopTime: data.workshopTime || '7:30 PM IST',
          workshopDuration: data.workshopDuration || '90 Mins',
          emailStatus: data.emailStatus,
          whatsappStatus: data.whatsappStatus,
        });
        setPhase('confirmed');
        return true;
      }

      if (data.status === 'FAILED' || data.status === 'REFUNDED') {
        setPhase('failed');
        setErrorMsg(
          data.status === 'REFUNDED'
            ? 'This order has been refunded.'
            : 'Payment verification failed or was declined. Please retry checkout.'
        );
        return true;
      }

      return false;
    } catch {
      setErrorMsg('Network issue while confirming payment status.');
      return false;
    }
  }, [orderId]);

  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const poll = async (attempt: number) => {
      if (!active) return;
      setPollCount(attempt);
      const done = await fetchStatus();
      if (!active || done) return;

      if (attempt >= MAX_POLL_ATTEMPTS) {
        setPhase('failed');
        setErrorMsg(
          'Payment confirmation is taking longer than expected. If money was debited, click Check Status Again or contact contact@edulama.com.'
        );
        return;
      }

      timer = setTimeout(() => {
        void poll(attempt + 1);
      }, POLL_INTERVAL_MS);
    };

    void poll(1);

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
    };
  }, [fetchStatus]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-[#030A21] font-body antialiased">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 sm:h-16 max-w-4xl items-center justify-between gap-4 px-4 sm:px-8">
          <Link href="/" className="inline-flex items-center" aria-label="EduLama Home">
            <img src="/edulama-logo.png" alt="EduLama" className="h-5 sm:h-6 w-auto object-contain" />
          </Link>
        </div>
      </header>

      <main className="flex-1 px-4 sm:px-8 py-6 sm:py-10">
        {phase === 'confirming' && (
          <div className="max-w-xl mx-auto rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl shadow-lg text-center flex flex-col items-center gap-4">
            <Loader2 size={40} className="animate-spin text-light-primary" />
            <span className="font-mono text-xs uppercase tracking-wider text-light-primary">
              Verifying with Razorpay · Attempt {pollCount}/{MAX_POLL_ATTEMPTS}
            </span>
            <h1 className="font-headline text-headline-md font-extrabold text-light-on-surface">
              Confirming your payment...
            </h1>
            <p className="text-body-sm text-light-on-surface-variant">
              Please do not close this tab. We are verifying your transaction signature and capture
              status with our backend before confirming your seat.
            </p>
            {orderId && (
              <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-1.5 font-mono text-xs text-slate-600">
                Order ID: {orderId}
              </div>
            )}
          </div>
        )}

        {phase === 'failed' && (
          <div className="max-w-xl mx-auto rounded-2xl bg-light-surface-container-lowest border border-red-200 p-gutter-xl shadow-lg text-center flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-red-50 border border-red-200 flex items-center justify-center text-warning-red">
              <AlertCircle size={30} />
            </div>
            <h1 className="font-headline text-headline-md font-extrabold text-light-on-surface">
              Payment Not Confirmed Yet
            </h1>
            <p className="text-body-sm text-light-on-surface-variant">
              {errorMsg || 'We could not confirm this payment yet.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {orderId && (
                <button
                  type="button"
                  onClick={() => {
                    setPhase('confirming');
                    setErrorMsg('');
                    void fetchStatus();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#06123D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#040B29]"
                >
                  <RefreshCw size={15} />
                  <span>Check Status Again</span>
                </button>
              )}
              <Link
                href="/checkout"
                className="inline-flex items-center gap-1.5 rounded-lg border border-light-outline-variant bg-white px-4 py-2.5 text-sm font-semibold text-light-on-surface hover:bg-slate-50"
              >
                <ArrowLeft size={15} />
                <span>Return to Checkout</span>
              </Link>
            </div>
          </div>
        )}

        {phase === 'confirmed' && confirmedData && showCelebration && (
          <DopamineCelebration onComplete={() => setShowCelebration(false)} />
        )}

        {phase === 'confirmed' && confirmedData && <PaymentSuccessView data={confirmedData} />}
      </main>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-light-surface text-light-on-surface">
          <Loader2 size={32} className="animate-spin text-light-primary" />
        </div>
      }
    >
      <SuccessPageInner />
    </Suspense>
  );
}
