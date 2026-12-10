import React from 'react';
import {
  BadgeCheck,
  Instagram,
  Share2,
  Lock,
  Unlock,
  UserCheck,
  LogIn,
  LogOut,
  Bookmark,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { INSTAGRAM_PROFILE_URL } from '../data/initialNotes';

export function ProfileHero({
  student,
  isLoggedIn,
  bookmarksCount,
  completedCount,
  totalDays,
  isAdminUnlocked,
  onOpenAuth,
  onLogout,
  onOpenAdmin,
  onShareHub,
}) {
  // Phase 1 Network Theory baseline progress + student completion boost
  const phasePercent = Math.min(
    100,
    Math.max(18, Math.round((totalDays / 15) * 100))
  );

  return (
    <header className="relative overflow-hidden border-b border-slate-200/80 bg-white bg-academic-grid">
      {/* Animated ambient motion-graphic orbs */}
      <div className="animate-float-slow pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#1D4ED8]/15 via-[#0F766E]/12 to-transparent blur-3xl" />
      <div className="animate-float-reverse pointer-events-none absolute -bottom-16 right-10 h-56 w-56 rounded-full bg-gradient-to-tl from-[#0F766E]/12 via-[#1D4ED8]/10 to-transparent blur-3xl" />
      <div className="animate-float-slow pointer-events-none absolute left-8 top-20 h-44 w-44 rounded-full bg-gradient-to-br from-[#1D4ED8]/10 to-transparent blur-2xl" />

      <div className="relative mx-auto max-w-4xl px-4 pb-8 pt-4 sm:px-6 sm:pb-10 sm:pt-6">
        {/* Top Utility Bar */}
        <div className="mb-6 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-3 py-1 text-xs font-medium text-slate-600 shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-[#0F766E]" />
            <span>GATE 2028 ECE Hub</span>
          </div>

          <div className="flex items-center gap-2">
            {isLoggedIn ? (
              <div className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/80 py-1 pl-2.5 pr-1.5 text-xs font-medium text-[#0F766E]">
                <UserCheck className="h-3.5 w-3.5 shrink-0" />
                <span className="max-w-[110px] truncate font-semibold">
                  {student.name}
                </span>
                <span className="hidden items-center gap-1 rounded-full bg-white px-1.5 py-0.5 text-[11px] text-slate-600 sm:inline-flex">
                  <Bookmark className="h-3 w-3 text-[#1D4ED8]" />
                  {bookmarksCount}
                </span>
                <span className="hidden items-center gap-1 rounded-full bg-white px-1.5 py-0.5 text-[11px] text-slate-600 sm:inline-flex">
                  <CheckCircle2 className="h-3 w-3 text-[#0F766E]" />
                  {completedCount}/{totalDays}
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  title="Sign out"
                  className="ml-0.5 rounded-full p-1 text-slate-500 transition hover:bg-white hover:text-slate-900"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] shadow-sm transition hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8]"
              >
                <LogIn className="h-3.5 w-3.5 text-[#1D4ED8]" />
                <span>Student Login</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenAdmin}
              title={isAdminUnlocked ? 'Admin Upload Mode (Unlocked)' : 'Creator Admin Mode'}
              aria-label="Admin Upload Mode"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition ${
                isAdminUnlocked
                  ? 'border-[#0F766E]/40 bg-[#0F766E]/10 text-[#0F766E]'
                  : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300 hover:text-slate-700'
              }`}
            >
              {isAdminUnlocked ? (
                <Unlock className="h-3.5 w-3.5" />
              ) : (
                <Lock className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Centered Profile Hero */}
        <div className="flex flex-col items-center text-center">
          {/* Circular Glowing Monogram Logo */}
          <div className="monogram-glow relative mb-4 rounded-full bg-gradient-to-tr from-[#0F766E] via-[#1D4ED8] to-emerald-400 p-[3px]">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0F172A] sm:h-24 sm:w-24">
              <span className="font-display bg-gradient-to-br from-white via-slate-100 to-emerald-200 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent sm:text-4xl">
                M
              </span>
            </div>
          </div>

          {/* Brand Title + Verified Badge */}
          <div className="flex items-center justify-center gap-1.5">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              MYSTIC EDITS
            </h1>
            <BadgeCheck
              className="h-6 w-6 shrink-0 text-[#1D4ED8]"
              aria-label="Verified Educator"
            />
          </div>
          <p className="mt-0.5 font-mono text-sm font-medium text-[#0F766E]">
            @__mystic__edits
          </p>

          {/* Bio & Mission Card */}
          <div className="mt-4 w-full max-w-2xl rounded-2xl border border-slate-200/90 bg-[#F8FAFC]/90 px-4 py-3.5 shadow-card sm:px-6">
            <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              GATE 2028 ECE Aspirant &amp; Educator | Daily 45-Second Visual
              Concepts, Handwritten Revision Notes &amp; PYQ Solutions.
            </p>
          </div>

          {/* Goal Progress Tracker Banner */}
          <div className="mt-4 w-full max-w-2xl rounded-2xl border border-[#1D4ED8]/20 bg-gradient-to-r from-[#1D4ED8]/[0.05] via-white to-[#0F766E]/[0.06] p-4 text-left shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wide text-[#0F172A] sm:text-[13px]">
                🎯 TARGET: GATE 2028 ECE (AIR &lt; 100) • PHASE 1: NETWORK THEORY
              </span>
              <span className="rounded-full bg-[#0F766E]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0F766E]">
                {totalDays} {totalDays === 1 ? 'Day' : 'Days'} Live
              </span>
            </div>

            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80">
              <div
                className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#0F766E] transition-all duration-500"
                style={{ width: `${phasePercent}%` }}
              >
                <div className="animate-shimmer absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between text-[11px] font-medium text-slate-500">
              <span>Phase 1 Curriculum Progress ({phasePercent}%)</span>
              {isLoggedIn ? (
                <span className="text-[#0F766E]">
                  Your Progress: {completedCount}/{totalDays} completed
                </span>
              ) : (
                <span>Sign in to track completed days</span>
              )}
            </div>
          </div>

          {/* Quick Social Action Buttons */}
          <div className="mt-5 flex w-full max-w-md flex-col gap-2.5 sm:flex-row sm:justify-center">
            <a
              href={INSTAGRAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8] active:scale-[0.99]"
            >
              <Instagram className="h-4 w-4" />
              <span>Follow on Instagram</span>
            </a>
            <button
              type="button"
              onClick={onShareHub}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] shadow-sm transition hover:border-[#0F766E]/50 hover:bg-slate-50 active:scale-[0.99]"
            >
              <Share2 className="h-4 w-4 text-[#0F766E]" />
              <span>Share Notes Hub</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
