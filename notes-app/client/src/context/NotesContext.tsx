import React, { createContext, useContext, useCallback, useEffect, useState } from 'react';
import { Note } from '../types';
import { fetchNotes, createNote, checkHealth } from '../services/api';

const LOCAL_STORAGE_KEY = 'notes';
const MAX_LOCAL_NOTES = 4;

type NotesContextValue = {
  notes: Note[];
  addNote: (note: Partial<Note>) => Note | null;
  updateNote: (updated: Partial<Note> & { id: string }) => Note | null;
  deleteNote: (id: string) => void;
  clearNotes: () => void;
  dbConnected: boolean;
  dbError?: string | null;
  // new features
  searchTerm?: string;
  setSearchTerm?: (s: string) => void;
  selectedNote?: Note | null;
  setSelectedNote?: (n: Note | null) => void;
  pinNote?: (id: string) => void;
  unpinNote?: (id: string) => void;
  exportNotes?: () => void;
};

const NotesContext = createContext<NotesContextValue | undefined>(undefined);

const safeParse = (value: string | null): Note[] => {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed;
    return [];
  } catch {
    return [];
  }
};

const generateId = (): string =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? (crypto as any).randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;

const nowISO = () => new Date().toISOString();

export const NotesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notes, setNotes] = useState<Note[]>(() => {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return safeParse(raw);
  });

  const [dbConnected, setDbConnected] = useState<boolean>(false);
  const [dbError, setDbError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);


  useEffect(() => {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notes));
      // dispatch a custom event so other listeners in same window can react
      window.dispatchEvent(new CustomEvent('notes:updated', { detail: notes }));
    } catch {
      // ignore
    }
  }, [notes]);

  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === LOCAL_STORAGE_KEY) {
        setNotes(safeParse(e.newValue));
      }
    };
    const customHandler = (e: any) => {
      setNotes(e.detail ?? []);
    };
    window.addEventListener('storage', handler);
    window.addEventListener('notes:updated', customHandler as EventListener);
    return () => {
      window.removeEventListener('storage', handler);
      window.removeEventListener('notes:updated', customHandler as EventListener);
    };
  }, []);

  // Check server health and optionally sync notes from server
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const health = await checkHealth();
        if (!mounted) return;
        if (health.dbConnected) {
          setDbConnected(true);
          // fetch notes from server and sync (limit to MAX_LOCAL_NOTES)
          try {
            const serverNotes = await fetchNotes();
            if (!mounted) return;
            if (Array.isArray(serverNotes)) {
              setNotes(serverNotes.slice(-MAX_LOCAL_NOTES).map((sn) => ({
                id: (sn as any).id ?? (sn as any)._id ?? String((sn as any).id || (sn as any)._id),
                title: (sn as any).title || '',
                content: (sn as any).content || '',
                createdAt: (sn as any).createdAt ? String((sn as any).createdAt) : new Date().toISOString(),
                updatedAt: (sn as any).updatedAt ? String((sn as any).updatedAt) : undefined,
                pinned: (sn as any).pinned || false,
              })));
            }
          } catch (err) {
            // server fetch failed
            setDbError('Unable to fetch notes from server');
          }
        } else {
          setDbConnected(false);
          setDbError('Please connect database — only 4 notes are allowed locally');
        }
      } catch (err) {
        setDbConnected(false);
        setDbError('Please connect database — only 4 notes are allowed locally');
      }
    })();
    return () => { mounted = false; };
  }, []);

  const addNote = useCallback((note: Partial<Note>): Note | null => {
    const newNote: Note = {
      id: note.id ?? generateId(),
      title: note.title ?? '',
      content: note.content ?? '',
      createdAt: note.createdAt ?? nowISO(),
      updatedAt: note.updatedAt,
    };

    setNotes((prev: Note[]) => {
      // avoid adding duplicates by id
      if (prev.some((n) => n.id === newNote.id)) return prev;
      const next = [...prev, newNote];
      if (next.length > MAX_LOCAL_NOTES) return next.slice(next.length - MAX_LOCAL_NOTES);
      return next;
    });

    // If DB is connected, try to create on server as well (best-effort)
    if (dbConnected) {
      createNote(newNote as Partial<Note>).catch(() => {
        setDbError('Failed to sync note to server');
      });
    }

    return newNote;
  }, []);


  const updateNote = useCallback((updated: Partial<Note> & { id: string }): Note | null => {
    let result: Note | null = null;
    setNotes((prev: Note[]) =>
      prev.map((n: Note) => {
        if (n.id !== updated.id) return n;
        result = { ...n, ...updated, id: n.id, updatedAt: nowISO() };
        return result as Note;
      })
    );
    return result;
  }, []);

  const pinNote = useCallback((id: string) => {
    setNotes((prev) => prev.map(n => n.id === id ? { ...n, pinned: true } : n));
  }, []);

  const unpinNote = useCallback((id: string) => {
    setNotes((prev) => prev.map(n => n.id === id ? { ...n, pinned: false } : n));
  }, []);

  const exportNotes = useCallback(() => {
    try {
      const data = JSON.stringify(notes, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'notes-export.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch {}
  }, [notes]);

  // importNotes removed per request (import feature disabled)

  const deleteNote = useCallback((id: string) => {
    setNotes((prev: Note[]) => prev.filter((n) => n.id !== id));
  }, []);

  const clearNotes = useCallback(() => setNotes([]), []);

  return (
    <NotesContext.Provider value={{
      notes,
      addNote,
      updateNote,
      deleteNote,
      clearNotes,
      dbConnected,
      dbError,
      searchTerm,
      setSearchTerm,
      selectedNote,
      setSelectedNote,
      pinNote,
      unpinNote,
  exportNotes,
    }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = (): NotesContextValue => {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error('useNotes must be used within NotesProvider');
  return ctx;
};

export default NotesContext;
