'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Lock, ShieldCheck, Smartphone, X } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import type { HeadlineVariantId } from '../data/workshopData';

type CheckoutStep = 'details' | 'otp' | 'payment' | 'confirmed';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  variantKey: HeadlineVariantId;
  price?: number;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  variantKey,
  price = 9,
}: CheckoutModalProps) {
  const [step, setStep] = useState<CheckoutStep>('details');
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [otp, setOtp] = useState('1234');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const resetAndClose = () => {
    setStep('details');
    setError('');
    onClose();
  };

  const handleDetailsSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || mobile.trim().length < 10 || !email.includes('@')) {
      setError('Please enter your full name, a valid 10-digit mobile number, and email address.');
      return;
    }
    if (!agreed) {
      setError('Please accept the workshop communication consent to continue.');
      return;
    }
    setError('');
    trackEvent('form_submitted', { variant: variantKey });
    setStep('otp');
  };

  const handleOtpSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (otp.trim().length < 4) {
      setError('Enter the 4-digit demo OTP (e.g. 1234).');
      return;
    }
    setError('');
    trackEvent('otp_verified', { variant: variantKey });
    trackEvent('checkout_started', { amount: price, currency: 'INR', variant: variantKey });
    setStep('payment');
  };

  const handleDemoPayment = () => {
    trackEvent('payment_success', { amount: price, currency: 'INR', mode: 'demo', variant: variantKey });
    setStep('confirmed');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          onClick={resetAndClose}
          aria-label="Close registration modal"
        >
          <X size={18} />
        </button>

        <div className="eyebrow" style={{ marginBottom: '12px' }}>
          <Lock size={12} />
          ONE-TIME REGISTRATION
        </div>

        <h2
          id="checkout-modal-title"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.45rem',
            fontWeight: 700,
            marginBottom: '6px',
          }}
        >
          {step === 'confirmed' ? 'Seat Reserved (Demo)' : 'Reserve your workshop seat'}
        </h2>

        {step === 'details' && (
          <form onSubmit={handleDetailsSubmit} style={{ marginTop: '14px' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="edulama-name">
                Full name
              </label>
              <input
                id="edulama-name"
                type="text"
                className="form-input"
                placeholder="e.g. Aarav Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="edulama-mobile">
                Mobile number
              </label>
              <input
                id="edulama-mobile"
                type="tel"
                className="form-input"
                placeholder="10-digit WhatsApp number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="edulama-email">
                Email address
              </label>
              <input
                id="edulama-email"
                type="email"
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label className="checkbox-row">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span>I agree to receive workshop registration and event-related communications.</span>
            </label>

            <div className="price-summary">
              <div className="price-row">
                <span>Workshop registration</span>
                <span>₹{price}.00</span>
              </div>
              <div className="price-row">
                <span>Applicable GST</span>
                <span>As applicable</span>
              </div>
              <div className="price-row total">
                <span>Final payable amount</span>
                <span>₹{price} + GST</span>
              </div>
            </div>

            {error && (
              <p style={{ color: '#dc2626', fontSize: '0.84rem', marginBottom: '12px' }}>{error}</p>
            )}

            <button type="submit" className="btn-primary" style={{ width: '100%' }}>
              Continue to verification (demo)
              <ArrowRight size={17} />
            </button>

            <p className="demo-disclaimer">
              Illustrative checkout design only. No actual verification or payment is performed here.
            </p>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleOtpSubmit} style={{ marginTop: '14px' }}>
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--light-ink-secondary)',
                marginBottom: '14px',
              }}
            >
              In production, an OTP is sent to <strong>{mobile}</strong> to verify your mobile
              number before creating a pending registration.
            </p>

            <div className="form-group">
              <label className="form-label" htmlFor="edulama-otp">
                Demo OTP Code
              </label>
              <input
                id="edulama-otp"
                type="text"
                className="form-input"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
              />
            </div>

            {error && (
              <p style={{ color: '#dc2626', fontSize: '0.84rem', marginBottom: '12px' }}>{error}</p>
            )}

            <button type="submit" className="btn-primary" style={{ width: '100%' }}>
              <Smartphone size={17} />
              Verify Mobile (Demo)
            </button>

            <p className="demo-disclaimer">
              Illustrative checkout design only. No actual verification or payment is performed here.
            </p>
          </form>
        )}

        {step === 'payment' && (
          <div style={{ marginTop: '14px' }}>
            <p
              style={{
                fontSize: '0.92rem',
                color: 'var(--light-ink-secondary)',
                marginBottom: '14px',
              }}
            >
              Mobile verified! Next, Razorpay or Cashfree checkout opens with server-side webhook
              and signature verification.
            </p>

            <div className="price-summary">
              <div className="price-row">
                <span>Attendee</span>
                <span>{fullName}</span>
              </div>
              <div className="price-row">
                <span>Workshop registration</span>
                <span>₹9.00</span>
              </div>
              <div className="price-row">
                <span>Applicable GST (18%)</span>
                <span>₹1.62</span>
              </div>
              <div className="price-row total">
                <span>Total Payable</span>
                <span>₹10.62</span>
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%' }}
              onClick={handleDemoPayment}
            >
              <ShieldCheck size={18} />
              Simulate Razorpay / Cashfree Payment
            </button>

            <p className="demo-disclaimer">
              Illustrative checkout design only. No actual verification or payment is performed here.
            </p>
          </div>
        )}

        {step === 'confirmed' && (
          <div style={{ marginTop: '16px', textAlign: 'center' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.12)',
                color: 'var(--emerald)',
                display: 'grid',
                placeItems: 'center',
                margin: '0 auto 14px',
              }}
            >
              <CheckCircle2 size={30} />
            </div>
            <p
              style={{
                fontSize: '0.96rem',
                color: 'var(--light-ink-secondary)',
                marginBottom: '16px',
              }}
            >
              Demo registration complete for <strong>{fullName}</strong>. In production, joining
              details are dispatched immediately via WhatsApp (<strong>{mobile}</strong>) and email
              (<strong>{email}</strong>) after server-side signature verification.
            </p>
            <button type="button" className="btn-secondary" onClick={resetAndClose}>
              Back to Landing Page
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
