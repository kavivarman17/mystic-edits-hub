import React, { useState, useEffect } from 'react';
import {
  X,
  Lock,
  PlusCircle,
  Upload,
  RotateCcw,
  ShieldCheck,
  Save,
} from 'lucide-react';
import { ADMIN_PIN } from '../services/firebaseConfig';
import { INSTAGRAM_PROFILE_URL } from '../data/initialNotes';

export function AdminUploadModal({
  isOpen,
  isAdminUnlocked,
  editingNote,
  onUnlockAdmin,
  onClose,
  onAddNote,
  onUpdateNote,
  onResetDefaults,
  nextDayNumber,
}) {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [day, setDay] = useState(nextDayNumber || 4);
  const [subject, setSubject] = useState('Network Theory');
  const [title, setTitle] = useState('');
  const [partLabel, setPartLabel] = useState('Part 1');
  const [summary, setSummary] = useState('');
  const [customBody, setCustomBody] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [reelUrl, setReelUrl] = useState(INSTAGRAM_PROFILE_URL);
  const [pdfUrl, setPdfUrl] = useState('');
  const [handwrittenImages, setHandwrittenImages] = useState([]);
  const [imageUrlInput, setImageUrlInput] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingNote) {
      setDay(editingNote.day || 1);
      setSubject(editingNote.subject || 'Network Theory');
      setTitle(editingNote.title || '');
      setPartLabel(editingNote.partLabel || '');
      setSummary(editingNote.summary || '');
      setCustomBody(editingNote.customBody || '');
      setTagsInput((editingNote.tags || []).join(', '));
      setReelUrl(editingNote.reels?.[0]?.url || INSTAGRAM_PROFILE_URL);
      setPdfUrl(editingNote.pdfUrl || '');
      const existingImages = Array.isArray(editingNote.handwrittenImages)
        ? editingNote.handwrittenImages
        : editingNote.handwrittenImageUrl
        ? [editingNote.handwrittenImageUrl]
        : [];
      setHandwrittenImages(existingImages);
      setImageUrlInput('');
    } else {
      setDay(nextDayNumber || 4);
      setSubject('Network Theory');
      setTitle('');
      setPartLabel('Part 1');
      setSummary('');
      setCustomBody('');
      setTagsInput('');
      setReelUrl(INSTAGRAM_PROFILE_URL);
      setPdfUrl('');
      setHandwrittenImages([]);
      setImageUrlInput('');
    }
  }, [isOpen, editingNote, nextDayNumber]);

  if (!isOpen) return null;

  const handlePinSubmit = async (e) => {
    e.preventDefault();
    const entered = pinInput.trim();
    if (!entered) return;

    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': entered,
        },
        body: JSON.stringify({ action: 'verify' }),
      });

      if (res.ok) {
        setPinError('');
        setPinInput('');
        onUnlockAdmin(entered);
        return;
      }

      if (res.status === 401) {
        setPinError('Incorrect Single-Admin PIN.');
        return;
      }
    } catch {
      // Offline / local dev fallback
    }

    if (entered === ADMIN_PIN) {
      setPinError('');
      setPinInput('');
      onUnlockAdmin(entered);
    } else {
      setPinError('Incorrect Single-Admin PIN.');
    }
  };

  const handleImageFilesChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve(typeof reader.result === 'string' ? reader.result : null);
            reader.onerror = () => resolve(null);
            reader.readAsDataURL(file);
          })
      )
    ).then((results) => {
      const valid = results.filter(Boolean);
      if (valid.length > 0) {
        setHandwrittenImages((prev) => [...prev, ...valid]);
      }
    });
    e.target.value = '';
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    setHandwrittenImages((prev) => [...prev, trimmed]);
    setImageUrlInput('');
  };

  const handleRemoveImage = (indexToRemove) => {
    setHandwrittenImages((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSaveNote = (e) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      day: Number(day) || nextDayNumber,
      subject,
      title: title.trim(),
      partLabel: partLabel.trim(),
      summary: summary.trim(),
      customBody: customBody.trim(),
      tags: tags.length > 0 ? tags : [subject],
      readTime: editingNote?.readTime || '4 min read',
      reelButtonLabel: editingNote?.reelButtonLabel || 'Watch Reel',
      reels:
        editingNote?.reels && editingNote.reels.length > 1
          ? editingNote.reels.map((r, i) =>
              i === 0 ? { ...r, url: reelUrl.trim() || INSTAGRAM_PROFILE_URL } : r
            )
          : [
              {
                label: `${title.trim()} (${partLabel.trim() || 'Reel'})`,
                url: reelUrl.trim() || INSTAGRAM_PROFILE_URL,
                duration: '0:45',
                hook: summary.trim(),
              },
            ],
      handwrittenImages,
      handwrittenImageUrl: handwrittenImages[0] || '',
      pdfUrl: pdfUrl.trim(),
    };

    if (editingNote) {
      onUpdateNote(editingNote.id, payload);
    } else {
      onAddNote(payload);
    }

    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-[#F8FAFC] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F172A] text-white">
              {isAdminUnlocked ? (
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
              ) : (
                <Lock className="h-4 w-4" />
              )}
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-[#0F172A]">
                Creator Admin Upload Mode
              </h3>
              <p className="text-xs text-slate-500">
                {isAdminUnlocked
                  ? 'Unlocked — Add new Day cards & handwritten notes'
                  : 'Enter Creator PIN to add or manage Day cards'}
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

        {/* Body */}
        {!isAdminUnlocked ? (
          <form onSubmit={handlePinSubmit} className="space-y-4 p-6">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Single-Admin PIN
              </label>
              <input
                type="password"
                inputMode="numeric"
                autoComplete="off"
                placeholder="••••"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-sm tracking-[0.4em] text-[#0F172A] blur-[2px] outline-none transition focus:border-[#1D4ED8] focus:blur-none focus:ring-2 focus:ring-[#1D4ED8]/15"
                autoFocus
              />
              {pinError && (
                <p className="mt-1.5 text-xs font-medium text-red-600">
                  {pinError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0F172A] py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Unlock Admin Upload Mode
            </button>
          </form>
        ) : (
          <form
            onSubmit={handleSaveNote}
            className="custom-scrollbar flex-1 space-y-4 overflow-y-auto p-5"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Day #
                </label>
                <input
                  type="number"
                  min="1"
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1D4ED8]"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#1D4ED8]"
                >
                  <option value="Network Theory">Network Theory</option>
                  <option value="Signals & Systems">Signals &amp; Systems</option>
                  <option value="Digital Circuits">Digital Circuits</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Part Label
                </label>
                <input
                  type="text"
                  placeholder="Part 1"
                  value={partLabel}
                  onChange={(e) => setPartLabel(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Topic Title *
              </label>
              <input
                type="text"
                placeholder="e.g., Norton's Theorem & Source Transformation"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#1D4ED8]"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Card Summary *
              </label>
              <textarea
                rows={2}
                placeholder="Key concepts, formulas, and final PYQ/example answer..."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#1D4ED8]"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Detailed Full Notes (Optional)
              </label>
              <textarea
                rows={3}
                placeholder="Paste step-by-step derivation, rules, or solved problem..."
                value={customBody}
                onChange={(e) => setCustomBody(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm outline-none focus:border-[#1D4ED8]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Tags (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="Norton, I_sc, R_th"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Instagram Reel URL
                </label>
                <input
                  type="url"
                  placeholder="https://www.instagram.com/reel/..."
                  value={reelUrl}
                  onChange={(e) => setReelUrl(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                PDF Notes Link (Drive / URL)
              </label>
              <input
                type="url"
                placeholder="https://drive.google.com/..."
                value={pdfUrl}
                onChange={(e) => setPdfUrl(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-[#1D4ED8]"
              />
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-slate-700">
                  Handwritten Note Images (Multiple Pages Supported)
                </label>
                {handwrittenImages.length > 0 && (
                  <span className="rounded-full bg-[#0F766E]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F766E]">
                    {handwrittenImages.length}{' '}
                    {handwrittenImages.length === 1 ? 'page' : 'pages'} attached
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-[#1D4ED8] hover:text-[#1D4ED8]">
                  <Upload className="h-4 w-4" />
                  <span>Upload Images (Multi-select)</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageFilesChange}
                    className="hidden"
                  />
                </label>

                <div className="flex gap-1.5">
                  <input
                    type="url"
                    placeholder="Or paste image URL..."
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddImageUrl();
                      }
                    }}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#1D4ED8]"
                  />
                  <button
                    type="button"
                    onClick={handleAddImageUrl}
                    className="shrink-0 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] transition hover:bg-slate-50"
                  >
                    Add
                  </button>
                </div>
              </div>

              {handwrittenImages.length > 0 && (
                <div className="grid grid-cols-3 gap-2 pt-1 sm:grid-cols-4">
                  {handwrittenImages.map((imgSrc, idx) => (
                    <div
                      key={idx}
                      className="group relative overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]"
                    >
                      <img
                        src={imgSrc}
                        alt={`Note page ${idx + 1}`}
                        className="h-20 w-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 rounded bg-[#0F172A]/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                        P{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        title="Remove image"
                        className="absolute right-1 top-1 rounded-full bg-red-600 p-0.5 text-white opacity-90 shadow transition hover:bg-red-700"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={onResetDefaults}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset to Day 1–3</span>
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D655E]"
              >
                {editingNote ? (
                  <>
                    <Save className="h-4 w-4" />
                    <span>Save Changes</span>
                  </>
                ) : (
                  <>
                    <PlusCircle className="h-4 w-4" />
                    <span>Publish Day Card</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
