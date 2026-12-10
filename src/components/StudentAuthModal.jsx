import React, { useState, useEffect } from 'react';
import {
  X,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  ArrowLeft,
  RefreshCw,
  Loader2,
} from 'lucide-react';

function generateLocalOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export function StudentAuthModal({ isOpen, onClose, onLogin }) {
  const [step, setStep] = useState('details'); // 'details' | 'otp'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otpToken, setOtpToken] = useState('');
  const [demoOtp, setDemoOtp] = useState('');
  const [deliveryInfo, setDeliveryInfo] = useState({ emailSent: false, smsSent: false });
  const [otpInput, setOtpInput] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setStep('details');
      setOtpInput('');
      setOtpToken('');
      setDemoOtp('');
      setError('');
      setCooldown(0);
      setIsLoading(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  if (!isOpen) return null;

  const requestOtpFromServer = async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to send OTP');
      }
      const data = await res.json();
      setOtpToken(data.token || '');
      setDemoOtp(data.demoMode ? data.demoOtp || '' : '');
      setDeliveryInfo({
        emailSent: Boolean(data.emailSent),
        smsSent: Boolean(data.smsSent),
      });
    } catch {
      // Offline / local preview fallback
      setOtpToken('');
      setDemoOtp(generateLocalOtp());
      setDeliveryInfo({ emailSent: false, smsSent: false });
    } finally {
      setIsLoading(false);
      setOtpInput('');
      setCooldown(30);
      setStep('otp');
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (digits.length < 10 || digits.length > 15) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    await requestOtpFromServer();
  };

  const handleResendOtp = async () => {
    if (cooldown > 0 || isLoading) return;
    await requestOtpFromServer();
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const cleanOtp = otpInput.trim();
    if (cleanOtp.length !== 6) {
      setError('Please enter the 6-digit OTP.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      if (otpToken) {
        const res = await fetch('/api/verify-otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: otpToken, otp: cleanOtp }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.verified) {
          setError(data.error || 'Invalid OTP. Please check and try again.');
          setIsLoading(false);
          return;
        }
      } else if (cleanOtp !== demoOtp) {
        setError('Invalid OTP. Please check the 6-digit code and try again.');
        setIsLoading(false);
        return;
      }

      const ok = onLogin({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
      });

      if (ok) {
        setName('');
        setEmail('');
        setPhone('');
        setOtpInput('');
        setStep('details');
        onClose();
      }
    } catch {
      setError('Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 bg-[#F8FAFC] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1D4ED8] text-white">
              {step === 'otp' ? (
                <ShieldCheck className="h-5 w-5" />
              ) : (
                <GraduationCap className="h-5 w-5" />
              )}
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                {step === 'otp' ? 'OTP Verification' : 'Aspirant Sign In'}
              </h3>
              <p className="text-xs text-slate-500">
                100% Free • GATE 2028 ECE Study Hub
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-200/60 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {step === 'details' ? (
          <form onSubmit={handleSendOtp} className="space-y-3.5 p-5">
            <div className="space-y-1.5 rounded-xl bg-[#F8FAFC] p-3 text-xs text-slate-600">
              <p className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
                <Sparkles className="h-3.5 w-3.5 text-[#0F766E]" />
                What you unlock:
              </p>
              <p className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E]" />
                Bookmark favorite revision days &amp; track completed topics
              </p>
              <p className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E]" />
                Unlock downloadable handwritten notes &amp; printable PDFs
              </p>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                {error}
              </p>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Full Name *
              </label>
              <input
                type="text"
                placeholder="e.g., Aarav Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Mail ID *
              </label>
              <input
                type="email"
                placeholder="e.g., aarav.ece28@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Mobile Number *
              </label>
              <input
                type="tel"
                inputMode="tel"
                placeholder="e.g., +91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E40AF] disabled:opacity-70"
            >
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{isLoading ? 'Sending OTP...' : 'Send OTP'}</span>
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4 p-5">
            <button
              type="button"
              onClick={() => {
                setStep('details');
                setError('');
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition hover:text-[#0F172A]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Edit Details</span>
            </button>

            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs text-slate-600">
              <p>
                {deliveryInfo.emailSent || deliveryInfo.smsSent ? (
                  <>
                    OTP sent to{' '}
                    {deliveryInfo.smsSent && (
                      <span className="font-semibold text-[#0F172A]">{phone}</span>
                    )}
                    {deliveryInfo.smsSent && deliveryInfo.emailSent && ' & '}
                    {deliveryInfo.emailSent && (
                      <span className="font-semibold text-[#0F172A]">{email}</span>
                    )}
                    .
                  </>
                ) : (
                  <>
                    Verify your account for{' '}
                    <span className="font-semibold text-[#0F172A]">{phone}</span>{' '}
                    and{' '}
                    <span className="font-semibold text-[#0F172A]">{email}</span>.
                  </>
                )}
              </p>
            </div>

            {demoOtp && (
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[#0F766E]/25 bg-[#0F766E]/[0.06] px-3.5 py-2.5 text-xs">
                <div>
                  <p className="font-semibold text-[#0F766E]">
                    Verification OTP (Preview / No SMS-Email Key Yet)
                  </p>
                  <p className="font-mono text-sm font-bold tracking-widest text-[#0F172A]">
                    {demoOtp}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOtpInput(demoOtp)}
                  className="rounded-lg bg-[#0F766E] px-2.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-[#0D655E]"
                >
                  Auto-fill
                </button>
              </div>
            )}

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                {error}
              </p>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                6-Digit OTP *
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-center font-mono text-lg font-bold tracking-[0.35em] text-[#0F172A] outline-none transition focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                autoFocus
                required
              />
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Didn&apos;t receive the code?</span>
              <button
                type="button"
                disabled={cooldown > 0 || isLoading}
                onClick={handleResendOtp}
                className={`inline-flex items-center gap-1 font-semibold transition ${
                  cooldown > 0 || isLoading
                    ? 'cursor-not-allowed text-slate-400'
                    : 'text-[#1D4ED8] hover:underline'
                }`}
              >
                <RefreshCw className="h-3 w-3" />
                <span>
                  {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP'}
                </span>
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D655E] disabled:opacity-70"
            >
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{isLoading ? 'Verifying...' : 'Verify & Unlock Notes'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
