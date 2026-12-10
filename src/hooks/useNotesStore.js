import { useState, useEffect, useCallback } from 'react';
import { INITIAL_NOTES } from '../data/initialNotes';

const NOTES_STORAGE_KEY = 'mystic_edits_notes_library_v1';

/**
 * Modular Notes Library Hook
 * --------------------------
 * Manages pre-loaded Day 1-3 notes + Single-Admin uploaded Day cards.
 * Syncs with /api/notes (Upstash Redis on Vercel) when configured,
 * and falls back seamlessly to localStorage.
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

  const [isCloudSynced, setIsCloudSynced] = useState(false);

  // Load shared global notes from /api/notes on initial mount
  useEffect(() => {
    let active = true;
    fetch('/api/notes')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setIsCloudSynced(Boolean(data.synced));
        if (data.synced && Array.isArray(data.notes) && data.notes.length > 0) {
          setNotes(data.notes);
        }
      })
      .catch(() => {
        // Offline / local dev fallback
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  const syncToCloud = useCallback(async (updatedNotes, adminPin) => {
    if (!adminPin) return;
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-pin': adminPin,
        },
        body: JSON.stringify({ action: 'save', notes: updatedNotes }),
      });
      if (res.ok) {
        const data = await res.json();
        setIsCloudSynced(Boolean(data.synced));
      }
    } catch {
      // Fallback to localStorage
    }
  }, []);

  const addNote = useCallback(
    (newNote, adminPin) => {
      setNotes((prev) => {
        const dayNum = Number(newNote.day) || prev.length + 1;
        const created = {
          ...newNote,
          id: `day-${dayNum}-${Date.now()}`,
          day: dayNum,
        };
        const updated = [...prev, created].sort((a, b) => a.day - b.day);
        syncToCloud(updated, adminPin);
        return updated;
      });
    },
    [syncToCloud]
  );

  const updateNote = useCallback(
    (noteId, updates, adminPin) => {
      setNotes((prev) => {
        const updated = prev
          .map((n) =>
            n.id === noteId ? { ...n, ...updates, day: Number(updates.day) || n.day } : n
          )
          .sort((a, b) => a.day - b.day);
        syncToCloud(updated, adminPin);
        return updated;
      });
    },
    [syncToCloud]
  );

  const deleteNote = useCallback(
    (noteId, adminPin) => {
      setNotes((prev) => {
        const updated = prev.filter((n) => n.id !== noteId);
        syncToCloud(updated, adminPin);
        return updated;
      });
    },
    [syncToCloud]
  );

  const resetToDefaults = useCallback(
    (adminPin) => {
      setNotes(INITIAL_NOTES);
      try {
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(INITIAL_NOTES));
      } catch {
        // Ignore
      }
      syncToCloud(INITIAL_NOTES, adminPin);
    },
    [syncToCloud]
  );

  return {
    notes,
    isCloudSynced,
    addNote,
    updateNote,
    deleteNote,
    resetToDefaults,
  };
}
