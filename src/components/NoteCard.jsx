import React from 'react';
import {
  BookOpen,
  Film,
  Bookmark,
  CheckCircle2,
  Clock,
  Trash2,
  Pencil,
} from 'lucide-react';

export function NoteCard({
  note,
  index = 0,
  isBookmarked,
  isCompleted,
  isAdminUnlocked,
  onReadNotes,
  onWatchReel,
  onToggleBookmark,
  onEditNote,
  onDeleteNote,
}) {
  return (
    <article
      style={{ animationDelay: `${Math.min(index, 8) * 75}ms` }}
      className="animate-fade-up coloros-card group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-card hover:-translate-y-1 hover:border-[#1D4ED8]/35 hover:shadow-card-hover"
    >
      <div>
        {/* Card Top Badges */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-lg bg-[#0F172A] px-2.5 py-1 font-mono text-xs font-bold tracking-wide text-white">
              DAY {note.day}
            </span>
            <span className="inline-flex items-center rounded-lg bg-[#0F766E]/10 px-2.5 py-1 text-xs font-semibold text-[#0F766E]">
              {note.subject}
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Done
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {note.readTime && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                <Clock className="h-3 w-3" />
                {note.readTime}
              </span>
            )}
            {isAdminUnlocked && (
              <>
                <button
                  type="button"
                  onClick={() => onEditNote(note)}
                  title="Edit Day Card (Admin)"
                  className="rounded-lg p-1 text-slate-400 transition hover:bg-blue-50 hover:text-[#1D4ED8]"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteNote(note.id)}
                  title="Delete Day Card (Admin)"
                  className="rounded-lg p-1 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Title & Part Label */}
        <div className="mb-2">
          <h3 className="font-display text-lg font-bold leading-snug text-[#0F172A] sm:text-xl">
            {note.title}
          </h3>
          {note.partLabel && (
            <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
              {note.partLabel}
            </p>
          )}
        </div>

        {/* Concise Summary */}
        <p className="text-sm leading-relaxed text-slate-600">{note.summary}</p>

        {/* Topic Tags */}
        {note.tags && note.tags.length > 0 && (
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {note.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={() => onReadNotes(note)}
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#1D4ED8] px-3.5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#1E40AF]"
        >
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>📖 Read Full Notes</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onWatchReel(note)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0F766E]/40 hover:bg-[#0F766E]/5 hover:text-[#0F766E]"
          >
            <Film className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
            <span className="truncate">🎬 {note.reelButtonLabel || 'Watch Reel'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleBookmark(note.id)}
            aria-label={isBookmarked ? 'Remove Bookmark' : 'Bookmark Note'}
            className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-semibold ${
              isBookmarked
                ? 'border-[#1D4ED8]/30 bg-[#1D4ED8]/10 text-[#1D4ED8]'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0F172A]'
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 shrink-0 ${
                isBookmarked ? 'fill-[#1D4ED8] text-[#1D4ED8]' : ''
              }`}
            />
            <span>{isBookmarked ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
