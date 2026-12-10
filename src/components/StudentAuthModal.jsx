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
  Mail,
  Eye,
  EyeOff,
} from 'lucide-react';

export function StudentAuthModal({
  isOpen,
  onClose,
  onRegister,
  onLoginWithPassword,
}) {
  const [authTab, setAuthTab] = useState('signup'); // 'signup' | 'login'
  const [step, setStep] = useState('details'); // 'details' | 'otp'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [otpToken, setOtpToken] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setStep('details');
      setOtpInput('');
      setOtpToken('');
      setError('');
      setCooldown(0);
      setIsLoading(false);
      setAcceptedPrivacy(false);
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

  const requestMailOtp = async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await fetch('/api/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.token) {
        throw new Error(data.error || 'Could not send OTP to your Mail ID.');
      }
      setOtpToken(data.token);
      setOtpInput('');
      setCooldown(30);
      setStep('otp');
    } catch (err) {
      setError(err.message || 'Failed to send Mail ID OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid Mail ID.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 digits/characters.');
      return;
    }
    if (!acceptedPrivacy) {
      setError('Please read and tick the Privacy Policy to continue.');
      return;
    }

    await requestMailOtp();
  };

  const handleReturningLogin = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid Mail ID.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 digits/characters.');
      return;
    }

    setIsLoading(true);
    setError('');
    const result = await onLoginWithPassword({
      email: email.trim(),
      password,
    });
    setIsLoading(false);

    if (result?.ok) {
      setPassword('');
      onClose();
    } else {
      setError(result?.error || 'Login failed. Please check your credentials.');
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const cleanOtp = otpInput.trim();
    if (cleanOtp.length !== 6) {
      setError('Please enter the 6-digit Mail ID OTP.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: otpToken, otp: cleanOtp }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.verified) {
        setError(data.error || 'Invalid OTP. Please check your Mail ID and try again.');
        setIsLoading(false);
        return;
      }

      const result = await onRegister({
        name: name.trim(),
        email: email.trim(),
        password,
      });

      if (result?.ok) {
        setName('');
        setEmail('');
        setPassword('');
        setOtpInput('');
        setStep('details');
        onClose();
      } else {
        setError(result?.error || 'Could not create account.');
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
        className="animate-modal-in w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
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
                {step === 'otp' ? 'Mail ID OTP Verification' : 'Aspirant Account'}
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
          <div className="p-5">
            {/* Sign Up / Login Tabs */}
            <div className="mb-4 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('signup');
                  setError('');
                }}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  authTab === 'signup'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                New Sign Up
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('login');
                  setError('');
                }}
                className={`rounded-lg py-2 text-xs font-bold transition ${
                  authTab === 'login'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Login (Existing)
              </button>
            </div>

            {authTab === 'signup' ? (
              <form onSubmit={handleSignUpSubmit} className="space-y-3.5">
                <div className="space-y-1.5 rounded-xl bg-[#F8FAFC] p-3 text-xs text-slate-600">
                  <p className="flex items-center gap-1.5 font-semibold text-[#0F172A]">
                    <Sparkles className="h-3.5 w-3.5 text-[#0F766E]" />
                    Unlock Free GATE 2028 Notes:
                  </p>
                  <p className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0F766E]" />
                    Bookmark revision days, track progress &amp; download handwritten notes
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
                    Create Password (min 8 digits/chars) *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      minLength={8}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-10 text-sm text-[#0F172A] outline-none transition focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Privacy Policy (Data Collection Notice) */}
                <div className="space-y-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
                  <p className="text-xs font-bold text-[#0F172A]">
                    Privacy Policy (Data Collection Notice)
                  </p>
                  <div className="custom-scrollbar max-h-32 space-y-2 overflow-y-auto rounded-lg border border-slate-200/80 bg-white p-2.5 text-[11px] leading-relaxed text-slate-600">
                    <p className="font-semibold text-slate-700">
                      Last Updated: [10.12.2026]
                    </p>
                    <p>
                      At MYSTIC EDITS, we respect your privacy and are committed to
                      protecting your personal data. This Privacy Policy explains how
                      we collect, use, store, and safeguard your information.
                    </p>
                    <p className="font-semibold text-[#0F172A]">
                      1. Information We Collect
                    </p>
                    <p>
                      We may collect the following types of data when you interact
                      with our website:
                      <br />• Personal Information Provided by You: Name, email
                      address, phone number, billing/shipping address, or other
                      details submitted via contact forms, account registrations, or
                      newsletter sign-ups.
                      <br />• Usage &amp; Technical Data: IP address, browser type,
                      device information, pages visited, and time spent on the site
                      collected automatically via cookies and analytics tools.
                    </p>
                    <p className="font-semibold text-[#0F172A]">
                      2. Purpose of Data Collection
                    </p>
                    <p>
                      We process your data only for specific, lawful purposes,
                      including:
                      <br />• Providing, operating, and maintaining our website and
                      services.
                      <br />• Responding to your inquiries and customer support
                      requests.
                      <br />• Processing transactions and sending service-related
                      updates.
                      <br />• Improving website performance and user experience.
                      <br />• Complying with legal obligations.
                    </p>
                    <p className="font-semibold text-[#0F172A]">3. Consent</p>
                    <p>
                      • By submitting your personal data on our website, you consent
                      to its collection and use as outlined in this policy.
                      <br />• You may withdraw your consent at any time by contacting
                      us (see Section 7).
                    </p>
                    <p className="font-semibold text-[#0F172A]">
                      4. Data Sharing &amp; Third Parties
                    </p>
                    <p>
                      • We do not sell your personal data.
                      <br />• We may share necessary information with trusted
                      third-party service providers (such as web hosting, email
                      delivery, analytics, or payment gateways) strictly to operate
                      our website, subject to confidentiality obligations.
                      <br />• We may disclose data if required by law or government
                      authorities.
                    </p>
                    <p className="font-semibold text-[#0F172A]">
                      5. Data Retention &amp; Security
                    </p>
                    <p>
                      • We retain your personal data only for as long as necessary to
                      fulfill the purposes outlined in this policy or as required by
                      law.
                      <br />• We implement reasonable technical and organizational
                      security measures to protect your data against unauthorized
                      access, loss, or misuse.
                    </p>
                    <p className="font-semibold text-[#0F172A]">6. Your Rights</p>
                    <p>
                      Subject to applicable data protection laws, you have the right
                      to:
                      <br />• Request access to a summary of the personal data we hold
                      about you.
                      <br />• Request correction or updating of inaccurate or
                      incomplete data.
                      <br />• Request erasure/deletion of your personal data when it
                      is no longer needed.
                      <br />• Withdraw consent for future data processing.
                    </p>
                    <p className="font-semibold text-[#0F172A]">
                      7. Contact &amp; Grievance Officer
                    </p>
                    <p>
                      If you have questions about these Terms, our Privacy Policy, or
                      wish to exercise your data rights, please contact on IG
                    </p>
                  </div>

                  <label className="flex cursor-pointer items-start gap-2 pt-0.5 text-[11px] font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={acceptedPrivacy}
                      onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                      className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                    />
                    <span>
                      I have read and accept the{' '}
                      <strong className="text-[#0F172A]">
                        Privacy Policy (Data Collection Notice)
                      </strong>
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!acceptedPrivacy || isLoading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                  <span>
                    {isLoading ? 'Sending Mail ID OTP...' : 'Send Mail ID OTP'}
                  </span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleReturningLogin} className="space-y-3.5">
                {error && (
                  <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                    {error}
                  </p>
                )}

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
                    Password (8+ digits/chars) *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      minLength={8}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-10 text-sm text-[#0F172A] outline-none transition focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0D655E] disabled:opacity-70"
                >
                  {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>{isLoading ? 'Signing in...' : 'Sign In'}</span>
                </button>
              </form>
            )}
          </div>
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
                Enter the 6-digit OTP sent to your Mail ID{' '}
                <span className="font-semibold text-[#0F172A]">{email}</span>.
              </p>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                {error}
              </p>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                6-Digit Mail ID OTP *
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="••••••"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-center font-mono text-lg font-bold tracking-[0.35em] text-[#0F172A] outline-none transition focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
                autoFocus
                required
              />
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Didn&apos;t receive the email?</span>
              <button
                type="button"
                disabled={cooldown > 0 || isLoading}
                onClick={requestMailOtp}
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
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0D655E] disabled:opacity-70"
            >
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{isLoading ? 'Verifying...' : 'Verify & Create Account'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
