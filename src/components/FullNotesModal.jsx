import React, { useState, useEffect } from 'react';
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
  Eye,
  AlertCircle,
} from 'lucide-react';

const MAX_IMAGE_VIEWS = 5;

export function FullNotesModal({
  note,
  isLoggedIn,
  isBookmarked,
  isCompleted,
  imageViewsCount = 0,
  onIncrementImageView,
  onClose,
  onToggleBookmark,
  onToggleCompleted,
  onOpenAuth,
}) {
  const [pendingImageIndex, setPendingImageIndex] = useState(null);
  const [activeLightboxImage, setActiveLightboxImage] = useState(null);

  useEffect(() => {
    setPendingImageIndex(null);
    setActiveLightboxImage(null);
  }, [note?.id]);

  if (!note) return null;

  const handlePrintPdf = () => {
    window.print();
  };

  const fullNotes = note.fullNotes;
  const noteImages =
    Array.isArray(note.handwrittenImages) && note.handwrittenImages.length > 0
      ? note.handwrittenImages
      : note.handwrittenImageUrl
      ? [note.handwrittenImageUrl]
      : [];

  const viewsLeft = Math.max(0, MAX_IMAGE_VIEWS - imageViewsCount);
  const limitReached = viewsLeft <= 0;

  const handleImageClick = (idx) => {
    if (limitReached) return;
    setPendingImageIndex(idx);
  };

  const handleAcceptImageNotice = () => {
    if (pendingImageIndex === null || limitReached) {
      setPendingImageIndex(null);
      return;
    }
    const imgSrc = noteImages[pendingImageIndex];
    const pageNum = pendingImageIndex + 1;
    onIncrementImageView?.(note.id);
    setPendingImageIndex(null);
    setActiveLightboxImage({ src: imgSrc, page: pageNum });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
    >
      <div
        className="animate-modal-in printable-notes relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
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

          {/* Handwritten Notes (5-View Limit) & Printable Sheet */}
          <section className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#1D4ED8]" />
                <h3 className="font-display text-sm font-bold text-[#0F172A]">
                  Handwritten Notes &amp; Printable Sheet
                </h3>
              </div>

              {isLoggedIn ? (
                noteImages.length > 0 && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                      limitReached
                        ? 'bg-red-100 text-red-700'
                        : 'bg-[#0F766E]/10 text-[#0F766E]'
                    }`}
                  >
                    <Eye className="h-3 w-3" />
                    <span>
                      {viewsLeft}/{MAX_IMAGE_VIEWS} image views left
                    </span>
                  </span>
                )
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                  <Lock className="h-3 w-3" />
                  Student Login Required
                </span>
              )}
            </div>

            {isLoggedIn ? (
              <div className="mt-3 space-y-3">
                {noteImages.length > 0 && (
                  <>
                    {limitReached ? (
                      <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-center">
                        <Lock className="mx-auto h-6 w-6 text-red-600" />
                        <p className="mt-1.5 text-xs font-bold text-red-700">
                          5/5 Image Views Used for This Topic
                        </p>
                        <p className="mt-1 text-[11px] text-red-600">
                          You have reached the maximum 5 views for Day {note.day}{' '}
                          handwritten note images.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                        {noteImages.map((imgSrc, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleImageClick(idx)}
                            className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-left shadow-sm hover:border-[#1D4ED8]/50"
                          >
                            <div className="relative h-28 w-full overflow-hidden rounded-lg bg-slate-100">
                              <img
                                src={imgSrc}
                                alt={`Day ${note.day} Note Preview Page ${idx + 1}`}
                                className="h-full w-full object-cover blur-[3px] transition group-hover:scale-105"
                              />
                              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0F172A]/45 text-white">
                                <Eye className="h-5 w-5" />
                                <span className="mt-1 text-[11px] font-bold">
                                  Click to View
                                </span>
                              </div>
                            </div>
                            <div className="mt-1.5 flex items-center justify-between px-0.5">
                              <span className="font-mono text-[11px] font-semibold text-[#0F172A]">
                                Page {idx + 1}
                              </span>
                              <ImageIcon className="h-3.5 w-3.5 text-[#0F766E]" />
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                )}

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
                  Sign in free with your Name, Mail ID &amp; Password to unlock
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

        {/* 5-View Limit Acceptance Pop-out */}
        {pendingImageIndex !== null && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0F172A]/70 p-4 backdrop-blur-sm"
            onClick={() => setPendingImageIndex(null)}
          >
            <div
              className="animate-modal-in w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <AlertCircle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-[#0F172A]">
                    Image View Limit Notice
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    You can view the uploaded handwritten note images for each
                    topic <strong>only 5 times</strong>. Viewing Page{' '}
                    {pendingImageIndex + 1} will use 1 view (
                    <strong>{viewsLeft}</strong> of {MAX_IMAGE_VIEWS} left).
                  </p>
                </div>
              </div>

              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPendingImageIndex(null)}
                  className="rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAcceptImageNotice}
                  className="rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#1E40AF]"
                >
                  Okay
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Active Image Lightbox */}
        {activeLightboxImage && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0F172A]/90 p-4 backdrop-blur-sm"
            onClick={() => setActiveLightboxImage(null)}
          >
            <div
              className="animate-modal-in relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white p-3 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              onContextMenu={(e) => e.preventDefault()}
            >
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="font-mono text-xs font-bold text-[#0F172A]">
                  Day {note.day} • Page {activeLightboxImage.page} ({viewsLeft}{' '}
                  views left)
                </span>
                <button
                  type="button"
                  onClick={() => setActiveLightboxImage(null)}
                  className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={activeLightboxImage.src}
                alt={`Day ${note.day} Handwritten Note Page ${activeLightboxImage.page}`}
                draggable={false}
                className="max-h-[78vh] w-full select-none rounded-xl object-contain"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
