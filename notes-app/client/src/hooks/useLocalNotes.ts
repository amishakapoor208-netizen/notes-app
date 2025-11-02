import { useCallback, useEffect, useState } from 'react';
import { Note } from '../types';

const LOCAL_STORAGE_KEY = 'notes';
const MAX_LOCAL_NOTES = 4;

type UseLocalNotesReturn = {
    notes: Note[];
    addNote: (note: Partial<Note>) => Note | null;
    updateNote: (updated: Partial<Note> & { id: string }) => Note | null;
    deleteNote: (id: string) => void;
    clearNotes: () => void;
};

const safeParse = (value: string | null): Note[] => {
    if (!value) return [];
    try {
        const parsed = JSON.parse(value);
        if (Array.isArray(parsed)) return parsed;
        return [];
    } catch {
        // malformed data -> reset
        return [];
    }
};

const generateId = (): string =>
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? (crypto as any).randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;

const nowISO = () => new Date().toISOString();

const useLocalNotes = (): UseLocalNotesReturn => {
    const [notes, setNotes] = useState<Note[]>(() => {
        if (typeof window === 'undefined' || !window.localStorage) return [];
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        return safeParse(raw);
    });

    useEffect(() => {
        if (typeof window === 'undefined' || !window.localStorage) return;
        try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notes));
        } catch {
            // ignore storage write errors (quota, private mode, etc.)
        }
    }, [notes]);

    const addNote = useCallback((note: Partial<Note>): Note | null => {
        const newNote: Note = {
            id: note.id ?? generateId(),
            title: note.title ?? '',
            content: note.content ?? '',
            createdAt: note.createdAt ?? nowISO(),
            updatedAt: note.updatedAt,
        };

        setNotes((prev: Note[]) => {
            const next = [...prev, newNote];
            // enforce max local notes
            if (next.length > MAX_LOCAL_NOTES) {
                return next.slice(next.length - MAX_LOCAL_NOTES);
            }
            return next;
        });

        return newNote;
    }, []);

    const updateNote = useCallback((updated: Partial<Note> & { id: string }): Note | null => {
        let result: Note | null = null;
        setNotes((prev: Note[]) =>
            prev.map((n: Note) => {
                if (n.id !== updated.id) return n;
                result = {
                    ...n,
                    ...updated,
                    id: n.id,
                    updatedAt: nowISO(),
                };
                return result;
            })
        );
        return result;
    }, []);

    const deleteNote = useCallback((id: string) => {
    setNotes((prev: Note[]) => prev.filter((n: Note) => n.id !== id));
    }, []);

    const clearNotes = useCallback(() => {
        setNotes([]);
    }, []);

    return { notes, addNote, updateNote, deleteNote, clearNotes };
};

export default useLocalNotes;