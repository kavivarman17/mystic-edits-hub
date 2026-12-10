import React from 'react';
import { X, Film, ExternalLink, Clock, PlayCircle } from 'lucide-react';
import { INSTAGRAM_PROFILE_URL } from '../data/initialNotes';

export function WatchReelModal({ note, onClose }) {
  if (!note) return null;

  const reels =
    note.reels && note.reels.length > 0
      ? note.reels
      : [
          {
            label: `${note.title} — 45s Visual Concept`,
            url: INSTAGRAM_PROFILE_URL,
            duration: '0:45',
            hook: note.summary,
          },
        ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-[#F8FAFC] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-[#1D4ED8] to-[#0F766E] text-white">
              <Film className="h-4 w-4" />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold text-[#0F766E]">
                DAY {note.day} • @__mystic__edits
              </p>
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                {note.title} Reels
              </h3>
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

        {/* Reel List */}
        <div className="space-y-3 p-5">
          {reels.map((reel, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition hover:border-[#1D4ED8]/30"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <PlayCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
                  <div>
                    <h4 className="font-display text-sm font-bold text-[#0F172A]">
                      {reel.label}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {reel.hook}
                    </p>
                  </div>
                </div>

                {reel.duration && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
                    <Clock className="h-3 w-3 text-[#0F766E]" />
                    {reel.duration}
                  </span>
                )}
              </div>

              <div className="mt-3 flex justify-end">
                <a
                  href={reel.url || INSTAGRAM_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
                >
                  <span>Watch on Instagram</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
