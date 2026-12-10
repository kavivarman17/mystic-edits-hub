import React, { useState, useEffect } from 'react';
import { X, Instagram, ExternalLink, CheckCircle2, Loader2, Lock } from 'lucide-react';
import { INSTAGRAM_PROFILE_URL } from '../data/initialNotes';

export function IgFollowGateModal({ pendingNote, onClose, onUnlockAndOpen }) {
  const [clickedFollow, setClickedFollow] = useState(false);
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (!pendingNote) {
      setClickedFollow(false);
      setCountdown(0);
    }
  }, [pendingNote]);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  if (!pendingNote) return null;

  const handleFollowClick = () => {
    setClickedFollow(true);
    setCountdown(4);
    window.open(INSTAGRAM_PROFILE_URL, '_blank', 'noopener,noreferrer');
  };

  const canUnlock = clickedFollow && countdown === 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 bg-[#F8FAFC] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white">
              <Instagram className="h-4 w-4" />
            </div>
            <h3 className="font-display text-sm font-bold text-[#0F172A]">
              Follow to Unlock Notes
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-pink-50 text-[#DD2A7B]">
            <Lock className="h-5 w-5" />
          </div>

          <div>
            <p className="font-display text-base font-extrabold text-[#0F172A]">
              DO follow on IG
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Follow{' '}
              <span className="font-mono font-bold text-[#0F766E]">
                @__mystic__edits
              </span>{' '}
              on Instagram to unlock{' '}
              <strong className="text-[#0F172A]">
                Day {pendingNote.day}: {pendingNote.title}
              </strong>{' '}
              full notes for free!
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleFollowClick}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:brightness-110"
            >
              <Instagram className="h-4 w-4" />
              <span>Follow @__mystic__edits on IG</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              disabled={!canUnlock}
              onClick={() => onUnlockAndOpen(pendingNote)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#0D655E] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
            >
              {clickedFollow && countdown > 0 ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Checking follow... ({countdown}s)</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>
                    {canUnlock
                      ? "I've Followed — Open Full Notes"
                      : 'Follow on IG first to unlock'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
