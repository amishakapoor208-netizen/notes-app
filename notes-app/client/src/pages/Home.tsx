import React from 'react';
import NoteCard from '../components/NoteCard';
import NoteEditor from '../components/NoteEditor';
import { useNotes } from '../context/NotesContext';
import './Home.css';

const Home: React.FC = () => {
    const { notes, deleteNote } = useNotes();

    const handleSave = () => {
        // local hook already persists; no-op or could show a toast
    };

    return (
        <div className="home-container">
            <h1>Your Notes</h1>
            <NoteEditor onSave={handleSave} />
            <div className="notes-list">
                {notes.map((note) => (
                    <NoteCard key={note.id} note={note} onDelete={deleteNote} />
                ))}
            </div>
        </div>
    );
};

export default Home;