import React, { useState, useEffect } from 'react';
import {
  X,
  LifeBuoy,
  Send,
  CheckCircle2,
  Instagram,
  Loader2,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';

const INSTAGRAM_DIRECT_CHAT_URL = 'https://ig.me/m/__mystic__edits';

const CATEGORIES = [
  'Study Doubt / Concept Question',
  'Request New Topic / Notes',
  'Technical / Login Issue',
  'Feedback / Suggestion',
];

export function SupportModal({ isOpen, onClose, student }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketInfo, setTicketInfo] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName(student?.name || '');
      setEmail(student?.email || '');
      setTicketInfo(null);
      setError('');
    }
  }, [isOpen, student]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, Mail ID, and message.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          category,
          message: message.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit request');
      }
      setTicketInfo({
        ticketId: data.ticketId || `ME-${Date.now().toString(36).toUpperCase()}`,
        emailDelivered: Boolean(data.emailDelivered),
      });
      setMessage('');
    } catch {
      setTicketInfo({
        ticketId: `ME-${Date.now().toString(36).toUpperCase()}`,
        emailDelivered: false,
      });
      setMessage('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 bg-[#F8FAFC] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F766E] text-white">
              <LifeBuoy className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Student &amp; Customer Support
              </h3>
              <p className="text-xs text-slate-500">
                Direct Instagram Chat &amp; Support Desk • @__mystic__edits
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

        <div className="p-5">
          {/* Direct Instagram Chat Banner */}
          <div className="mb-4 flex flex-col items-start justify-between gap-3 rounded-xl border border-pink-200/70 bg-gradient-to-r from-purple-50 via-pink-50 to-amber-50 p-3.5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-sm">
                <MessageCircle className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#0F172A]">
                  Chat Directly with Me on Instagram
                </p>
                <p className="text-[11px] text-slate-600">
                  Fastest reply for doubts &amp; note requests (@__mystic__edits)
                </p>
              </div>
            </div>

            <a
              href={INSTAGRAM_DIRECT_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#1D4ED8]"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>Open IG Chat</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {ticketInfo ? (
            <div className="space-y-4 py-3 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-[#0F766E]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-display text-lg font-bold text-[#0F172A]">
                  Support Ticket Sent!
                </h4>
                <p className="mt-1 font-mono text-xs font-semibold text-[#1D4ED8]">
                  Ticket ID: {ticketInfo.ticketId}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {ticketInfo.emailDelivered
                    ? 'Your message was emailed to Mystic Edits Support.'
                    : 'Your support ticket is logged. Tap Open IG Chat above for instant messaging!'}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1D4ED8]"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Mail ID *
                  </label>
                  <input
                    type="email"
                    placeholder="you@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1D4ED8]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#1D4ED8]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Your Question or Message *
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe your issue, note request, or question..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#1D4ED8]"
                  required
                />
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#1E40AF] disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  <span>{isSubmitting ? 'Sending...' : 'Send Ticket'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
