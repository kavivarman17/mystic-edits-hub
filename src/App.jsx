import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Sparkles,
  PlusCircle,
  Bookmark,
  Lock,
  Unlock,
  Instagram,
  BookOpenCheck,
  LifeBuoy,
  Bot,
  MessageCircle,
  FileSpreadsheet,
} from 'lucide-react';
import { SUBJECTS, INSTAGRAM_PROFILE_URL } from './data/initialNotes';
import { useAuth } from './hooks/useAuth';
import { useNotesStore } from './hooks/useNotesStore';
import { ProfileHero } from './components/ProfileHero';
import { NoteCard } from './components/NoteCard';
import { FullNotesModal } from './components/FullNotesModal';
import { WatchReelModal } from './components/WatchReelModal';
import { StudentAuthModal } from './components/StudentAuthModal';
import { AdminUploadModal } from './components/AdminUploadModal';
import { SupportModal } from './components/SupportModal';
import { DoubtAiModal } from './components/DoubtAiModal';
import { GateSyllabusModal } from './components/GateSyllabusModal';
import { IgFollowGateModal } from './components/IgFollowGateModal';

export default function App() {
  const {
    student,
    isLoggedIn,
    bookmarks,
    completedDays,
    imageViews,
    registerStudent,
    loginWithPassword,
    logoutStudent,
    toggleBookmark,
    toggleCompleted,
    incrementImageView,
  } = useAuth();

  const { notes, addNote, updateNote, deleteNote, resetToDefaults } = useNotesStore();

  const [selectedSubject, setSelectedSubject] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);

  const [activeFullNote, setActiveFullNote] = useState(null);
  const [pendingIgNote, setPendingIgNote] = useState(null);
  const [hasFollowedIg, setHasFollowedIg] = useState(() => {
    try {
      return localStorage.getItem('mystic_edits_ig_followed_v1') === 'true';
    } catch {
      return false;
    }
  });
  const [activeReelNote, setActiveReelNote] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [adminPin, setAdminPin] = useState('');
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [isDoubtAiOpen, setIsDoubtAiOpen] = useState(false);
  const [isSyllabusOpen, setIsSyllabusOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const isAdminUnlocked = Boolean(adminPin);
  const [toastMessage, setToastMessage] = useState('');

  const anyModalOpen = Boolean(
    activeFullNote ||
      activeReelNote ||
      pendingIgNote ||
      isAuthModalOpen ||
      isAdminModalOpen ||
      isSupportModalOpen ||
      isDoubtAiOpen ||
      isSyllabusOpen
  );

  // Lock background page scroll whenever any modal/pop-up is open
  useEffect(() => {
    if (!anyModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [anyModalOpen]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 2800);
  };

  const handleShareHub = async () => {
    const shareData = {
      title: 'MYSTIC EDITS (@__mystic__edits) — GATE 2028 ECE Study Hub',
      text: 'Free GATE 2028 ECE 45-Second Visual Concepts & Handwritten Revision Notes by @__mystic__edits!',
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Hub link copied to clipboard!');
      }
    } catch {
      // User cancelled share dialog
    }
  };

  const handleToggleBookmark = (noteId) => {
    if (!isLoggedIn) {
      setIsAuthModalOpen(true);
      showToast('Sign in free to save bookmarks & track progress.');
      return;
    }
    const willSave = !bookmarks.includes(noteId);
    toggleBookmark(noteId);
    showToast(willSave ? 'Saved to your Bookmarks!' : 'Removed from Bookmarks.');
  };

  const handleToggleCompleted = (noteId) => {
    if (!isLoggedIn) {
      setIsAuthModalOpen(true);
      showToast('Sign in free to track completed days.');
      return;
    }
    const willComplete = !completedDays.includes(noteId);
    toggleCompleted(noteId);
    showToast(willComplete ? 'Marked Day as Completed!' : 'Marked as Incomplete.');
  };

  const activeSubjectObj = SUBJECTS.find((s) => s.id === selectedSubject);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes.filter((note) => {
      if (selectedSubject !== 'All' && note.subject !== selectedSubject) {
        return false;
      }
      if (showBookmarkedOnly && !bookmarks.includes(note.id)) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        `day ${note.day}`,
        note.title,
        note.subject,
        note.summary,
        note.partLabel || '',
        ...(note.tags || []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [notes, selectedSubject, searchQuery, showBookmarkedOnly, bookmarks]);

  const nextDayNumber = useMemo(() => {
    if (notes.length === 0) return 1;
    return Math.max(...notes.map((n) => Number(n.day) || 0)) + 1;
  }, [notes]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Brand Header & Profile Hero */}
      <ProfileHero
        student={student}
        isLoggedIn={isLoggedIn}
        bookmarksCount={bookmarks.length}
        completedCount={completedDays.length}
        totalDays={notes.length}
        isAdminUnlocked={isAdminUnlocked}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={() => {
          logoutStudent();
          setShowBookmarkedOnly(false);
          showToast('Signed out.');
        }}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        onShareHub={handleShareHub}
      />

      {/* Main Study Notes Hub */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        {/* Library Header + Admin Add Button */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display flex items-center gap-2 text-xl font-extrabold tracking-tight text-[#0F172A] sm:text-2xl">
              <BookOpenCheck className="h-6 w-6 text-[#1D4ED8]" />
              <span>Day-by-Day Study Notes Library</span>
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Structured 45-second visual concepts, formulas &amp; solved GATE problems.
            </p>
          </div>

          {isAdminUnlocked && (
            <button
              type="button"
              onClick={() => {
                setEditingNote(null);
                setIsAdminModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F766E] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0D655E] sm:text-sm"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Add Day Card</span>
            </button>
          )}
        </div>

        {/* Search Bar + Bookmarks Toggle */}
        <div className="mb-4 flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Search by topic (e.g., "KCL", "Mesh", "Thevenin")...'
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0F172A] shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              if (!isLoggedIn) {
                setIsAuthModalOpen(true);
                showToast('Sign in free to view your bookmarked notes.');
                return;
              }
              setShowBookmarkedOnly((prev) => !prev);
            }}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold shadow-sm transition sm:text-sm ${
              showBookmarkedOnly
                ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
            }`}
          >
            <Bookmark
              className={`h-4 w-4 ${showBookmarkedOnly ? 'fill-white' : 'text-[#1D4ED8]'}`}
            />
            <span>Bookmarks ({bookmarks.length})</span>
          </button>
        </div>

        {/* Subject Filter Pills */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {SUBJECTS.map((subj) => {
            const isActive = selectedSubject === subj.id;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => setSelectedSubject(subj.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:text-[13px] ${
                  isActive
                    ? 'bg-[#0F172A] text-white shadow-sm'
                    : subj.comingSoon
                    ? 'border border-dashed border-slate-300 bg-white/70 text-slate-500 hover:border-slate-400 hover:text-slate-700'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#1D4ED8]/40 hover:text-[#1D4ED8]'
                }`}
              >
                {subj.label}
              </button>
            );
          })}
        </div>

        {/* Notes Cards Grid / Coming Soon Empty State */}
        {activeSubjectObj?.comingSoon && filteredNotes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-card">
            <Sparkles className="mx-auto h-8 w-8 text-[#0F766E]" />
            <h3 className="font-display mt-3 text-lg font-bold text-[#0F172A]">
              {activeSubjectObj.id} — Coming Soon!
            </h3>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-600">
              Phase 1 (Network Theory) is currently live. Follow{' '}
              <span className="font-mono font-semibold text-[#0F766E]">
                @__mystic__edits
              </span>{' '}
              on Instagram for daily drops as we unlock {activeSubjectObj.id}!
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedSubject('All')}
                className="rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1E40AF]"
              >
                Back to All Notes
              </button>
              <a
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition hover:bg-slate-50"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>Follow @__mystic__edits</span>
              </a>
            </div>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-card">
            <p className="text-sm font-semibold text-[#0F172A]">
              No matching study notes found.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try clearing your search or switching back to &quot;All&quot; subjects.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedSubject('All');
                setShowBookmarkedOnly(false);
              }}
              className="mt-4 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredNotes.map((note, idx) => (
              <NoteCard
                key={note.id}
                note={note}
                index={idx}
                isBookmarked={bookmarks.includes(note.id)}
                isCompleted={completedDays.includes(note.id)}
                isAdminUnlocked={isAdminUnlocked}
                onReadNotes={(n) => {
                  if (hasFollowedIg) {
                    setActiveFullNote(n);
                  } else {
                    setPendingIgNote(n);
                  }
                }}
                onWatchReel={setActiveReelNote}
                onToggleBookmark={handleToggleBookmark}
                onEditNote={(n) => {
                  setEditingNote(n);
                  setIsAdminModalOpen(true);
                }}
                onDeleteNote={(id) => {
                  deleteNote(id, adminPin);
                  showToast('Day card removed.');
                }}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-white py-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <p className="text-xs font-medium text-slate-600 sm:text-sm">
            Built by <span className="font-bold text-[#0F172A]">Mystic Edits</span> •
            Targeting <span className="font-semibold text-[#1D4ED8]">GATE 2028 ECE</span> •
            Free Notes for All Aspirants
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsSyllabusOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:bg-emerald-100"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>Click for GATE Syllabus</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDoubtAiOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8]/10 px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-[#1D4ED8]/15"
            >
              <Bot className="h-3.5 w-3.5" />
              <span>AI Doubt Tutor</span>
            </button>

            <button
              type="button"
              onClick={() => setIsSupportModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F766E] hover:border-[#0F766E]/40 hover:bg-[#0F766E]/5"
            >
              <LifeBuoy className="h-3.5 w-3.5" />
              <span>Customer Support</span>
            </button>

            <button
              type="button"
              onClick={() => setIsAdminModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              {isAdminUnlocked ? (
                <Unlock className="h-3.5 w-3.5 text-[#0F766E]" />
              ) : (
                <Lock className="h-3.5 w-3.5" />
              )}
              <span>{isAdminUnlocked ? 'Admin Mode Active' : 'Creator Admin'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <FullNotesModal
        note={activeFullNote}
        isLoggedIn={isLoggedIn}
        isBookmarked={activeFullNote ? bookmarks.includes(activeFullNote.id) : false}
        isCompleted={activeFullNote ? completedDays.includes(activeFullNote.id) : false}
        imageViewsCount={activeFullNote ? imageViews[activeFullNote.id] || 0 : 0}
        onIncrementImageView={incrementImageView}
        onClose={() => setActiveFullNote(null)}
        onToggleBookmark={handleToggleBookmark}
        onToggleCompleted={handleToggleCompleted}
        onOpenAuth={() => {
          setIsAuthModalOpen(true);
        }}
      />

      <WatchReelModal
        note={activeReelNote}
        onClose={() => setActiveReelNote(null)}
      />

      <StudentAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onRegister={async (creds) => {
          const res = await registerStudent(creds);
          if (res.ok) showToast(`Welcome, ${creds.name}! Account verified & unlocked.`);
          return res;
        }}
        onLoginWithPassword={async (creds) => {
          const res = await loginWithPassword(creds);
          if (res.ok) showToast(`Welcome back, ${res.student?.name || 'Aspirant'}!`);
          return res;
        }}
      />

      <AdminUploadModal
        isOpen={isAdminModalOpen}
        isAdminUnlocked={isAdminUnlocked}
        editingNote={editingNote}
        onUnlockAdmin={(verifiedPin) => {
          setAdminPin(verifiedPin);
          showToast('Single-Admin Upload Mode unlocked!');
        }}
        onClose={() => {
          setIsAdminModalOpen(false);
          setEditingNote(null);
        }}
        onAddNote={(newNote) => {
          addNote(newNote, adminPin);
          showToast(`Day ${newNote.day} published to Library!`);
        }}
        onUpdateNote={(id, updates) => {
          updateNote(id, updates, adminPin);
          showToast(`Day ${updates.day} updated!`);
        }}
        onResetDefaults={() => {
          resetToDefaults(adminPin);
          showToast('Library reset to Day 1–3 defaults.');
        }}
        nextDayNumber={nextDayNumber}
      />

      <SupportModal
        isOpen={isSupportModalOpen}
        onClose={() => setIsSupportModalOpen(false)}
        student={student}
      />

      <DoubtAiModal
        isOpen={isDoubtAiOpen}
        onClose={() => setIsDoubtAiOpen(false)}
      />

      <GateSyllabusModal
        isOpen={isSyllabusOpen}
        onClose={() => setIsSyllabusOpen(false)}
      />

      <IgFollowGateModal
        pendingNote={pendingIgNote}
        onClose={() => setPendingIgNote(null)}
        onUnlockAndOpen={(noteToOpen) => {
          setHasFollowedIg(true);
          try {
            localStorage.setItem('mystic_edits_ig_followed_v1', 'true');
          } catch {
            // Ignore
          }
          setPendingIgNote(null);
          setActiveFullNote(noteToOpen);
          showToast('Thanks for following @__mystic__edits! Full Notes unlocked.');
        }}
      />

      {/* Floating Quick Actions: GATE Syllabus + IG Support + Ask AI Doubt */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
        <button
          type="button"
          onClick={() => setIsSyllabusOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#0F766E] shadow-lg backdrop-blur hover:border-[#0F766E] hover:bg-emerald-50"
        >
          <FileSpreadsheet className="h-3.5 w-3.5" />
          <span>Click for GATE Syllabus</span>
        </button>

        <a
          href="https://ig.me/m/__mystic__edits"
          target="_blank"
          rel="noopener noreferrer"
          title="Chat directly on Instagram @__mystic__edits"
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-lg backdrop-blur hover:border-pink-300 hover:text-pink-600"
        >
          <MessageCircle className="h-3.5 w-3.5 text-pink-600" />
          <span className="hidden sm:inline">IG Chat Support</span>
        </a>

        <button
          type="button"
          onClick={() => setIsDoubtAiOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#0F766E] px-4 py-2.5 text-xs font-bold text-white shadow-xl hover:brightness-110 sm:text-sm"
        >
          <Bot className="h-4 w-4" />
          <span>Ask AI Doubt</span>
        </button>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white shadow-lg">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
