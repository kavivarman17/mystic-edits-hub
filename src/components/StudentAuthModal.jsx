import React, { useState } from 'react';
import { X, GraduationCap, Sparkles, CheckCircle2 } from 'lucide-react';

export function StudentAuthModal({ isOpen, onClose, onLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter both your name and email address.');
      return;
    }
    const ok = onLogin({ name, email });
    if (ok) {
      setError('');
      setName('');
      setEmail('');
      onClose();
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
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Aspirant Sign In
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

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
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
              Your Name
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
              Email Address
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

          <button
            type="submit"
            className="w-full rounded-xl bg-[#1D4ED8] py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E40AF]"
          >
            Continue to Study Hub
          </button>

          <p className="text-center text-[11px] text-slate-400">
            Saved locally on your device • Firebase Auth ready
          </p>
        </form>
      </div>
    </div>
  );
}
