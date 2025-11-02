import { useEffect, useState } from 'react';

const LOCAL_STORAGE_KEY = 'notes';

const useLocalNotes = () => {
    const [notes, setNotes] = useState(() => {
        const savedNotes = localStorage.getItem(LOCAL_STORAGE_KEY);
        return savedNotes ? JSON.parse(savedNotes) : [];
    });

    useEffect(() => {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notes));
    }, [notes]);

    const addNote = (note) => {
        setNotes((prevNotes) => [...prevNotes, note]);
    };

    const updateNote = (updatedNote) => {
        setNotes((prevNotes) =>
            prevNotes.map((note) => (note.id === updatedNote.id ? updatedNote : note))
        );
    };

    const deleteNote = (id) => {
        setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    };

    return {
        notes,
        addNote,
        updateNote,
        deleteNote,
    };
};

export default useLocalNotes;