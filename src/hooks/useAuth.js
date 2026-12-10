import { useState, useEffect, useCallback } from 'react';

const STUDENT_STORAGE_KEY = 'mystic_edits_student_v1';
const ACCOUNTS_STORAGE_KEY = 'mystic_edits_student_accounts_v1';
const PROGRESS_STORAGE_KEY = 'mystic_edits_student_progress_v1';
const IMAGE_VIEWS_STORAGE_KEY = 'mystic_edits_image_views_v1';

const DEFAULT_PROGRESS = {
  bookmarks: [],
  completedDays: [],
};

function readLocalAccounts() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalAccounts(accounts) {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota errors
  }
}

/**
 * Modular Student Auth & Progress Hook
 * ------------------------------------
 * Persists student profile, registered accounts (Name, Mail ID, Password),
 * bookmarked notes, and completed days in localStorage + /api/students.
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

  const [imageViews, setImageViews] = useState(() => {
    try {
      const saved = localStorage.getItem(IMAGE_VIEWS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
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

  useEffect(() => {
    try {
      localStorage.setItem(IMAGE_VIEWS_STORAGE_KEY, JSON.stringify(imageViews));
    } catch {
      // Ignore storage quota errors
    }
  }, [imageViews]);

  const registerStudent = useCallback(async ({ name, email, password }) => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const cleanPassword = String(password);
    if (!trimmedName || !trimmedEmail || cleanPassword.length < 8) {
      return { ok: false, error: 'Name, Mail ID, and 8+ character password are required.' };
    }

    const profile = {
      id: `stu_${btoa(trimmedEmail).replace(/=/g, '').slice(0, 12)}`,
      name: trimmedName,
      email: trimmedEmail,
      otpVerified: true,
      joinedAt: new Date().toISOString(),
    };

    // Save locally
    const accounts = readLocalAccounts();
    const existingIdx = accounts.findIndex((a) => a.email === trimmedEmail);
    const localRecord = { ...profile, password: cleanPassword };
    if (existingIdx >= 0) {
      accounts[existingIdx] = localRecord;
    } else {
      accounts.push(localRecord);
    }
    writeLocalAccounts(accounts);

    // Save to backend (/api/students)
    try {
      await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'signup',
          name: trimmedName,
          email: trimmedEmail,
          password: cleanPassword,
        }),
      });
    } catch {
      // Offline fallback already saved locally
    }

    setStudent(profile);
    return { ok: true, student: profile };
  }, []);

  const loginWithPassword = useCallback(async ({ email, password }) => {
    const trimmedEmail = email.trim().toLowerCase();
    const cleanPassword = String(password);
    if (!trimmedEmail || cleanPassword.length < 8) {
      return { ok: false, error: 'Enter your Mail ID and 8+ character password.' };
    }

    try {
      const res = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'login',
          email: trimmedEmail,
          password: cleanPassword,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.cloudSynced && data.student) {
        setStudent({ ...data.student, otpVerified: true });
        return { ok: true, student: data.student };
      }
      if (res.status === 401 || res.status === 404) {
        return { ok: false, error: data.error || 'Invalid Mail ID or password.' };
      }
    } catch {
      // Fallback to local saved accounts
    }

    const accounts = readLocalAccounts();
    const match = accounts.find((a) => a.email === trimmedEmail);
    if (!match) {
      return { ok: false, error: 'Account not found. Please Sign Up with Mail OTP first.' };
    }
    if (match.password !== cleanPassword) {
      return { ok: false, error: 'Incorrect password.' };
    }

    const { password: _pw, ...safeProfile } = match;
    setStudent(safeProfile);
    return { ok: true, student: safeProfile };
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

  const incrementImageView = useCallback((noteId) => {
    setImageViews((prev) => ({
      ...prev,
      [noteId]: (prev[noteId] || 0) + 1,
    }));
  }, []);

  return {
    student,
    isLoggedIn: Boolean(student),
    bookmarks: progress.bookmarks,
    completedDays: progress.completedDays,
    imageViews,
    registerStudent,
    loginWithPassword,
    logoutStudent,
    toggleBookmark,
    toggleCompleted,
    incrementImageView,
  };
}
