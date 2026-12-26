'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  FileText,
  Mail,
  MessageCircle,
  Share2,
  ShieldCheck,
  Video,
} from 'lucide-react';

export interface ConfirmedRegistrationData {
  registrationId: string;
  orderId: string;
  paymentId: string;
  receipt: string;
  amountPaise: number;
  currency: string;
  paidAt?: string | null;
  paymentMethod?: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  companyName?: string | null;
  gstin?: string | null;
  workshopName: string;
  workshopDate: string;
  workshopTime: string;
  workshopDuration: string;
  emailStatus?: string;
  whatsappStatus?: string;
}

function getNextSundayDates() {
  const now = new Date();
  const day = now.getDay();
  const daysUntilSunday = day === 0 ? 7 : 7 - day;
  const nextSunday = new Date(now);
  nextSunday.setDate(now.getDate() + daysUntilSunday);

  const dateLabel = nextSunday.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  // 7:30 PM IST (UTC+5:30) = 14:00 UTC, 90 mins = 15:30 UTC
  const yyyy = nextSunday.getFullYear();
  const mm = String(nextSunday.getMonth() + 1).padStart(2, '0');
  const dd = String(nextSunday.getDate()).padStart(2, '0');
  const startUtc = `${yyyy}${mm}${dd}T140000Z`;
  const endUtc = `${yyyy}${mm}${dd}T153000Z`;

  return { dateLabel, startUtc, endUtc };
}

