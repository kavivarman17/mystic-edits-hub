import { useState, useEffect, useCallback } from 'react';
import { INITIAL_NOTES } from '../data/initialNotes';

const NOTES_STORAGE_KEY = 'mystic_edits_notes_library_v1';

/**
 * Modular Notes Library Hook
 * --------------------------
 * Manages pre-loaded Day 1-3 notes + Admin-uploaded Day cards in localStorage.
 * Ready to swap to Firestore collection listeners when scaling.
 */
export function useNotesStore() {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
      return INITIAL_NOTES;
    } catch {
      return INITIAL_NOTES;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors (e.g., very large base64 images)
    }
  }, [notes]);

  const addNote = useCallback((newNote) => {
    setNotes((prev) => {
      const dayNum = Number(newNote.day) || prev.length + 1;
      const created = {
        ...newNote,
        id: `day-${dayNum}-${Date.now()}`,
        day: dayNum,
      };
      return [...prev, created].sort((a, b) => a.day - b.day);
    });
  }, []);

  const updateNote = useCallback((noteId, updates) => {
    setNotes((prev) =>
      prev
        .map((n) => (n.id === noteId ? { ...n, ...updates, day: Number(updates.day) || n.day } : n))
        .sort((a, b) => a.day - b.day)
    );
  }, []);

  const deleteNote = useCallback((noteId) => {
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
  }, []);

  const resetToDefaults = useCallback(() => {
    setNotes(INITIAL_NOTES);
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(INITIAL_NOTES));
    } catch {
      // Ignore
    }
  }, []);

  return {
    notes,
    addNote,
    updateNote,
    deleteNote,
    resetToDefaults,
  };
}
