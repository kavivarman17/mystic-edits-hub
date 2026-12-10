import React from 'react';
import {
  X,
  BookOpen,
  CheckCircle2,
  Bookmark,
  Download,
  Lock,
  Printer,
  FileText,
  Image as ImageIcon,
  Lightbulb,
  Calculator,
} from 'lucide-react';

export function FullNotesModal({
  note,
  isLoggedIn,
  isBookmarked,
  isCompleted,
  onClose,
  onToggleBookmark,
  onToggleCompleted,
  onOpenAuth,
}) {
  if (!note) return null;

  const handlePrintPdf = () => {
    window.print();
  };

  const fullNotes = note.fullNotes;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        className="animate-modal-in printable-notes flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-4 sm:px-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#0F172A] px-2 py-0.5 font-mono text-xs font-bold text-white">
                DAY {note.day}
              </span>
              <span className="rounded-md bg-[#0F766E]/10 px-2 py-0.5 text-xs font-semibold text-[#0F766E]">
                {note.subject}
              </span>
              {note.partLabel && (
                <span className="text-xs font-semibold text-[#1D4ED8]">
                  • {note.partLabel}
                </span>
              )}
            </div>
            <h2 className="font-display mt-1.5 text-xl font-extrabold text-[#0F172A] sm:text-2xl">
              {note.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-200/60 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="custom-scrollbar flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Key Takeaway Banner */}
          <div className="rounded-xl border border-[#1D4ED8]/20 bg-[#1D4ED8]/[0.04] p-4">
            <div className="flex items-start gap-2.5">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8]">
                  Key Revision Takeaway
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#0F172A]">
                  {fullNotes?.keyTakeaway || note.summary}
                </p>
              </div>
            </div>
          </div>

          {/* Structured Sections (Days 1-3) */}
          {fullNotes?.sections &&
            fullNotes.sections.map((sec, idx) => (
              <section
                key={idx}
                className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-sm"
              >
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  {sec.heading}
                </h3>

                {sec.formula && (
                  <div className="mt-2.5 overflow-x-auto rounded-lg border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 font-mono text-xs font-semibold text-[#1D4ED8] sm:text-sm">
                    {sec.formula}
                  </div>
                )}

                {sec.points && sec.points.length > 0 && (
                  <ul className="mt-3 space-y-2">
                    {sec.points.map((pt, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-2 text-sm leading-relaxed text-slate-700"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

          {/* Custom Plain Text Notes (for Admin-added cards) */}
          {note.customBody && (
            <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="font-display mb-2 flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
                <BookOpen className="h-4 w-4 text-[#1D4ED8]" />
                Detailed Study Notes
              </h3>
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700">
                {note.customBody}
              </p>
            </section>
          )}

          {/* Worked Example */}
          {fullNotes?.workedExample && (
            <section className="rounded-xl border border-[#0F766E]/25 bg-[#0F766E]/[0.03] p-4">
              <div className="flex items-center gap-2">
                <Calculator className="h-4 w-4 text-[#0F766E]" />
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  {fullNotes.workedExample.title}
                </h3>
              </div>
              <p className="mt-1.5 text-sm font-medium text-slate-700">
                {fullNotes.workedExample.statement}
              </p>

              <ol className="mt-3 space-y-1.5 text-sm text-slate-700">
                {fullNotes.workedExample.steps.map((step, sIdx) => (
                  <li key={sIdx} className="leading-relaxed">
                    {step}
                  </li>
                ))}
              </ol>

              <div className="mt-3.5 inline-flex items-center rounded-lg bg-[#0F766E] px-3.5 py-1.5 font-mono text-xs font-bold text-white sm:text-sm">
                Final Answer: {fullNotes.workedExample.finalAnswer}
              </div>
            </section>
          )}

          {/* Downloadable Handwritten Notes / PDF Section */}
          <section className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#1D4ED8]" />
                <h3 className="font-display text-sm font-bold text-[#0F172A]">
                  Handwritten Notes &amp; Printable Sheet
                </h3>
              </div>

              {!isLoggedIn && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                  <Lock className="h-3 w-3" />
                  Student Login Required
                </span>
              )}
            </div>

            {isLoggedIn ? (
              <div className="mt-3 space-y-3">
                {(() => {
                  const noteImages =
                    Array.isArray(note.handwrittenImages) &&
                    note.handwrittenImages.length > 0
                      ? note.handwrittenImages
                      : note.handwrittenImageUrl
                      ? [note.handwrittenImageUrl]
                      : [];

                  if (noteImages.length === 0) return null;

                  return (
                    <div className="space-y-3">
                      {noteImages.map((imgSrc, idx) => (
                        <div
                          key={idx}
                          className="overflow-hidden rounded-xl border border-slate-200 bg-white p-2.5"
                        >
                          <div className="mb-2 flex items-center justify-between px-1">
                            <span className="font-mono text-[11px] font-semibold text-slate-500">
                              Page {idx + 1} of {noteImages.length}
                            </span>
                            <a
                              href={imgSrc}
                              download={`MysticEdits-Day${note.day}-Page${idx + 1}.png`}
                              className="inline-flex items-center gap-1 rounded-md bg-[#0F766E]/10 px-2.5 py-1 text-[11px] font-semibold text-[#0F766E] transition hover:bg-[#0F766E] hover:text-white"
                            >
                              <ImageIcon className="h-3 w-3" />
                              <span>Download Page {idx + 1}</span>
                            </a>
                          </div>
                          <img
                            src={imgSrc}
                            alt={`Day ${note.day} Handwritten Notes Page ${idx + 1}`}
                            className="max-h-80 w-full rounded-lg object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  );
                })()}

                <div className="flex flex-wrap gap-2">
                  {note.pdfUrl && (
                    <a
                      href={note.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1E40AF]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Open Attached PDF</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={handlePrintPdf}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition hover:bg-slate-100"
                  >
                    <Printer className="h-3.5 w-3.5 text-[#1D4ED8]" />
                    <span>Print / Save as PDF</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-3 flex flex-col items-start justify-between gap-3 rounded-lg border border-dashed border-slate-300 bg-white p-3.5 sm:flex-row sm:items-center">
                <p className="text-xs leading-relaxed text-slate-600">
                  Sign in free with your Name &amp; Email to unlock downloadable
                  handwritten notes, PDF sheets, and progress tracking.
                </p>
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="shrink-0 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1E40AF]"
                >
                  Unlock Free Notes
                </button>
              </div>
            )}
          </section>
        </div>

        {/* Sticky Modal Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-[#F8FAFC] px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={() => onToggleBookmark(note.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              isBookmarked
                ? 'border-[#1D4ED8]/30 bg-[#1D4ED8]/10 text-[#1D4ED8]'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Bookmark
              className={`h-4 w-4 ${isBookmarked ? 'fill-[#1D4ED8]' : ''}`}
            />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark Day'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleCompleted(note.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              isCompleted
                ? 'bg-[#0F766E] text-white hover:bg-[#0D655E]'
                : 'bg-[#0F172A] text-white hover:bg-[#1D4ED8]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {isCompleted ? 'Completed ✓' : 'Mark Day Completed'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
