import { useState, useEffect, useCallback } from 'react';

const STUDENT_STORAGE_KEY = 'mystic_edits_student_v1';
const PROGRESS_STORAGE_KEY = 'mystic_edits_student_progress_v1';

const DEFAULT_PROGRESS = {
  bookmarks: [],
  completedDays: [],
};

/**
 * Modular Student Auth & Progress Hook
 * ------------------------------------
 * Persists student profile, bookmarked notes, and completed days in localStorage.
 * Structured to swap cleanly to Firebase Auth + Firestore when USE_FIREBASE = true.
 */
export function useAuth() {
  const [student, setStudent] = useState(() => {
    try {
      const saved = localStorage.getItem(STUDENT_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      if (student) {
        localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(student));
      } else {
        localStorage.removeItem(STUDENT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [student]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const loginStudent = useCallback(({ name, email, phone }) => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPhone = (phone || '').trim();
    if (!trimmedName || !trimmedEmail || !trimmedPhone) return false;

    setStudent({
      id: `stu_${btoa(trimmedEmail).replace(/=/g, '').slice(0, 12)}`,
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      otpVerified: true,
      joinedAt: new Date().toISOString(),
    });
    return true;
  }, []);

  const logoutStudent = useCallback(() => {
    setStudent(null);
  }, []);

  const toggleBookmark = useCallback((noteId) => {
    setProgress((prev) => {
      const exists = prev.bookmarks.includes(noteId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== noteId)
          : [...prev.bookmarks, noteId],
      };
    });
  }, []);

  const toggleCompleted = useCallback((noteId) => {
    setProgress((prev) => {
      const exists = prev.completedDays.includes(noteId);
      return {
        ...prev,
        completedDays: exists
          ? prev.completedDays.filter((id) => id !== noteId)
          : [...prev.completedDays, noteId],
      };
    });
  }, []);

  return {
    student,
    isLoggedIn: Boolean(student),
    bookmarks: progress.bookmarks,
    completedDays: progress.completedDays,
    loginStudent,
    logoutStudent,
    toggleBookmark,
    toggleCompleted,
  };
}