function buildGoogleCalendarUrl(data: ConfirmedRegistrationData, fallbackDate: { startUtc: string; endUtc: string }) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${data.workshopName} — EduLama Live Workshop`,
    dates: `${fallbackDate.startUtc}/${fallbackDate.endUtc}`,
    details: [
      `Registration ID: ${data.registrationId}`,
      `Order ID: ${data.orderId}`,
      `Payment ID: ${data.paymentId}`,
      '',
      'How to Join:',
      'Your unique Zoom/Google Meet joining link will be sent via Email and WhatsApp 30 minutes before the workshop starts.',
      'Support: contact@edulama.com',
    ].join('\n'),
    location: 'Live Online (Zoom / Google Meet — Link sent 30 mins prior)',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadPrintableReceipt(data: ConfirmedRegistrationData, displayDate: string) {
  const amountFormatted = (data.amountPaise / 100).toFixed(2);
  const paidDateStr = data.paidAt
    ? new Date(data.paidAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    : new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>EduLama Tax Receipt - ${data.registrationId}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0f172a; margin: 40px; line-height: 1.5; }
    .card { max-width: 720px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; padding: 32px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #06123d; padding-bottom: 16px; margin-bottom: 24px; }
    .brand { font-size: 22px; font-weight: 800; color: #06123d; }
    .badge { background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; font-size: 14px; }
    .label { color: #64748b; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; }
    .val { font-weight: 600; margin-top: 2px; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px; }
    th, td { text-align: left; padding: 12px; border-bottom: 1px solid #e2e8f0; }
    th { background: #f8fafc; color: #475569; font-size: 12px; text-transform: uppercase; }
    .total { font-size: 16px; font-weight: 800; color: #06123d; }
    .footer { margin-top: 28px; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; padding-top: 16px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div>
        <div class="brand">EduLama Technologies</div>
        <div style="font-size:12px;color:#475569;">Official Payment Receipt &amp; Seat Confirmation</div>
      </div>
      <span class="badge">PAID &amp; VERIFIED</span>
    </div>
    <div class="grid">
      <div>
        <div class="label">Billed To</div>
        <div class="val">${data.customerName}</div>
        <div>${data.customerEmail}</div>
        <div>+91 ${data.customerPhone}</div>
        ${data.companyName ? `<div>${data.companyName}${data.gstin ? ` · GSTIN: ${data.gstin}` : ''}</div>` : ''}
      </div>
      <div>
        <div class="label">Transaction Details</div>
        <div><strong>Registration ID:</strong> ${data.registrationId}</div>
        <div><strong>Receipt #:</strong> ${data.receipt}</div>
        <div><strong>Order ID:</strong> ${data.orderId}</div>
        <div><strong>Payment ID:</strong> ${data.paymentId}</div>
        <div><strong>Paid At:</strong> ${paidDateStr} IST</div>
      </div>
    </div>
    <table>
      <thead>
        <tr>
          <th>Workshop / Program</th>
          <th>Schedule</th>
          <th>Duration</th>
          <th>Amount (${data.currency})</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>${data.workshopName}</strong></td>
          <td>${displayDate} · ${data.workshopTime}</td>
          <td>${data.workshopDuration}</td>
          <td>₹${amountFormatted}</td>
        </tr>
        <tr>
          <td colspan="3" style="text-align:right;" class="total">Total Paid (${data.currency})</td>
          <td class="total">₹${amountFormatted}</td>
        </tr>
      </tbody>
    </table>
    <div class="footer">
      Support: contact@edulama.com · Live joining link is dispatched via Email and WhatsApp 30 minutes prior to session start.
    </div>
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `EduLama-Receipt-${data.registrationId}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export default function PaymentSuccessView({ data }: { data: ConfirmedRegistrationData }) {
  const [copiedLink, setCopiedLink] = useState(false);
  const { dateLabel, startUtc, endUtc } = getNextSundayDates();
  const displayDate = data.workshopDate || dateLabel;
  const amountFormatted = (data.amountPaise / 100).toFixed(2);
  const calendarUrl = buildGoogleCalendarUrl(data, { startUtc, endUtc });

  const shareUrl = 'https://edulama.com/bsiai';
  const shareText = `I just registered for EduLama's ${data.workshopName} (${displayDate}, ${data.workshopTime}) for ₹49 + GST! Join me here: ${shareUrl}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4 sm:space-y-6">
      {/* 1. HERO CONFIRMATION CARD */}
      <section className="rounded-md border border-slate-200 bg-white p-5 sm:p-8 text-center shadow-xs space-y-4">
        <div className="mx-auto flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
          <CheckCircle2 size={28} className="sm:h-8 sm:w-8" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700">
            <ShieldCheck size={12} />
            PAYMENT SUCCESSFUL
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#06123D] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
            <Check size={12} />
            SEAT CONFIRMED
          </span>
        </div>

        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#030A21]">
            You&apos;re In, {data.customerName}!
          </h1>
          <p className="mx-auto max-w-lg text-xs sm:text-sm text-slate-600 leading-relaxed">
            Your seat for <strong className="text-[#030A21]">{data.workshopName}</strong> is
            confirmed.
          </p>
          <div className="inline-block rounded-sm bg-[#EEF1FA] px-3 py-1 font-mono text-[11px] font-semibold text-[#06123D]">
            Registration ID: {data.registrationId}
          </div>
        </div>

        {/* Primary Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3 pt-1">
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-sm bg-[#06123D] px-5 font-display text-xs sm:text-sm font-bold text-white transition hover:bg-[#040B29]"
          >
            <CalendarPlus size={15} />
            <span>Add to Google Calendar</span>
          </a>

          <button
            type="button"
            onClick={() => downloadPrintableReceipt(data, displayDate)}
            className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-5 font-display text-xs sm:text-sm font-semibold text-[#030A21] transition hover:bg-slate-50"
          >
            <Download size={15} />
            <span>Download Receipt</span>
          </button>
        </div>
      </section>

      {/* 2. SCHEDULE & RECEIPT GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {/* Workshop Schedule (Ice-Indigo Surface, Borderless) */}
        <section className="rounded-md bg-[#EEF1FA] p-5 sm:p-6 text-xs sm:text-sm space-y-3">
          <div className="border-b border-[#06123D]/10 pb-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#312E81]">
            WORKSHOP SCHEDULE
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-slate-600">Program</span>
            <span className="font-semibold text-right text-[#030A21]">{data.workshopName}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-slate-600">Date</span>
            <span className="font-medium text-right text-[#030A21]">{displayDate}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-slate-600">Time</span>
            <span className="font-medium text-right text-[#030A21]">{data.workshopTime}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-slate-600">Duration</span>
            <span className="inline-flex items-center gap-1 font-medium text-[#030A21]">
              <Clock size={12} className="text-[#06123D]" />
              {data.workshopDuration}
            </span>
          </div>
          <div className="flex justify-between gap-3 border-t border-[#06123D]/10 pt-2.5">
            <span className="text-slate-600">Attendee</span>
            <span className="font-semibold text-right text-[#030A21]">{data.customerName}</span>
          </div>
        </section>

        {/* Transaction Receipt */}
        <section className="rounded-md border border-slate-200 bg-white p-5 sm:p-6 text-xs sm:text-sm space-y-3 shadow-xs">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#312E81]">
            <FileText size={13} />
            <span>TRANSACTION RECEIPT</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-slate-500 shrink-0">Registration ID</span>
            <span className="font-mono font-semibold text-right text-[#030A21] break-all">
              {data.registrationId}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-slate-500 shrink-0">Payment ID</span>
            <span className="font-mono text-right text-[#030A21] break-all">{data.paymentId}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-slate-500 shrink-0">Order ID</span>
            <span className="font-mono text-right text-[#030A21] break-all">{data.orderId}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-slate-500 shrink-0">Receipt #</span>
            <span className="font-mono text-[11px] text-right text-slate-600 break-all">
              {data.receipt}
            </span>
          </div>
          {data.companyName && (
            <div className="flex justify-between gap-3">
              <span className="text-slate-500 shrink-0">GST Billing</span>
              <span className="font-mono text-[11px] text-right text-[#030A21]">
                {data.companyName} {data.gstin ? `(${data.gstin})` : ''}
              </span>
            </div>
          )}
          <div className="flex justify-between gap-3 border-t border-slate-100 pt-2.5 font-bold">
            <span className="text-[#030A21]">Amount Paid</span>
            <span className="font-mono text-emerald-700">
              ₹{amountFormatted} {data.currency}
            </span>
          </div>
        </section>
      </div>

      {/* 3. CONFIRMATION DISPATCH & HOW TO JOIN */}
      <section className="rounded-md border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-start gap-3">
            <div className="rounded-sm border border-emerald-200 bg-emerald-50 p-2 text-emerald-700 shrink-0">
              <Mail size={16} />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-[#030A21]">Email Confirmation</div>
              <p className="mt-0.5 text-xs text-slate-600 break-words">
                {data.emailStatus || `Confirmation & receipt sent to ${data.customerEmail}`}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-sm border border-emerald-200 bg-emerald-50 p-2 text-emerald-700 shrink-0">
              <MessageCircle size={16} />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-[#030A21]">
                WhatsApp Confirmation
              </div>
              <p className="mt-0.5 text-xs text-slate-600">
                {data.whatsappStatus ||
                  `Joining reminder & link scheduled for +91 ${data.customerPhone}`}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-sm sm:text-base font-bold text-[#030A21]">
              <Video size={16} className="text-[#06123D]" />
              <span>How to Join (Zoom / Google Meet)</span>
            </h2>
            <span className="rounded-sm border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800">
              Link Unlocks 30 Mins Prior
            </span>
          </div>

          <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <li>
              <strong className="text-[#030A21]">Check Email &amp; WhatsApp:</strong> Your personal
              joining link arrives 30 minutes before{' '}
              <strong className="text-[#030A21]">{data.workshopTime}</strong> on{' '}
              <strong className="text-[#030A21]">{displayDate}</strong>.
            </li>
            <li>
              <strong className="text-[#030A21]">Join 10 Minutes Early:</strong> Log in via laptop
              or phone with your registered email ({data.customerEmail}).
            </li>
            <li>
              <strong className="text-[#030A21]">Save to Calendar:</strong> Tap Add to Google
              Calendar above so you get an automatic reminder.
            </li>
          </ol>
        </div>
      </section>

      {/* 4. SHARE & SUPPORT FOOTER */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <section className="rounded-md border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-display text-sm font-bold text-[#030A21]">
              <Share2 size={15} className="text-[#06123D]" />
              <span>Share with Friends</span>
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Invite colleagues or friends to build AI workflows alongside you.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-sm bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <MessageCircle size={13} />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-sm border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#030A21] hover:bg-slate-50"
            >
              {copiedLink ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
              <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
            </button>
          </div>
        </section>

        <section className="rounded-md border border-slate-200 bg-white p-5 shadow-xs flex flex-col justify-between gap-3">
          <div>
            <h2 className="font-display text-sm font-bold text-[#030A21]">Need Help?</h2>
            <p className="mt-1 text-xs text-slate-600">
              Include Registration ID{' '}
              <span className="font-mono font-semibold text-[#030A21]">{data.registrationId}</span>{' '}
              when contacting support.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <a
              href={`mailto:contact@edulama.com?subject=${encodeURIComponent(
                `Workshop Support - ${data.registrationId}`
              )}`}
              className="inline-flex items-center gap-1.5 rounded-sm border border-slate-300 px-3 py-1.5 font-mono text-[#030A21] hover:bg-slate-50"
            >
              <Mail size={13} className="text-[#06123D]" />
              <span>contact@edulama.com</span>
            </a>
            <Link
              href="/bsiai"
              className="inline-flex items-center gap-1 font-semibold text-[#06123D] hover:underline"
            >
              <ArrowLeft size={13} />
              <span>Back to Workshop</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
